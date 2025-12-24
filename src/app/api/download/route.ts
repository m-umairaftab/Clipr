import { NextRequest } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';
import { isValidUrl } from '@/constants';

const DOWNLOADS_DIR = path.join(process.cwd(), 'downloads');

// Ensure downloads directory exists
if (!fs.existsSync(DOWNLOADS_DIR)) {
  fs.mkdirSync(DOWNLOADS_DIR, { recursive: true });
}

export async function POST(request: NextRequest) {
  try {
    const { url, format, quality } = await request.json();
    if (!isValidUrl(url)) {
      return new Response(JSON.stringify({ error: 'Invalid URL' }), {
        status: 400,
      });
    }
    const safeUrl = encodeURI(url);

    // console.log('Download request:', { url, format, quality });

    // Generate unique ID for this download
    const timestamp = Date.now();
    const urlHash = Buffer.from(url)
      .toString('base64')
      .substring(0, 8)
      .replace(/[/+=]/g, '');
    const uniqueId = `${urlHash}_${timestamp}`;

    // Build yt-dlp arguments
    let args: string[] = [];
    const outputTemplate = path.join(
      DOWNLOADS_DIR,
      `${uniqueId}_%(title)s.%(ext)s`,
    );

    if (format === 'mp3') {
      // Audio only (MP3)
      args = [
        '-x', // Extract audio
        '--audio-format',
        'mp3',
        '--audio-quality',
        '0', // Best quality
        '-o',
        outputTemplate,
        '--newline',
        '--progress',
        '--no-warnings',
        safeUrl,
      ];
    } else {
      // Video (MP4)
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
        '--newline',
        '--progress',
        '--no-warnings',
        url,
      ];
    }

    // console.log('Running yt-dlp with args:', args.join(' '));

    // Create streaming response
    const stream = new ReadableStream({
      async start(controller) {
        const ytdlp = spawn('yt-dlp', args);

        ytdlp.stdout.on('data', (data) => {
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

        ytdlp.stderr.on('data', () => {
          //   console.error('yt-dlp error:', data.toString());
        });

        ytdlp.on('close', (code) => {
          if (code === 0) {
            // Find the downloaded file
            const files = fs
              .readdirSync(DOWNLOADS_DIR)
              .filter((f) => f.startsWith(uniqueId));

            if (files.length > 0) {
              const filename = files[0];
              const message =
                JSON.stringify({
                  type: 'complete',
                  success: true,
                  filename: filename,
                  downloadUrl: `/api/file/${filename}`,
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
            const message =
              JSON.stringify({
                type: 'error',
                error: `Download failed with code ${code}`,
              }) + '\n';

            controller.enqueue(new TextEncoder().encode(message));
            controller.close();
          }
        });

        ytdlp.on('error', (error) => {
          const message =
            JSON.stringify({
              type: 'error',
              error: error.message,
            }) + '\n';

          controller.enqueue(new TextEncoder().encode(message));
          controller.close();
        });
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'application/json',
        'Transfer-Encoding': 'chunked',
      },
    });
  } catch (error: unknown) {
    // console.error('Download error:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(
      JSON.stringify({ error: 'Internal server error', details: errorMessage }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      },
    );
  }
}
