import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';
import { Readable } from 'stream';
import { TProps } from '../../types';
import os from 'os';

export const DOWNLOADS_DIR =
  process.env.DOWNLOAD_DIR || path.join(os.tmpdir(), 'mytube-downloads');

export async function GET(request: NextRequest, props: TProps) {
  try {
    const params = await props.params;
    const filename = params.filename;

    if (!filename) {
      throw new Error('Filename param is undefined');
    }

    // 2. Path reconstruct karo
    const DOWNLOADS_DIR = path.join(process.cwd(), 'downloads');
    const filePath = path.join(DOWNLOADS_DIR, filename);

    // Check karo file exist karti hai ya nahi
    if (!fs.existsSync(filePath)) {
      return NextResponse.json(
        { error: 'File not found on server' },
        { status: 404 },
      );
    }

    //File Size checking
    const stats = fs.statSync(filePath);

    //Stream creating
    const nodeStream = fs.createReadStream(filePath);
    const webStream = Readable.toWeb(nodeStream) as ReadableStream;

    //Clean Filename for display
    // e.g. "12345_Video.mp4" -> "Video.mp4"
    const displayFilename = filename.includes('_')
      ? filename.substring(filename.indexOf('_') + 1)
      : filename;

    return new NextResponse(webStream, {
      headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Length': stats.size.toString(),
        'Content-Disposition': `attachment; filename="${encodeURIComponent(displayFilename)}"`,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error', details: error },
      { status: 500 },
    );
  }
}
