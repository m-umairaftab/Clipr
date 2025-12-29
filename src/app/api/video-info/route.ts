import { NextRequest, NextResponse } from 'next/server';
import { execSync, spawn } from 'child_process';
import { TFormatWithHeight, TQualityOption, TYtDlpResponse } from '../types';
import { isValidDownloadUrl, isValidUrl } from '@/constants';

function isYtDlpAvailable(): boolean {
  try {
    execSync('yt-dlp --version', { stdio: 'ignore' });
    return true;
  } catch {
    return false;
  }
}
async function getYtDlpInfo(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    // Availability check of yt dlp tool
    if (!isYtDlpAvailable()) {
      return reject(
        new Error('yt-dlp is not installed or not available in PATH'),
      );
    }

    const child = spawn('yt-dlp', ['--dump-json', '--no-warnings', url]);

    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (data) => (stdout += data));
    child.stderr.on('data', (data) => (stderr += data));

    child.on('close', (code) => {
      if (code === 0) resolve(stdout);
      else reject(new Error(stderr || `yt-dlp exited with code ${code}`));
    });

    child.on('error', (err: NodeJS.ErrnoException) => {
      if (err.code === 'ENOENT') {
        reject(
          new Error(
            'yt-dlp not found. Please install yt-dlp and ensure it is in PATH.',
          ),
        );
      } else {
        reject(err);
      }
    });
  });
}

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    // Validations
    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }
    if (!isValidDownloadUrl(url) || !isValidUrl(url)) {
      return NextResponse.json(
        { error: 'Invalid or unsafe URL' },
        { status: 400 },
      );
    }

    const safeUrl = encodeURI(url);

    // Run yt-dlp using the streaming helper
    const stdout = await getYtDlpInfo(safeUrl);
    const parsed = JSON.parse(stdout);

    // Runtime check
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Invalid response from yt-dlp');
    }

    const videoInfo = JSON.parse(stdout) as TYtDlpResponse;

    // Process Platform & Formats
    const platform = detectPlatform(url);
    const formats = videoInfo.formats || [];

    const videoFormats: TQualityOption[] = formats
      .filter(
        (f): f is TFormatWithHeight =>
          f.vcodec !== 'none' &&
          f.acodec !== 'none' &&
          typeof f.height === 'number',
      )
      .map((f) => ({
        formatId: f.format_id,
        value: f.height.toString(),
        label: `${f.height}p${f.height >= 1080 ? ' (Full HD)' : f.height >= 720 ? ' (HD)' : ''}`,
        height: f.height,
        filesize: f.filesize ?? null,
      }))
      .sort((a, b) => b.height - a.height);

    // Remove duplicate qualities
    const uniqueQualities = Array.from(
      new Map(videoFormats.map((f) => [f.value, f])).values(),
    );

    // Final Response
    return NextResponse.json({
      url: url,
      platform: platform,
      title: videoInfo.title,
      thumbnail: videoInfo.thumbnail,
      duration: videoInfo.duration || 0,
      uploader: videoInfo.uploader || videoInfo.channel || 'Unknown',
      availableQualities:
        uniqueQualities.length > 0
          ? uniqueQualities
          : [
              {
                formatId:
                  'bestvideo[height<=1080]+bestaudio/best[height<=1080]/best',
                value: '1080',
                label: '1080p (Full HD)',
                height: 1080,
                filesize: null,
              },
              {
                formatId:
                  'bestvideo[height<=720]+bestaudio/best[height<=720]/best',
                value: '720',
                label: '720p (HD)',
                height: 720,
                filesize: null,
              },
              {
                formatId:
                  'bestvideo[height<=480]+bestaudio/best[height<=480]/best',
                value: '480',
                label: '480p',
                height: 480,
                filesize: null,
              },
            ],
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      { error: 'Failed to fetch video info', details: errorMessage },
      { status: 500 },
    );
  }
}

function detectPlatform(url: string): string {
  const patterns: Record<string, RegExp> = {
    youtube: /(?:youtube\.com|youtu\.be)/i,
    tiktok: /tiktok\.com/i,
    instagram: /instagram\.com/i,
    twitter: /(?:twitter\.com|x\.com)/i,
    facebook: /facebook\.com/i,
    vimeo: /vimeo\.com/i,
  };

  for (const [platform, pattern] of Object.entries(patterns)) {
    if (pattern.test(url)) return platform;
  }
  return 'unknown';
}
