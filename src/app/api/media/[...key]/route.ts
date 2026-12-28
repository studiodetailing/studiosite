import { NextResponse } from 'next/server';
import { getFromR2, isR2Configured } from '@/lib/r2';

export async function GET(_req: Request, { params }: { params: Promise<{ key: string[] }> }) {
  if (!isR2Configured()) {
    return NextResponse.json({ error: 'Storage not configured' }, { status: 503 });
  }

  const { key } = await params;
  const objectKey = key.join('/');

  if (!objectKey.startsWith('arohi-website/')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const data = await getFromR2(objectKey);
    const bytes = await data.Body?.transformToByteArray();
    if (!bytes) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    return new NextResponse(Buffer.from(bytes), {
      headers: {
        'Content-Type': data.ContentType || 'application/octet-stream',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Media not found' }, { status: 404 });
  }
}
