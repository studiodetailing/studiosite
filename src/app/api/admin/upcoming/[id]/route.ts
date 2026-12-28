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
  if (typeof body.description === 'string') update.description = body.description.trim();
  if (['Upcoming', 'Limited Offer', 'New Launch'].includes(body.tag)) update.tag = body.tag;
  if (typeof body.launchDate === 'string') update.launchDate = body.launchDate.trim();
  if (typeof body.mediaUrl === 'string') update.mediaUrl = body.mediaUrl.trim();
  if (body.mediaType === 'IMAGE' || body.mediaType === 'VIDEO') update.mediaType = body.mediaType;
  if (typeof body.active === 'boolean') update.active = body.active;

  const result = await auth.db.collection('upcoming_items').findOneAndUpdate(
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

  const result = await auth.db.collection('upcoming_items').deleteOne({ _id: oid });
  if (result.deletedCount === 0) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ ok: true });
}
