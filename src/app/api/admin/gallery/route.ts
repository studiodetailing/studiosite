import { NextResponse } from 'next/server';
import { requireAdminDb } from '@/lib/admin-api';
import { getGalleryItems } from '@/lib/data';

export async function GET() {
  const auth = await requireAdminDb();
  if (auth.error) return auth.error;
  const items = await getGalleryItems();
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const auth = await requireAdminDb();
  if (auth.error) return auth.error;

  const body = await req.json();
  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const mediaUrl = typeof body.mediaUrl === 'string' ? body.mediaUrl.trim() : '';
  const mediaType = body.mediaType === 'VIDEO' ? 'VIDEO' : 'IMAGE';
  const category = typeof body.category === 'string' ? body.category.trim() : 'Detailing';
  const featuredOnCarousel = Boolean(body.featuredOnCarousel);

  if (!title || !mediaUrl) {
    return NextResponse.json({ error: 'Title and media URL are required' }, { status: 400 });
  }

  const doc = {
    title,
    mediaUrl,
    mediaType,
    category,
    featuredOnCarousel,
    createdAt: new Date().toISOString(),
  };

  const result = await auth.db.collection('gallery_items').insertOne(doc);
  return NextResponse.json({ id: result.insertedId.toString(), ...doc }, { status: 201 });
}
