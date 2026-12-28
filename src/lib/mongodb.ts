import { MongoClient, Db, ObjectId } from 'mongodb';
import type { GalleryItem, ServicePackage, Testimonial, UpcomingItem } from './types';

const globalForMongo = globalThis as unknown as {
  mongoClientPromise?: Promise<MongoClient>;
};

export function isMongoConfigured(): boolean {
  const uri = process.env.MONGODB_URI?.trim();
  return Boolean(uri && (uri.startsWith('mongodb://') || uri.startsWith('mongodb+srv://')));
}

export async function getDb(): Promise<Db | null> {
  if (!isMongoConfigured()) return null;

  const uri = process.env.MONGODB_URI!.trim();
  try {
    if (!globalForMongo.mongoClientPromise) {
      const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
      globalForMongo.mongoClientPromise = client.connect();
    }

    const client = await globalForMongo.mongoClientPromise;
    const dbName = process.env.MONGODB_DB?.trim() || 'arohicar';
    return client.db(dbName);
  } catch (err) {
    // Reset failed promise so next request can retry after URI/network fix
    globalForMongo.mongoClientPromise = undefined;
    console.error('MongoDB connection failed:', err);
    return null;
  }
}

export function serializeDoc<T extends { _id: ObjectId }>(doc: T): Omit<T, '_id'> & { id: string } {
  const { _id, ...rest } = doc;
  return { id: _id.toString(), ...rest };
}

export const DEFAULT_GALLERY: Omit<GalleryItem, 'id'>[] = [
  {
    title: 'The Detailing Studio — Shop Front',
    mediaUrl: '/carousel/shop-1.png',
    mediaType: 'IMAGE',
    category: 'Studio',
    featuredOnCarousel: true,
    createdAt: new Date().toISOString(),
  },
  {
    title: 'Ceramic Coating Finish',
    mediaUrl: '/gallery/ceramic-coating-1.png',
    mediaType: 'IMAGE',
    category: 'Ceramic Coating',
    featuredOnCarousel: true,
    createdAt: new Date().toISOString(),
  },
  {
    title: 'PPF Applied — Full Body Shield',
    mediaUrl: '/gallery/ppf-1.png',
    mediaType: 'IMAGE',
    category: 'PPF',
    featuredOnCarousel: true,
    createdAt: new Date().toISOString(),
  },
  {
    title: 'Interior Deep Clean',
    mediaUrl: '/gallery/interior-clean-1.png',
    mediaType: 'IMAGE',
    category: 'Interior Cleaning',
    featuredOnCarousel: false,
    createdAt: new Date().toISOString(),
  },
  {
    title: 'Rubbing & Teflon Polishing',
    mediaUrl: '/gallery/rubbing-polish-1.png',
    mediaType: 'IMAGE',
    category: 'Rubbing & Teflon Coating',
    featuredOnCarousel: true,
    createdAt: new Date().toISOString(),
  },
];

