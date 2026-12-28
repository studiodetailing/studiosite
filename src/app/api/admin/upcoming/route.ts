import { NextResponse } from 'next/server';
import { requireAdminDb } from '@/lib/admin-api';
import { getUpcomingItems } from '@/lib/data';

export async function GET() {
  const auth = await requireAdminDb();
  if (auth.error) return auth.error;
  const items = await getUpcomingItems(false);
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const auth = await requireAdminDb();
  if (auth.error) return auth.error;

  const body = await req.json();
  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  const tag = ['Upcoming', 'Limited Offer', 'New Launch'].includes(body.tag) ? body.tag : 'Upcoming';
  const launchDate = typeof body.launchDate === 'string' ? body.launchDate.trim() : '';
  const mediaUrl = typeof body.mediaUrl === 'string' ? body.mediaUrl.trim() : '';
  const mediaType = body.mediaType === 'VIDEO' ? 'VIDEO' : 'IMAGE';
  const active = body.active !== false;

  if (!title || !description) {
    return NextResponse.json({ error: 'Title and description are required' }, { status: 400 });
  }

  const doc = {
    title,
    description,
    tag,
    launchDate,
    mediaUrl,
    mediaType,
    active,
    createdAt: new Date().toISOString(),
  };

  const result = await auth.db.collection('upcoming_items').insertOne(doc);
  return NextResponse.json({ id: result.insertedId.toString(), ...doc }, { status: 201 });
}
