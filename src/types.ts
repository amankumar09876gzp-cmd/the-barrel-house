export interface Room {
  id: string;
  name: string;
  description: string;
  category: string;
  size: string;
  bedType: string;
  capacity: string;
  amenities: string[];
  images: string[];
  featured: boolean;
}

export interface RoomCategory {
  id: string;
  name: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: 'exterior' | 'rooms' | 'dining' | 'reception' | 'party_hall' | 'guest_experience' | string;
  title: string;
  description?: string;
  order: number;
}

export interface VideoItem {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  featuredImage: string;
  author: string;
  date: string;
  tags: string[];
  readTime: string;
}

export interface Amenity {
  id: string;
  name: string;
  iconName: string;
  category: 'Room' | 'Hotel' | 'Dining' | 'Wellness' | string;
  description: string;
}

export interface LuxuryOffer {
  id: string;
  title: string;
  description: string;
  validity: string;
  code: string;
}

export interface EventService {
  id: string;
  title: string;
  description: string;
  capacity: string;
  services: string[];
  image: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  rating: number;
  content: string;
  date: string;
  avatar: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'booking' | 'dining' | 'event' | 'facilities' | string;
}

export interface BookingInquiry {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceType: 'room' | 'restaurant' | 'event';
  bookingDate?: string; // For restaurant / event
  checkIn?: string; // For rooms
  checkOut?: string; // For rooms
  guests: number;
  selectedItemName: string; // Room name, dining option, or event type
  status: 'pending' | 'confirmed' | 'cancelled';
  notes?: string;
  timestamp: string;
}

export interface ContactRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied';
  timestamp: string;
}

export interface RestaurantItem {
  id: string;
  name: string;
  description: string;
  diningType: 'Fine Dining' | 'Family Dining' | 'Corporate Dining' | 'Private Dining' | string;
  timing: string;
  dressCode: string;
  signatureDish: string;
  image: string;
  menuItems: { name: string; description: string; tag: string }[];
}

export interface HomepageContent {
  logoName: string;
  tagline: string;
  shortDescription: string;
  detailedAbout: string;
  aboutImage1: string;
  aboutImage2: string;
  addressLines: string[];
  phone: string;
  whatsapp: string;
  email: string;
  googleMapsEmbedUrl: string;
  bannerImages: string[];
}

export interface SEOMetadata {
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  keywords: string[];
}

export interface SMTPSettings {
  host: string;
  port: number;
  username: string;
  sender: string;
  testEmailStatus?: string;
}
