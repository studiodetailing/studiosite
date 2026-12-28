import { NextResponse } from 'next/server';
import { getAdminSession } from './auth';
import { getDb } from './mongodb';
import { ObjectId, type Db } from 'mongodb';

export async function requireAdminDb(): Promise<
  { db: Db; error?: never } | { db?: never; error: NextResponse }
> {
  const session = await getAdminSession();
  if (!session) {
    return { error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }) };
  }
  const db = await getDb();
  if (!db) {
    return {
      error: NextResponse.json(
        { error: 'MongoDB is not configured. Set MONGODB_URI in .env.local.' },
        { status: 503 }
      ),
    };
  }
  return { db };
}

export function parseObjectId(id: string): ObjectId | null {
  return ObjectId.isValid(id) ? new ObjectId(id) : null;
}
