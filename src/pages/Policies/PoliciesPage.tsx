import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FileWarning } from 'lucide-react';
import { SeoHead } from '../../components/SeoHead/SeoHead';

type PolicyKey = 'shipping' | 'returns' | 'privacy' | 'terms' | 'food-safety';

const POLICY_DOCS: Record<
  PolicyKey,
  { title: string; updated: string; sections: { heading: string; body: string }[] }
> = {
  shipping: {
    title: 'Shipping & Delivery Policy',
    updated: 'Draft v1.0 — Pending Legal Review',
    sections: [
      {
        heading: '1. Dispatch & Cold-Chain Handling',
        body: 'Orders placed before 2:00 PM IST on business days are packed in nitrogen-flushed barrier pouches and dispatched within 24–48 hours from our temperature-controlled facility.',
      },
      {
        heading: '2. Free Shipping & Standard Rates',
        body: 'Orders of ₹999 or above qualify for complimentary standard shipping across India. Orders below ₹999 carry a flat ₹79 standard shipping fee; express air shipping is available at ₹149 in eligible metro pincodes.',
      },
      {
        heading: '3. Estimated Delivery Timelines',
        body: 'Metro cities typically receive deliveries in 2–3 business days; rest of India in 4–6 business days. Weather or festival carrier surges may add 1–2 days.',
      },
    ],
  },
  returns: {
    title: 'Returns & Refund Policy',
    updated: 'Draft v1.0 — Pending Legal Review',
    sections: [
      {
        heading: '1. Food Safety & Eligibility',
        body: 'Because dry fruits and dates are perishable food items, opened pouches cannot be returned for restocking. However, any item arriving damaged, unsealed, or short of our freshness standard is eligible for a free replacement or full refund.',
      },
      {
        heading: '2. 7-Day Claim Window',
        body: 'Please write to our customer care team within 7 days of delivery with your Order ID and a clear photograph of the outer box and pouch seal.',
      },
      {
        heading: '3. Refund Timelines',
        body: 'Approved refunds are processed back to the original payment source (or bank account for COD orders) within 5–7 business days.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    updated: 'Draft v1.0 — Pending Legal Review',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'We collect only the contact, shipping address, and order history details required to fulfil your purchases, verify pincode delivery, and manage requested subscriptions.',
      },
      {
        heading: '2. Data Security & Storage',
        body: 'Customer records are stored strictly for order fulfilment and support. We never sell or rent customer contact information to third-party marketing brokers.',
      },
      {
        heading: '3. Your Rights',
        body: 'You may request updates or deletion of your account data at any time through our Contact Us page.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Draft v1.0 — Pending Legal Review',
    sections: [
      {
        heading: '1. Storefront Terms',
        body: 'By placing an order with Golden Orchard, you agree to provide accurate delivery and contact details. Natural harvest variations in kernel size and shell colour are normal in unbleached whole foods.',
      },
      {
        heading: '2. Pricing & Taxes',
        body: 'All product prices are displayed in Indian Rupees (INR). Applicable GST and shipping fees are itemised transparently prior to order confirmation.',
      },
      {
        heading: '3. Allergen Advisory',
        body: 'All products are packed in a facility that handles tree nuts (almonds, cashews, pistachios, walnuts) and seeds.',
      },
    ],
  },
  'food-safety': {
    title: 'Food Safety & Certifications',
    updated: 'Draft v1.0 — Pending Legal Review',
    sections: [
      {
        heading: '1. Quality & Hygiene Standards',
        body: 'Golden Orchard follows FSSAI food safety guidelines, HACCP critical control points, and batch-level cold storage temperature monitoring.',
      },
      {
        heading: '2. Laboratory Testing',
        body: 'Every incoming lot undergoes moisture analysis and aflatoxin screening prior to release for consumer packing.',
      },
      {
        heading: '3. Clean-Label Commitment',
        body: 'We do not use sulphur dioxide bleaching on dried fruits, chlorine whitening on pistachio shells, or artificial gloss on dates.',
      },
    ],
  },
};

export const PoliciesPage: React.FC = () => {
  const { type = 'shipping' } = useParams<{ type?: string }>();
  const activeKey: PolicyKey = (type in POLICY_DOCS ? type : 'shipping') as PolicyKey;
  const doc = POLICY_DOCS[activeKey];

  const tabs: { key: PolicyKey; label: string }[] = [
    { key: 'shipping', label: 'Shipping & Delivery' },
    { key: 'returns', label: 'Returns & Refunds' },
    { key: 'privacy', label: 'Privacy Policy' },
    { key: 'terms', label: 'Terms & Conditions' },
    { key: 'food-safety', label: 'Food Safety' },
  ];

  return (
    <>
      <SeoHead
        title={`${doc.title} | Golden Orchard`}
        description={`Draft ${doc.title} for Golden Orchard dry fruit storefront.`}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: doc.title, url: `/policies/${activeKey}` },
        ]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Draft Notice Banner */}
        <div className="bg-almond/35 border border-almond rounded-md p-4 mb-8 flex items-start gap-3 text-sm text-brown">
          <FileWarning className="w-5 h-5 text-brown shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Draft Policy Document — Legal Review Required</p>
            <p className="text-xs text-brown/85 mt-0.5">
              This policy text is a structured draft template and must be reviewed, customised with
              verified entity registrations (FSSAI licence, GSTIN, legal address), and approved by a
              qualified legal professional prior to commercial publication.
            </p>
          </div>
        </div>

        {/* Policy Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => (
            <Link
              key={tab.key}
              to={`/policies/${tab.key}`}
              className={`px-4 py-2 rounded text-xs font-semibold border transition-colors ${
                activeKey === tab.key
                  ? 'bg-olive text-white border-olive'
                  : 'bg-white text-brown border-sage/50 hover:border-olive'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>

        {/* Policy Body */}
        <article className="bg-white border border-sage/40 rounded-md p-6 sm:p-10 space-y-6">
          <div className="border-b border-sage/30 pb-4">
            <p className="text-xs font-semibold text-olive mb-1">{doc.updated}</p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown">{doc.title}</h1>
          </div>

          <div className="space-y-6">
            {doc.sections.map((sec) => (
              <section key={sec.heading} className="space-y-1.5">
                <h2 className="font-serif text-xl font-bold text-brown">{sec.heading}</h2>
                <p className="text-sm text-brown/80 leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>
        </article>
      </div>
    </>
  );
};
