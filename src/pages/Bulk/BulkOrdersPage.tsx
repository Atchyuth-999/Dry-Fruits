import React, { useState } from 'react';
import { Building2, Package, Award, Clock, CheckCircle2 } from 'lucide-react';
import { storeApi } from '../../services/storeApi';
import { useStore } from '../../context/StoreContext';
import { SeoHead } from '../../components/SeoHead/SeoHead';

export const BulkOrdersPage: React.FC = () => {
  const { showToast } = useStore();
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [quantityKg, setQuantityKg] = useState('25 – 50 kg');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [requirements, setRequirements] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = `GO-BULK-${Math.floor(1000 + Math.random() * 9000)}`;
    await storeApi.submitBulkEnquiry({
      id,
      companyName,
      contactName,
      email,
      phone,
      estimatedQuantityKg: quantityKg,
      deliveryDate,
      requirements,
      submittedAt: new Date().toISOString(),
    });
    setSubmittedRef(id);
    showToast('Bulk enquiry received! Our corporate desk will respond within 24 hours.');
  };

  return (
    <>
      <SeoHead
        title="Bulk & Corporate Gifting Orders | Golden Orchard"
        description="Wholesale pricing, custom corporate logo sleeves, and GST-compliant festive dry fruit gifting across India."
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Bulk Orders', url: '/bulk-orders' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-2">
            Corporate, Hospitality &amp; Weddings
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brown mb-4">
            Bulk &amp; Corporate Orchard Orders
          </h1>
          <p className="text-sm sm:text-base text-brown/80 leading-relaxed">
            Whether you are planning 50 executive festive chests, 500 wedding favour boxes, or
            recurring pantry supplies for hospitality and wellness teams, we deliver harvest-fresh
            batches with full GST invoicing and custom branding.
          </p>
        </div>

        {/* Value Props */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {[
            {
              icon: Package,
              title: 'Tiered Volume Pricing',
              desc: '10–50 kg (up to 12% off), 50–250 kg (up to 18% off), and custom estate allocations for 250+ kg contracts.',
            },
            {
              icon: Award,
              title: 'Custom Sleeves & Engraving',
              desc: 'In-house debossed olive boxes, monogrammed ribbon sleeves, and bespoke brass or ceramic jars with your company mark.',
            },
            {
              icon: Building2,
              title: 'Multi-Location Dispatch & GST',
              desc: 'Consolidated GST tax invoices plus doorstep delivery directly to employee or client residential addresses pan-India.',
            },
          ].map((item) => (
            <div key={item.title} className="bg-white border border-sage/40 rounded-md p-6">
              <item.icon className="w-6 h-6 text-olive mb-3" />
              <h3 className="font-serif text-xl font-bold text-brown mb-2">{item.title}</h3>
              <p className="text-sm text-brown/75 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Enquiry Form & Promise */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-brown text-cream rounded-md p-8 space-y-5">
            <div className="flex items-center gap-2 text-almond text-xs font-semibold uppercase tracking-wider">
              <Clock className="w-4 h-4" />
              <span>24-Hour Dedicated Response Promise</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              How Our Corporate Desk Works
            </h2>
            <ol className="space-y-4 text-sm text-cream/85 list-decimal list-inside">
              <li>Share your tentative quantity, gift box count, and target dispatch date.</li>
              <li>Receive a tailored quote with sample tasting box options within 24 business hours.</li>
              <li>Approve packaging mockups &amp; GST details; we pack fresh from cold storage.</li>
              <li>Track single-hub or multi-address doorstep deliveries with live updates.</li>
            </ol>
          </div>

          <div className="lg:col-span-7 bg-white border border-sage/40 rounded-md p-6 sm:p-8">
            {submittedRef ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-olive mx-auto" />
                <h3 className="font-serif text-2xl font-bold text-brown">
                  Bulk Enquiry Received ({submittedRef})
                </h3>
                <p className="text-sm text-brown/75 max-w-md mx-auto">
                  Thank you, {contactName}. Our wholesale &amp; corporate gifting specialist will send
                  your custom pricing proposal within 24 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="mt-4 px-5 py-2.5 rounded border border-olive text-olive text-sm font-semibold cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-serif text-2xl font-bold text-brown mb-1">
                  Request a Custom Quote
                </h2>
                <p className="text-xs text-brown/70 mb-4">
                  Minimum bulk order: 10 kg or 20 gift boxes.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-brown mb-1">
                      Company / Event Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Horizon Hospitality Pvt Ltd"
                      className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-brown mb-1">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full Name"
                      className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-brown mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-brown mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-brown mb-1">
                      Estimated Volume *
                    </label>
                    <select
                      value={quantityKg}
                      onChange={(e) => setQuantityKg(e.target.value)}
                      className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                    >
                      <option>10 – 25 kg (or 20–49 gift boxes)</option>
                      <option>25 – 50 kg (or 50–120 gift boxes)</option>
                      <option>50 – 250 kg (or 120–500 gift boxes)</option>
                      <option>250+ kg / Custom Enterprise Contract</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-brown mb-1">
                      Target Delivery Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brown mb-1">
                    Requirements &amp; Customisation Notes
                  </label>
                  <textarea
                    rows={4}
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Specify preferred nuts/hampers, custom logo sleeve needs, or multi-city dispatch..."
                    className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-5 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors cursor-pointer"
                >
                  Submit Bulk Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
