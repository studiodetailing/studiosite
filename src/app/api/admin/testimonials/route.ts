import { NextResponse } from 'next/server';
import { requireAdminDb } from '@/lib/admin-api';
import { getTestimonials } from '@/lib/data';

export async function GET() {
  const auth = await requireAdminDb();
  if (auth.error) return auth.error;
  const items = await getTestimonials();
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const auth = await requireAdminDb();
  if (auth.error) return auth.error;

  const body = await req.json();
  const customerName = typeof body.customerName === 'string' ? body.customerName.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const rating = typeof body.rating === 'number' ? Math.min(5, Math.max(1, body.rating)) : 5;

  if (!customerName || !message) {
    return NextResponse.json({ error: 'Customer name and message are required' }, { status: 400 });
  }

  const doc = {
    customerName,
    message,
    rating,
    createdAt: new Date().toISOString(),
  };

  const result = await auth.db.collection('testimonials').insertOne(doc);
  return NextResponse.json({ id: result.insertedId.toString(), ...doc }, { status: 201 });
}
