import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';

const DOWNLOADS_DIR = path.join(process.cwd(), 'downloads');

export async function GET(
  request: NextRequest,
  { params }: { params: { filename: string } },
) {
  try {
    const { filename } = params;
    const filePath = path.join(DOWNLOADS_DIR, filename);

    // console.log('📤 Serving file:', filename);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 });
    }

    // Read file
    const fileBuffer = fs.readFileSync(filePath);
    const stats = fs.statSync(filePath);

    // Determine content type
    const ext = path.extname(filename).toLowerCase();
    const contentType = ext === '.mp3' ? 'audio/mpeg' : 'video/mp4';

    // Create response with proper headers
    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': contentType,
        'Content-Length': stats.size.toString(),
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (error: unknown) {
    // console.error('File serve error:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error occurred';
    return NextResponse.json(
      { error: 'Failed to serve file', details: errorMessage },
      { status: 500 },
    );
  }
}
