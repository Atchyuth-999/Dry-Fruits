export type CategorySlug =
  | 'almonds'
  | 'cashews'
  | 'pistachios'
  | 'walnuts'
  | 'dates'
  | 'dried-fruits'
  | 'seeds'
  | 'trail-mixes';

export type DietaryTag =
  | 'Vegan'
  | 'Organic'
  | 'Sugar-Free'
  | 'Raw'
  | 'Roasted'
  | 'Unsalted'
  | 'Lightly Salted';

export type PackSize = '250g' | '500g' | '1kg';

export interface WeightOption {
  weight: PackSize;
  price: number;
  mrp?: number;
  inStock: boolean;
}

export interface NutritionFacts {
  servingSize: string;
  energyKcal: number;
  proteinG: number;
  carbsG: number;
  dietaryFiberG: number;
  healthyFatsG: number;
  sodiumMg: number;
  highlights: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  images: string[];
  weights: WeightOption[];
  badge?: 'Bestseller' | 'New Harvest' | 'Best Value' | 'Single Origin';
  dietaryTags: DietaryTag[];
  origin: string;
  harvestDate: string;
  shelfLife: string;
  storageTips: string;
  nutrition: NutritionFacts;
  rating: number;
  reviewCount: number;
  isFeatured?: boolean;
  isBestseller?: boolean;
  inStock: boolean;
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortTagline: string;
  editorialIntro: string;
  originNote: string;
  healthHighlights: string[];
  image: string;
}

export interface CartItem {
  key: string; // productId::weight::isSubscription or custom-hamper::id
  productId: string;
  slug: string;
  name: string;
  image: string;
  weight: string;
  unitPrice: number;
  quantity: number;
  isSubscription?: boolean;
  customContents?: string[];
  giftMessage?: string;
}

export interface Hamper {
  id: string;
  slug: string;
  name: string;
  occasion: 'Diwali' | 'Eid' | 'Christmas' | 'Weddings' | 'Corporate Gifts' | 'Get Well Soon';
  tagline: string;
  price: number;
  mrp: number;
  weightLabel: string;
  image: string;
  contents: string[];
  badge?: string;
}

export interface RecipeArticle {
  id: string;
  slug: string;
  title: string;
  type: 'Recipe' | 'Nutrition' | 'Storage';
  readTime: string;
  publishedDate: string;
  excerpt: string;
  image: string;
  bodyParagraphs: string[];
  ingredientsOrChecklist: string[];
  relatedProductIds: string[];
}

export interface CustomerReview {
  id: string;
  productId?: string;
  productName?: string;
  category?: CategorySlug;
  customerName: string;
  city: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
  photoUrl?: string;
}

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  addressSummary: string;
  pincode: string;
  deliveryMethod: 'standard' | 'express';
  paymentMethod: 'cod' | 'upi' | 'card' | 'netbanking';
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  status: 'Placed' | 'Packed' | 'Shipped' | 'Delivered';
  estimatedDelivery: string;
}

export interface SubscriptionItem {
  id: string;
  productName: string;
  weight: string;
  price: number;
  frequency: 'Monthly';
  nextDispatch: string;
  status: 'Active' | 'Paused' | 'Cancelled';
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  isSignedIn: boolean;
}

export interface BulkEnquiry {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  estimatedQuantityKg: string;
  deliveryDate: string;
  requirements: string;
  submittedAt: string;
}