export const DEFAULT_SERVICES: Omit<ServicePackage, 'id'>[] = [
  {
    name: '9H Ceramic Coating',
    category: 'Paint Protection',
    description: 'Long-lasting hydrophobic shine, UV protection, and deep gloss for cars & bikes.',
    icon: '✨',
    prices: [
      { vehicleType: 'Bike', price: '₹3,999', originalPrice: '₹4,999' },
      { vehicleType: 'Hatchback', price: '₹14,999', originalPrice: '₹18,000' },
      { vehicleType: 'Sedan', price: '₹17,999', originalPrice: '₹21,000' },
      { vehicleType: 'SUV', price: '₹20,999', originalPrice: '₹25,000' },
    ],
    features: ['3-Step Paint Correction', '2 Layers 9H Ceramic', '1-Year Free Maintenance Check'],
    active: true,
    sortOrder: 1,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'PPF (Paint Protection Film)',
    category: 'Paint Protection',
    description: 'Self-healing invisible TPU film that shields against stone chips, scratches & swirl marks.',
    icon: '🛡️',
    prices: [
      { vehicleType: 'Bike Tank / Partial', price: '₹4,500' },
      { vehicleType: 'Hatchback', price: '₹45,000' },
      { vehicleType: 'Sedan', price: '₹52,000' },
      { vehicleType: 'SUV', price: '₹60,000' },
    ],
    features: ['Self-Healing TPU Film', 'Yellowing Warranty', 'Edge-Wrapped Finish'],
    active: true,
    sortOrder: 2,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Rubbing & Teflon Coating',
    category: 'Paint Correction',
    description: 'Removes oxidation and minor swirls, restoring a smooth, glossy protective layer.',
    icon: '🧴',
    prices: [
      { vehicleType: 'Hatchback', price: '₹2,499' },
      { vehicleType: 'Sedan', price: '₹2,999' },
      { vehicleType: 'SUV', price: '₹3,499' },
    ],
    features: ['Machine Compounding', 'Swirl Reduction', 'Polymer Sealant Coat'],
    active: true,
    sortOrder: 3,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Interior Deep Cleaning',
    category: 'Interior Care',
    description: 'Steam sanitization & deep stain removal for seats, roof liner, dashboard, and carpets.',
    icon: '🚗',
    prices: [
      { vehicleType: 'Hatchback', price: '₹1,499' },
      { vehicleType: 'Sedan', price: '₹1,799' },
      { vehicleType: 'SUV', price: '₹2,199' },
    ],
    features: ['Steam Sanitization', 'Leather Conditioning', 'Odour Removal'],
    active: true,
    sortOrder: 4,
    createdAt: new Date().toISOString(),
  },
  {
    name: 'Foam Wash & AC Cleaning',
    category: 'Regular Care',
    description: 'pH-neutral snow foam wash plus AC vent & cooling coil cleaning for fresh cabin air.',
    icon: '💦',
    prices: [
      { vehicleType: 'Bike Wash', price: '₹199' },
      { vehicleType: 'Car Foam Wash', price: '₹499' },
      { vehicleType: 'AC Vent & Coil Clean', price: '₹999' },
    ],
    features: ['pH-Neutral Snow Foam', 'Underbody Rinse', 'Microfiber Dry'],
    active: true,
    sortOrder: 5,
    createdAt: new Date().toISOString(),
  },
];

export const DEFAULT_UPCOMING: Omit<UpcomingItem, 'id'>[] = [
  {
    title: 'Graphene 10H Coating — Launching Soon',
    description: 'Next-gen graphene-infused ceramic protection with higher heat resistance and 5-year durability. Pre-book now for early-bird pricing.',
    tag: 'Upcoming',
    launchDate: 'Coming Next Month',
    mediaUrl: '/carousel/shop-2.png',
    mediaType: 'IMAGE',
    active: true,
    createdAt: new Date().toISOString(),
  },
  {
    title: 'Monsoon Underbody & Anti-Rust Package',
    description: 'Complete chassis wash + rubberized anti-rust coating + windshield water-repellent treatment at special combo pricing.',
    tag: 'Limited Offer',
    launchDate: 'Book This Week',
    mediaUrl: '/carousel/pricelist-1.png',
    mediaType: 'IMAGE',
    active: true,
    createdAt: new Date().toISOString(),
  },
];

export const DEFAULT_TESTIMONIALS: Omit<Testimonial, 'id'>[] = [
  {
    customerName: 'Rohan S.',
    message: 'Excellent ceramic coating, my car looked brand new! Very transparent pricing and timely delivery.',
    rating: 5,
    createdAt: new Date().toISOString(),
  },
  {
    customerName: 'Priya M.',
    message: 'Very professional team, interior deep cleaning removed stubborn stains completely.',
    rating: 5,
    createdAt: new Date().toISOString(),
  },
  {
    customerName: 'Amit K.',
    message: 'Good PPF work on my SUV, happy with the edge finish and after-service care.',
    rating: 5,
    createdAt: new Date().toISOString(),
  },
];

let seededOnce = false;

export async function ensureSeeded(db: Db): Promise<void> {
  if (seededOnce) return;

  const [galleryCount, servicesCount, upcomingCount, testimonialCount] = await Promise.all([
    db.collection('gallery_items').countDocuments(),
    db.collection('service_packages').countDocuments(),
    db.collection('upcoming_items').countDocuments(),
    db.collection('testimonials').countDocuments(),
  ]);

  const ops: Promise<unknown>[] = [];
  if (galleryCount === 0) ops.push(db.collection('gallery_items').insertMany(DEFAULT_GALLERY));
  if (servicesCount === 0) ops.push(db.collection('service_packages').insertMany(DEFAULT_SERVICES));
  if (upcomingCount === 0) ops.push(db.collection('upcoming_items').insertMany(DEFAULT_UPCOMING));
  if (testimonialCount === 0) ops.push(db.collection('testimonials').insertMany(DEFAULT_TESTIMONIALS));

  if (ops.length > 0) {
    await Promise.all(ops);
  }
  seededOnce = true;
}
