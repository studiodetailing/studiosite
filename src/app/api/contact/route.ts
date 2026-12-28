import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';
import { sendContactNotification } from '@/lib/email';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !email.includes('@') || !message) {
      return NextResponse.json(
        { error: 'Name, valid email, and message are required.' },
        { status: 400 }
      );
    }

    const doc = {
      name,
      email,
      phone,
      message,
      createdAt: new Date().toISOString(),
    };

    const db = await getDb();
    let insertedId = `local-${Date.now()}`;
    if (db) {
      const result = await db.collection('contact_messages').insertOne(doc);
      insertedId = result.insertedId.toString();
    }

    await sendContactNotification({ name, email, phone, message });

    return NextResponse.json(
      { message: "Thanks! We'll get back to you soon.", id: insertedId },
      { status: 201 }
    );
  } catch (err) {
    console.error('Contact submit error:', err);
    return NextResponse.json({ error: 'Failed to submit enquiry.' }, { status: 500 });
  }
}
