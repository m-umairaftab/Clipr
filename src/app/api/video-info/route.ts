import { NextRequest, NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';
import { TQualityOption, TYtDlpResponse } from '../types';
import { isValidUrl } from '@/constants';

const execPromise = promisify(exec);

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }
    if (!isValidUrl(url)) {
      return new Response(JSON.stringify({ error: 'Invalid URL' }), {
        status: 400,
      });
    }
    const safeUrl = encodeURI(url);

    // console.log('Fetching video info for:', url);

    // Run yt-dlp to get video info
    const command = `yt-dlp --dump-json --no-warnings "${safeUrl}"`;
    const { stdout, stderr } = await execPromise(command, {
      maxBuffer: 10 * 1024 * 1024, // 10MB buffer
    });

    if (stderr) {
      //   console.error('yt-dlp stderr:', stderr);
    }

    // Parse JSON response with Type Assertion
    const videoInfo = JSON.parse(stdout) as TYtDlpResponse;

    // Detect platform
    const platform = detectPlatform(url);

    // Extract available video qualities
    const formats = videoInfo.formats || [];

    const videoFormats: TQualityOption[] = formats
      .filter((f) => f.vcodec !== 'none' && f.acodec !== 'none' && f.height)
      .map((f) => ({
        formatId: f.format_id,
        // We know height is a number here because of the filter check above
        value: (f.height as number).toString(),
        label: `${f.height}p${(f.height as number) >= 1080 ? ' (Full HD)' : (f.height as number) >= 720 ? ' (HD)' : ''}`,
        height: f.height as number,
        filesize: f.filesize ?? null, // Use nullish coalescing to match your logic
      }))
      .sort((a, b) => b.height - a.height);

    // Get unique qualities
    const uniqueQualities = Array.from(
      new Map(videoFormats.map((f) => [f.value, f])).values(),
    );

    // Return formatted response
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
                formatId: 'best',
                value: '1080',
                label: '1080p (Full HD)',
                height: 1080,
                filesize: null,
              },
              {
                formatId: 'best',
                value: '720',
                label: '720p (HD)',
                height: 720,
                filesize: null,
              },
              {
                formatId: 'best',
                value: '480',
                label: '480p',
                height: 480,
                filesize: null,
              },
            ],
    });
  } catch (error: unknown) {
    // console.error('Error fetching video info:', error);

    // Type narrowing for error
    const errorMessage = error instanceof Error ? error.message : String(error);

    return NextResponse.json(
      {
        error: 'Failed to fetch video info',
        details: errorMessage,
      },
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
    if (pattern.test(url)) {
      return platform;
    }
  }

  return 'unknown';
}
