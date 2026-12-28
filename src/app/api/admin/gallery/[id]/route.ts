import { NextResponse } from 'next/server';
import { parseObjectId, requireAdminDb } from '@/lib/admin-api';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdminDb();
  if (auth.error) return auth.error;

  const { id } = await params;
  const oid = parseObjectId(id);
  if (!oid) return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });

  const body = await req.json();
  const update: Record<string, unknown> = {};
  if (typeof body.title === 'string') update.title = body.title.trim();
  if (typeof body.mediaUrl === 'string') update.mediaUrl = body.mediaUrl.trim();
  if (body.mediaType === 'IMAGE' || body.mediaType === 'VIDEO') update.mediaType = body.mediaType;
  if (typeof body.category === 'string') update.category = body.category.trim();
  if (typeof body.featuredOnCarousel === 'boolean') update.featuredOnCarousel = body.featuredOnCarousel;

  const result = await auth.db.collection('gallery_items').findOneAndUpdate(
    { _id: oid },
    { $set: update },
    { returnDocument: 'after' }
  );
  if (!result) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const { _id, ...rest } = result;
  return NextResponse.json({ id: _id.toString(), ...rest });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdminDb();
  if (auth.error) return auth.error;

  const { id } = await params;
  const oid = parseObjectId(id);
  if (!oid) return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });

  const result = await auth.db.collection('gallery_items').deleteOne({ _id: oid });
  if (result.deletedCount === 0) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ ok: true });
}
