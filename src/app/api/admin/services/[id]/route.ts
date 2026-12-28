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
  if (typeof body.name === 'string') update.name = body.name.trim();
  if (typeof body.category === 'string') update.category = body.category.trim();
  if (typeof body.description === 'string') update.description = body.description.trim();
  if (typeof body.icon === 'string') update.icon = body.icon.trim();
  if (Array.isArray(body.prices)) update.prices = body.prices;
  if (Array.isArray(body.features)) update.features = body.features;
  if (typeof body.active === 'boolean') update.active = body.active;
  if (typeof body.sortOrder === 'number') update.sortOrder = body.sortOrder;

  const result = await auth.db.collection('service_packages').findOneAndUpdate(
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

  const result = await auth.db.collection('service_packages').deleteOne({ _id: oid });
  if (result.deletedCount === 0) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ ok: true });
}
