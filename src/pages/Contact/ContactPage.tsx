import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, CheckCircle2 } from 'lucide-react';
import {
  SITE_CONFIG,
  getMailtoHref,
  getMapsHref,
  getTelHref,
  getWhatsAppHref,
} from '../../config/siteConfig';
import { useStore } from '../../context/StoreContext';
import { SeoHead } from '../../components/SeoHead/SeoHead';

export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Order & Freshness Support');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
    showToast('Your message has been logged. Our orchard care team will reply shortly.');
  };

  return (
    <>
      <SeoHead
        title="Contact Golden Orchard — Customer Care & Store Details"
        description="Reach Golden Orchard via phone, email, WhatsApp, or visit our flagship tasting boutique. Open Monday to Sunday."
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Contact Us', url: '/contact' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-1">
            We Are Here to Help
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brown mb-3">
            Contact Golden Orchard
          </h1>
          <p className="text-sm sm:text-base text-brown/80">
            Questions about harvest dates, custom hampers, bulk dispatches, or an active order?
            Reach our orchard care desk directly using any channel below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Clickable Contact Details & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-sage/40 rounded-md p-6 space-y-5">
              <h2 className="font-serif text-2xl font-bold text-brown">Direct Channels</h2>

              <div className="space-y-4 text-sm">
                <a
                  href={getTelHref()}
                  className="flex items-start gap-3 text-brown hover:text-olive transition-colors"
                >
                  <Phone className="w-5 h-5 text-olive shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold">Telephone Support</span>
                    <span className="text-brown/75 underline">{SITE_CONFIG.phone}</span>
                  </div>
                </a>

                <a
                  href={getMailtoHref()}
                  className="flex items-start gap-3 text-brown hover:text-olive transition-colors"
                >
                  <Mail className="w-5 h-5 text-olive shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold">Email Desk</span>
                    <span className="text-brown/75 underline">{SITE_CONFIG.email}</span>
                  </div>
                </a>

                <a
                  href={getMapsHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-brown hover:text-olive transition-colors"
                >
                  <MapPin className="w-5 h-5 text-olive shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold">Roastery &amp; Tasting Room</span>
                    <span className="text-brown/75 underline">{SITE_CONFIG.address}</span>
                    <span className="block text-xs text-olive mt-0.5">Open in Google Maps</span>
                  </div>
                </a>

                <div className="flex items-start gap-3 text-brown">
                  <Clock className="w-5 h-5 text-olive shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-semibold">Support &amp; Store Timings</span>
                    <span className="block text-xs text-brown/75">
                      Support: {SITE_CONFIG.supportHours}
                    </span>
                    <span className="block text-xs text-brown/75">
                      Boutique: {SITE_CONFIG.storeTimings}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-sage/30 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-olive text-white text-xs sm:text-sm font-semibold hover:bg-olive-hover transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={SITE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded border border-sage text-brown text-xs sm:text-sm font-semibold hover:border-olive transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="bg-white border border-sage/40 rounded-md overflow-hidden">
              <iframe
                title="Golden Orchard Location Map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(SITE_CONFIG.address)}&output=embed`}
                className="w-full h-60 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-white border border-sage/40 rounded-md p-6 sm:p-8">
            {sent ? (
              <div className="py-12 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-olive mx-auto" />
                <h2 className="font-serif text-2xl font-bold text-brown">
                  Thank You for Writing In
                </h2>
                <p className="text-sm text-brown/75 max-w-md mx-auto">
                  We have received your note and our support team will reply within 1 business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-3 px-5 py-2 rounded border border-olive text-olive text-sm font-semibold cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-serif text-2xl font-bold text-brown mb-1">Send Us a Note</h2>
                <p className="text-xs text-brown/70 mb-4">
                  Prefer direct email? Write to{' '}
                  <a href={getMailtoHref()} className="text-olive underline">
                    {SITE_CONFIG.email}
                  </a>
                  .
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-brown mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-brown mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brown mb-1">Topic</label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                  >
                    <option>Order &amp; Freshness Support</option>
                    <option>Gift Hampers &amp; Personalisation</option>
                    <option>Bulk &amp; Corporate Enquiry</option>
                    <option>Sourcing &amp; Quality Lab Certificates</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-brown mb-1">Message *</label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your order number or question..."
                    className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-5 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
