import { NextResponse } from 'next/server';
import { requireAdminDb } from '@/lib/admin-api';
import { serializeDoc } from '@/lib/mongodb';
import type { ObjectId } from 'mongodb';
import type { ContactMessage } from '@/lib/types';

export async function GET() {
  const auth = await requireAdminDb();
  if (auth.error) return auth.error;

  const docs = await auth.db.collection('contact_messages').find().sort({ createdAt: -1 }).toArray();
  const items = docs.map((d) =>
    serializeDoc(d as unknown as { _id: ObjectId } & Omit<ContactMessage, 'id'>)
  );
  return NextResponse.json(items);
}
