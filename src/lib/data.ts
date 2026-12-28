import {
  DEFAULT_GALLERY,
  DEFAULT_SERVICES,
  DEFAULT_TESTIMONIALS,
  DEFAULT_UPCOMING,
  ensureSeeded,
  getDb,
  serializeDoc,
} from './mongodb';
import type { GalleryItem, ServicePackage, Testimonial, UpcomingItem } from './types';
import type { ObjectId } from 'mongodb';

export async function getGalleryItems(): Promise<GalleryItem[]> {
  const db = await getDb();
  if (!db) {
    return DEFAULT_GALLERY.map((item, idx) => ({ id: `default-gallery-${idx}`, ...item }));
  }
  await ensureSeeded(db);
  const docs = await db.collection('gallery_items').find().sort({ createdAt: -1 }).toArray();
  return docs.map((d) => serializeDoc(d as unknown as { _id: ObjectId } & Omit<GalleryItem, 'id'>));
}

export async function getServicePackages(onlyActive = true): Promise<ServicePackage[]> {
  const db = await getDb();
  if (!db) {
    return DEFAULT_SERVICES.map((item, idx) => ({ id: `default-service-${idx}`, ...item }));
  }
  await ensureSeeded(db);
  const filter = onlyActive ? { active: true } : {};
  const docs = await db.collection('service_packages').find(filter).sort({ sortOrder: 1, createdAt: -1 }).toArray();
  return docs.map((d) => serializeDoc(d as unknown as { _id: ObjectId } & Omit<ServicePackage, 'id'>));
}

export async function getUpcomingItems(onlyActive = true): Promise<UpcomingItem[]> {
  const db = await getDb();
  if (!db) {
    return DEFAULT_UPCOMING.map((item, idx) => ({ id: `default-upcoming-${idx}`, ...item }));
  }
  await ensureSeeded(db);
  const filter = onlyActive ? { active: true } : {};
  const docs = await db.collection('upcoming_items').find(filter).sort({ createdAt: -1 }).toArray();
  return docs.map((d) => serializeDoc(d as unknown as { _id: ObjectId } & Omit<UpcomingItem, 'id'>));
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const db = await getDb();
  if (!db) {
    return DEFAULT_TESTIMONIALS.map((item, idx) => ({ id: `default-testimonial-${idx}`, ...item }));
  }
  await ensureSeeded(db);
  const docs = await db.collection('testimonials').find().sort({ createdAt: -1 }).toArray();
  return docs.map((d) => serializeDoc(d as unknown as { _id: ObjectId } & Omit<Testimonial, 'id'>));
}
