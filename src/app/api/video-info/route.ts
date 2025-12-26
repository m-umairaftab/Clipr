import { NextRequest, NextResponse } from 'next/server';
import { spawn } from 'child_process';
import { TFormatWithHeight, TQualityOption, TYtDlpResponse } from '../types';
import { isValidDownloadUrl, isValidUrl } from '@/constants';

async function getYtDlpInfo(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const child = spawn('yt-dlp', ['--dump-json', '--no-warnings', url]);

    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (data) => (stdout += data));
    child.stderr.on('data', (data) => (stderr += data));

    child.on('close', (code) => {
      if (code === 0) resolve(stdout);
      else reject(new Error(stderr || `yt-dlp exited with code ${code}`));
    });

    child.on('error', (err) => reject(err));
  });
}

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    // 1. Validations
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

    // 2. Run yt-dlp using the streaming helper (No more maxBuffer issues)
    const stdout = await getYtDlpInfo(safeUrl);
    const parsed = JSON.parse(stdout);

    // Runtime check: is it an object and does it have formats?
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Invalid response from yt-dlp');
    }

    const videoInfo = JSON.parse(stdout) as TYtDlpResponse;

    // 3. Process Platform & Formats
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

    // 4. Remove duplicate qualities
    const uniqueQualities = Array.from(
      new Map(videoFormats.map((f) => [f.value, f])).values(),
    );

    // 5. Final Response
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
