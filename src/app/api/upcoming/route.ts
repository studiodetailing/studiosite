import { NextResponse } from 'next/server';
import { getUpcomingItems } from '@/lib/data';

export async function GET() {
  const items = await getUpcomingItems(true);
  return NextResponse.json(items);
}
