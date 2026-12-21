export const SITE_CONFIG = {
  brandName: 'Golden Orchard',
  tagline: 'Harvested Richness, Delivered Fresh.',
  phone: '9542921225',
  email: 'goldenorchad@gmail.com',
  address: 'Hyderabad, Madhapur',
  whatsappNumber: '9542921225',
  supportHours: 'Monday – Saturday, 9:30 AM – 6:30 PM IST',
  storeTimings: 'Monday – Sunday, 10:00 AM – 8:00 PM IST',
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    youtube: 'https://www.youtube.com/',
    pinterest: 'https://www.pinterest.com/',
  },
  freeShippingThreshold: 999,
  standardShippingFee: 79,
  expressShippingFee: 149,
  gstRate: 0.05, // 5% GST on packaged dry fruits in India
  subscribeDiscountRate: 0.1, // 10% Subscribe & Save
  coupons: {
    ORCHARD10: { rate: 0.1, label: '10% Welcome Discount' },
    WELCOME10: { rate: 0.1, label: '10% First Order Offer' },
    FESTIVE15: { rate: 0.15, label: '15% Festive Hamper Savings (orders ₹2,500+)', minOrder: 2500 },
  } as Record<string, { rate: number; label: string; minOrder?: number }>,
};

export function getMailtoHref(): string {
  return `mailto:${SITE_CONFIG.email}`;
}

export function getTelHref(): string {
  return `tel:${SITE_CONFIG.phone}`;
}

export function getMapsHref(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE_CONFIG.address)}`;
}

export function getWhatsAppHref(message = 'Hello Golden Orchard, I have a question about an order.'): string {
  const digits = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  const target = digits || SITE_CONFIG.whatsappNumber;
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}
