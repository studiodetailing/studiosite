import { NextResponse } from 'next/server';
import { parseObjectId, requireAdminDb } from '@/lib/admin-api';

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth = await requireAdminDb();
  if (auth.error) return auth.error;

  const { id } = await params;
  const oid = parseObjectId(id);
  if (!oid) return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });

  const result = await auth.db.collection('testimonials').deleteOne({ _id: oid });
  if (result.deletedCount === 0) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ ok: true });
}
