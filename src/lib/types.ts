export type MediaType = 'IMAGE' | 'VIDEO';

export interface GalleryItem {
  id: string;
  title: string;
  mediaUrl: string;
  mediaType: MediaType;
  category: string;
  featuredOnCarousel: boolean;
  createdAt: string;
}

export interface VehiclePrice {
  vehicleType: string;
  price: string;
  originalPrice?: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  prices: VehiclePrice[];
  features: string[];
  active: boolean;
  sortOrder: number;
  createdAt: string;
}

export type UpcomingTag = 'Upcoming' | 'Limited Offer' | 'New Launch';

export interface UpcomingItem {
  id: string;
  title: string;
  description: string;
  tag: UpcomingTag;
  launchDate?: string;
  mediaUrl?: string;
  mediaType?: MediaType;
  active: boolean;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  customerName: string;
  message: string;
  rating: number;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  createdAt: string;
}
