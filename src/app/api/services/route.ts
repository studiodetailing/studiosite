import { NextResponse } from 'next/server';
import { getServicePackages } from '@/lib/data';

export async function GET() {
  const items = await getServicePackages(true);
  return NextResponse.json(items);
}
