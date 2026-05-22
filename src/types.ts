export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  category: 'trending' | 'combos' | 'desserts' | 'all';
  isInstagrammableSpotlight?: boolean;
  ingredients: string[];
  calories: number;
}

export interface AccessoryItem {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  category: 'rings' | 'jewelry' | 'candles' | 'lifestyle';
  isHandmade: boolean;
  material: string;
}

export interface StoreLocation {
  id: string;
  city: string;
  branchName: string;
  address: string;
  hours: string;
  attraction: string;
  tagline: string;
  mapX: number; // Percent from left on custom map
  mapY: number; // Percent from top on custom map
  image: string;
  instagramVibeImg: string;
  instagramHandle: string;
  status: 'Open Now' | 'Fast Filling' | 'Exclusive Event';
}

export interface ReviewItem {
  id: string;
  name: string;
  handle: string;
  text: string;
  rating: number;
  profileImg: string;
  platform: 'instagram' | 'tiktok' | 'google';
  date: string;
}

export interface OfferItem {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  discount: string;
  tag: string;
  expiresIn: string;
}
