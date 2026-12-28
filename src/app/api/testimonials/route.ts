import { NextResponse } from 'next/server';
import { getTestimonials } from '@/lib/data';

export async function GET() {
  const items = await getTestimonials();
  return NextResponse.json(items);
}
