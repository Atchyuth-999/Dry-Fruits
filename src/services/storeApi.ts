import { PRODUCTS } from '../data/products';
import { INITIAL_REVIEWS } from '../data/reviews';
import { BulkEnquiry, CustomerReview, OrderRecord, Product } from '../types/store';

/**
 * Store API layer.
 * Uses VITE_API_BASE_URL when configured for a production backend;
 * otherwise falls back gracefully to curated local catalog + persistent localStorage.
 */
const API_BASE = (import.meta as unknown as { env?: Record<string, string> }).env?.VITE_API_BASE_URL || '';

const STORAGE_KEYS = {
  orders: 'golden_orchard_orders_v1',
  reviews: 'golden_orchard_reviews_v1',
  enquiries: 'golden_orchard_enquiries_v1',
  newsletter: 'golden_orchard_newsletter_v1',
};

const SEEDED_SAMPLE_ORDER: OrderRecord = {
  id: 'GO-2026-1042',
  createdAt: '2026-12-18T10:30:00.000Z',
  customerName: 'Aarav Mehta',
  email: 'aarav.sample@example.com',
  phone: '9820000000',
  addressSummary: '14 Lotus Residency, Indiranagar, Bengaluru, Karnataka',
  pincode: '560038',
  deliveryMethod: 'standard',
  paymentMethod: 'cod',
  items: [
    {
      key: 'go-alm-01::500g::once',
      productId: 'go-alm-01',
      slug: 'kashmiri-mamra-almonds',
      name: 'Kashmiri Mamra Royal Almonds',
      image: '/images/almonds-bowl.jpg',
      weight: '500g',
      unitPrice: 1320,
      quantity: 1,
    },
    {
      key: 'go-dat-01::250g::once',
      productId: 'go-dat-01',
      slug: 'royal-jumbo-medjool-dates',
      name: 'Royal Jumbo Medjool Dates',
      image: '/images/dates-medjool.jpg',
      weight: '250g',
      unitPrice: 425,
      quantity: 1,
    },
  ],
  subtotal: 1745,
  discount: 0,
  shipping: 0,
  tax: 87,
  total: 1832,
  status: 'Shipped',
  estimatedDelivery: '22 December 2026',
};

export const storeApi = {
  async fetchProducts(): Promise<Product[]> {
    if (API_BASE) {
      const res = await fetch(`${API_BASE}/api/products`);
      if (res.ok) return (await res.json()) as Product[];
    }
    return PRODUCTS;
  },

  async fetchOrders(): Promise<OrderRecord[]> {
    if (API_BASE) {
      const res = await fetch(`${API_BASE}/api/orders`);
      if (res.ok) return (await res.json()) as OrderRecord[];
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.orders);
      if (!raw) {
        localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify([SEEDED_SAMPLE_ORDER]));
        return [SEEDED_SAMPLE_ORDER];
      }
      const parsed = JSON.parse(raw) as OrderRecord[];
      return parsed.length > 0 ? parsed : [SEEDED_SAMPLE_ORDER];
    } catch {
      return [SEEDED_SAMPLE_ORDER];
    }
  },

  async createOrder(order: OrderRecord): Promise<OrderRecord> {
    if (API_BASE) {
      const res = await fetch(`${API_BASE}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order),
      });
      if (res.ok) return (await res.json()) as OrderRecord;
    }
    const existing = await this.fetchOrders();
    const updated = [order, ...existing];
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(updated));
    return order;
  },

  async fetchReviews(): Promise<CustomerReview[]> {
    if (API_BASE) {
      const res = await fetch(`${API_BASE}/api/reviews`);
      if (res.ok) return (await res.json()) as CustomerReview[];
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.reviews);
      if (!raw) {
        localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(INITIAL_REVIEWS));
        return INITIAL_REVIEWS;
      }
      return JSON.parse(raw) as CustomerReview[];
    } catch {
      return INITIAL_REVIEWS;
    }
  },

  async submitReview(review: CustomerReview): Promise<CustomerReview> {
    if (API_BASE) {
      const res = await fetch(`${API_BASE}/api/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(review),
      });
      if (res.ok) return (await res.json()) as CustomerReview;
    }
    const existing = await this.fetchReviews();
    const updated = [review, ...existing];
    localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(updated));
    return review;
  },

  async submitBulkEnquiry(enquiry: BulkEnquiry): Promise<BulkEnquiry> {
    if (API_BASE) {
      const res = await fetch(`${API_BASE}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enquiry),
      });
      if (res.ok) return (await res.json()) as BulkEnquiry;
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.enquiries);
      const list: BulkEnquiry[] = raw ? JSON.parse(raw) : [];
      localStorage.setItem(STORAGE_KEYS.enquiries, JSON.stringify([enquiry, ...list]));
    } catch {
      // ignore storage errors
    }
    return enquiry;
  },

  async subscribeNewsletter(email: string): Promise<{ ok: boolean }> {
    if (API_BASE) {
      const res = await fetch(`${API_BASE}/api/newsletter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) return { ok: true };
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.newsletter);
      const list: string[] = raw ? JSON.parse(raw) : [];
      if (!list.includes(email)) {
        localStorage.setItem(STORAGE_KEYS.newsletter, JSON.stringify([...list, email]));
      }
    } catch {
      // ignore
    }
    return { ok: true };
  },
};
