import { NextRequest } from 'next/server';
import { spawn, ChildProcess } from 'child_process';
import path from 'path';
import fs from 'fs';
import { isValidDownloadUrl, isValidUrl } from '@/constants';
import os from 'os';

const DOWNLOADS_DIR =
  process.env.DOWNLOAD_DIR || path.join(os.tmpdir(), 'mytube-downloads');

// Ensure downloads directory exists
if (!fs.existsSync(DOWNLOADS_DIR)) {
  fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });
}

// --- CLEANUP FUNCTION  ---
const cleanupOldFiles = () => {
  try {
    const files = fs.readdirSync(DOWNLOADS_DIR);
    const ONE_HOUR = 60 * 60 * 1000;
    // const ONE_MINUTE = 60 * 1000;
    const now = Date.now();

    files.forEach((file) => {
      const filePath = path.join(DOWNLOADS_DIR, file);
      try {
        const stats = fs.statSync(filePath);
        //if file 1 minute old
        if (now - stats.mtimeMs > ONE_HOUR) {
          fs.unlinkSync(filePath); // Delete
          // console.log(`Cleaned up old file: ${file}`);
        }
      } catch {
        // console.error(`Failed to delete ${file}:`, err);
      }
    });
  } catch {
    // console.error('Cleanup process failed:', error);
  }
};

export async function POST(request: NextRequest) {
  // --- TRIGGER CLEANUP ---
  setTimeout(cleanupOldFiles, 0);

  try {
    const { url, format, quality } = await request.json();

    //Validation
    if (!isValidDownloadUrl(url) || !isValidUrl(url)) {
      return new Response(JSON.stringify({ error: 'Invalid URL' }), {
        status: 400,
      });
    }

    const targetUrl = url;

    //Generate unique ID
    const uniqueId = crypto.randomUUID();

    //Prepare Arguments
    const outputTemplate = path.join(
      DOWNLOADS_DIR,
      `${uniqueId}_%(title)s.%(ext)s`,
    );

    // Common settings for both Audio and Video
    const commonArgs = [
      '--restrict-filenames',
      '--newline',
      '--progress',
      '--no-warnings',
      targetUrl,
    ];

    let args = [];

    if (format === 'mp3') {
      // Audio Logic
      args = [
        '-x',
        '--audio-format',
        'mp3',
        '--audio-quality',
        '0',
        '-o',
        outputTemplate,
        ...commonArgs,
      ];
    } else {
      const formatString = quality
        ? `bestvideo[height<=${quality}][ext=mp4]+bestaudio[ext=m4a]/best[height<=${quality}][ext=mp4]/best`
        : 'bestvideo[ext=mp4]+bestaudio[ext=m4a]/best[ext=mp4]/best';

      args = [
        '-f',
        formatString,
        '--merge-output-format',
        'mp4',
        '-o',
        outputTemplate,
        ...commonArgs,
      ];
    }

    // --- 1. DECLARE PROCESS VARIABLE HERE (So we can access it later) ---
    let ytdlpProcess: ChildProcess | null = null;

    // Start Streaming
    const stream = new ReadableStream({
      async start(controller) {
        // --- 2. ASSIGN PROCESS ---
        ytdlpProcess = spawn('yt-dlp', args);
        if (!ytdlpProcess.stdout) {
          throw new Error('Failed to spawn yt-dlp: stdout is null');
        }
        ytdlpProcess.stdout.on('data', (data) => {
          const output = data.toString();

          if (output.includes('[download]')) {
            const progressMatch = output.match(/(\d+\.?\d*)%/);
            const speedMatch = output.match(/(\d+\.?\d*\w+\/s)/);
            const etaMatch = output.match(/ETA\s+(\d+:\d+)/);

            if (progressMatch) {
              const message =
                JSON.stringify({
                  type: 'progress',
                  progress: parseFloat(progressMatch[1]),
                  speed: speedMatch ? speedMatch[1] : null,
                  eta: etaMatch ? etaMatch[1] : null,
                }) + '\n';
              controller.enqueue(new TextEncoder().encode(message));
            }
          }
        });

        // On Completion
        ytdlpProcess.on('close', (code) => {
          if (code === 0) {
            const expectedExt = format === 'mp3' ? '.mp3' : '.mp4';

            const files = fs
              .readdirSync(DOWNLOADS_DIR)
              .filter((f) => f.startsWith(uniqueId) && f.endsWith(expectedExt));

            if (files.length > 0) {
              const filename = files[0];
              const message =
                JSON.stringify({
                  type: 'complete',
                  success: true,
                  filename: filename,
                  downloadUrl: `/api/file/${encodeURIComponent(filename)}`,
                }) + '\n';

              controller.enqueue(new TextEncoder().encode(message));
            } else {
              const message =
                JSON.stringify({
                  type: 'complete',
                  success: false,
                  error: 'File not found after download',
                }) + '\n';
              controller.enqueue(new TextEncoder().encode(message));
            }
            controller.close();
          } else {
            // Check if killed by us (signal) or crashed
            const message =
              JSON.stringify({
                type: 'error',
                error: `Download failed/cancelled with code ${code}`,
              }) + '\n';
            try {
              controller.enqueue(new TextEncoder().encode(message));
              controller.close();
            } catch {
              // Controller might already be closed if we cancelled
            }
          }
        });

        ytdlpProcess.on('error', (error) => {
          const message =
            JSON.stringify({
              type: 'error',
              error: error.message,
            }) + '\n';
          try {
            controller.enqueue(new TextEncoder().encode(message));
            controller.close();
          } catch {}
        });
      },

      // --- 3. KILL PROCESS ON CANCEL ---
      cancel() {
        if (ytdlpProcess) {
          // console.log('Request cancelled. Killing process...');
          ytdlpProcess.kill('SIGKILL'); // Force kill
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'application/json',
        'Transfer-Encoding': 'chunked',
      },
    });
  } catch {
    return Response.json(
      {
        error: 'Failed to start download',
        details: 'Internal server error',
      },
      { status: 500 },
    );
  }
}
