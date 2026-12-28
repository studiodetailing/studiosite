import { NextResponse } from 'next/server';
import { requireAdminDb } from '@/lib/admin-api';
import { getServicePackages } from '@/lib/data';

export async function GET() {
  const auth = await requireAdminDb();
  if (auth.error) return auth.error;
  const items = await getServicePackages(false);
  return NextResponse.json(items);
}

export async function POST(req: Request) {
  const auth = await requireAdminDb();
  if (auth.error) return auth.error;

  const body = await req.json();
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const category = typeof body.category === 'string' ? body.category.trim() : 'Detailing';
  const description = typeof body.description === 'string' ? body.description.trim() : '';
  const icon = typeof body.icon === 'string' ? body.icon.trim() || '✨' : '✨';
  const prices = Array.isArray(body.prices) ? body.prices : [];
  const features = Array.isArray(body.features) ? body.features : [];
  const active = body.active !== false;
  const sortOrder = typeof body.sortOrder === 'number' ? body.sortOrder : 10;

  if (!name || !description) {
    return NextResponse.json({ error: 'Service name and description are required' }, { status: 400 });
  }

  const doc = {
    name,
    category,
    description,
    icon,
    prices,
    features,
    active,
    sortOrder,
    createdAt: new Date().toISOString(),
  };

  const result = await auth.db.collection('service_packages').insertOne(doc);
  return NextResponse.json({ id: result.insertedId.toString(), ...doc }, { status: 201 });
}
