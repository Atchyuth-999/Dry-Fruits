export interface FaqItem {
  id: string;
  topic:
    | 'Freshness & Storage'
    | 'Shipping & Delivery'
    | 'Returns & Refunds'
    | 'Payments'
    | 'Bulk Orders'
    | 'Subscriptions'
    | 'Food Safety';
  question: string;
  answer: string;
}

export const FAQ_TOPICS: FaqItem['topic'][] = [
  'Freshness & Storage',
  'Shipping & Delivery',
  'Returns & Refunds',
  'Payments',
  'Bulk Orders',
  'Subscriptions',
  'Food Safety',
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    topic: 'Freshness & Storage',
    question: 'How does Golden Orchard keep nuts crisp without preservatives?',
    answer:
      'We store raw harvests in temperature-controlled chambers below 10°C, roast in small weekly batches, and flush every pouch with food-grade nitrogen before sealing inside UV-barrier pouches.',
  },
  {
    id: 'faq-2',
    topic: 'Freshness & Storage',
    question: 'Should I refrigerate walnuts, almonds, and dates after opening?',
    answer:
      'Yes. In warm or humid weather, transferring shelled walnuts, cashews, and soft dates into airtight glass jars in the refrigerator preserves crunch and prevents natural oils from turning bitter.',
  },
  {
    id: 'faq-3',
    topic: 'Shipping & Delivery',
    question: 'What is the free shipping threshold and typical delivery timeline?',
    answer:
      'Orders of ₹999 or more qualify for complimentary standard shipping across India. Metro cities typically receive orders within 2–3 business days; rest of India within 4–6 business days.',
  },
  {
    id: 'faq-4',
    topic: 'Shipping & Delivery',
    question: 'Can I check if delivery is available for my pincode before ordering?',
    answer:
      'Yes. Every product page and our checkout page includes a live pincode availability checker that shows estimated dispatch windows and Cash on Delivery (COD) eligibility.',
  },
  {
    id: 'faq-5',
    topic: 'Returns & Refunds',
    question: 'What if a pouch arrives damaged or does not meet freshness standards?',
    answer:
      'If any package arrives torn, unsealed, or short of our freshness promise, contact our support team within 7 days of delivery with your order ID and photo for a prompt replacement or full refund.',
  },
  {
    id: 'faq-6',
    topic: 'Payments',
    question: 'Which payment methods are supported?',
    answer:
      'Cash on Delivery (COD) is active right away for eligible pincodes. Online UPI, credit/debit cards, and net banking integrations require live merchant payment gateway credentials configured on the server.',
  },
  {
    id: 'faq-7',
    topic: 'Bulk Orders',
    question: 'Do you offer custom branding and GST invoicing for corporate or wedding gifting?',
    answer:
      'Yes. Bulk orders starting from 10 kg or 25 gift boxes receive tiered volume pricing, custom ribbon/sleeve branding, GST-compliant tax invoices, and dedicated multi-address dispatch.',
  },
  {
    id: 'faq-8',
    topic: 'Subscriptions',
    question: 'How does the 10% Subscribe & Save monthly plan work?',
    answer:
      'Select "Subscribe & Save 10%" on any eligible product to receive freshly packed dry fruits every month at 10% off. You can pause, skip, or cancel anytime from your Customer Account.',
  },
  {
    id: 'faq-9',
    topic: 'Food Safety',
    question: 'What quality and safety checks do your harvests undergo?',
    answer:
      'Every lot undergoes a 3-stage quality protocol: moisture percentage calibration, lab aflatoxin ELISA screening, and optical + manual foreign-matter sorting in an FSSAI-compliant facility.',
  },
];
