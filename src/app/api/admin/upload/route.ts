import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { isR2Configured, uploadToR2 } from '@/lib/r2';

const ALLOWED_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'video/mp4',
  'video/webm',
  'video/quicktime',
]);

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!isR2Configured()) {
    return NextResponse.json(
      {
        error: 'Cloudflare R2 is not configured yet. Add UTHO_S3_* or R2_* keys in .env.local.',
        configured: false,
      },
      { status: 503 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file');
    const folderRaw = formData.get('folder');
    const folder = folderRaw === 'upcoming' ? 'upcoming' : 'gallery';

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: 'Unsupported file type. Use JPG, PNG, WebP, AVIF, MP4, WebM, or MOV.' },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const result = await uploadToR2({
      buffer,
      filename: file.name,
      contentType: file.type,
      folder,
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error('R2 upload error:', err);
    return NextResponse.json({ error: 'Failed to upload file to R2' }, { status: 500 });
  }
}
