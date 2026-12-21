import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import { CATEGORIES } from '../../data/categories';
import {
  SITE_CONFIG,
  getMailtoHref,
  getMapsHref,
  getTelHref,
  getWhatsAppHref,
} from '../../config/siteConfig';
import { storeApi } from '../../services/storeApi';
import { useStore } from '../../context/StoreContext';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useStore();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    await storeApi.subscribeNewsletter(email.trim());
    setSubscribed(true);
    setEmail('');
    showToast('Welcome to Golden Orchard! Use code ORCHARD10 for 10% off.');
  };

  return (
    <footer className="bg-brown text-cream border-t border-almond/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="Golden Orchard Home" className="inline-block">
              <BrandLogo variant="light" showTagline />
            </Link>
            <p className="text-sm text-cream/80 leading-relaxed max-w-sm">
              Single-origin nuts, sun-ripened dates, and unsulphured dried fruits sourced directly
              from heritage orchards and packed fresh in small weekly batches.
            </p>

            {/* Clickable Contact Info */}
            <div className="space-y-2.5 text-sm">
              <a
                href={getTelHref()}
                className="flex items-center gap-2.5 text-cream/90 hover:text-almond transition-colors"
              >
                <Phone className="w-4 h-4 text-almond shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.phone}</span>
              </a>
              <a
                href={getMailtoHref()}
                className="flex items-center gap-2.5 text-cream/90 hover:text-almond transition-colors"
              >
                <Mail className="w-4 h-4 text-almond shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>
              <a
                href={getMapsHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-cream/90 hover:text-almond transition-colors"
              >
                <MapPin className="w-4 h-4 text-almond shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.address}</span>
              </a>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-1 px-3.5 py-2 rounded border border-almond/50 text-xs font-semibold text-almond hover:bg-almond hover:text-brown transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Shop Categories */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg font-semibold text-almond mb-4">Shop Orchard</h4>
            <ul className="space-y-2 text-sm text-cream/80">
              <li>
                <Link to="/shop" className="hover:text-almond transition-colors">
                  Shop All Products
                </Link>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link to={`/category/${cat.slug}`} className="hover:text-almond transition-colors">
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/gift-hampers" className="hover:text-almond transition-colors">
                  Gift Hampers
                </Link>
              </li>
            </ul>
          </div>

          {/* About & Sourcing */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg font-semibold text-almond mb-4">Our World</h4>
            <ul className="space-y-2 text-sm text-cream/80">
              <li>
                <Link to="/about" className="hover:text-almond transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/our-sourcing" className="hover:text-almond transition-colors">
                  Our Sourcing
                </Link>
              </li>
              <li>
                <Link to="/bulk-orders" className="hover:text-almond transition-colors">
                  Bulk &amp; Corporate Orders
                </Link>
              </li>
              <li>
                <Link to="/recipes" className="hover:text-almond transition-colors">
                  Recipes &amp; Blog
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-almond transition-colors">
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-almond transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care & Policies */}
          <div className="lg:col-span-4 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-serif text-lg font-semibold text-almond mb-4">Customer Care</h4>
                <ul className="space-y-2 text-sm text-cream/80">
                  <li>
                    <Link to="/track-order" className="hover:text-almond transition-colors">
                      Track Order
                    </Link>
                  </li>
                  <li>
                    <Link to="/account" className="hover:text-almond transition-colors">
                      My Account
                    </Link>
                  </li>
                  <li>
                    <Link to="/wishlist" className="hover:text-almond transition-colors">
                      Wishlist
                    </Link>
                  </li>
                  <li>
                    <Link to="/cart" className="hover:text-almond transition-colors">
                      Shopping Bag
                    </Link>
                  </li>
                  <li>
                    <Link to="/faq" className="hover:text-almond transition-colors">
                      FAQ
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-serif text-lg font-semibold text-almond mb-4">Policies</h4>
                <ul className="space-y-2 text-sm text-cream/80">
                  <li>
                    <Link to="/policies/shipping" className="hover:text-almond transition-colors">
                      Shipping Policy
                    </Link>
                  </li>
                  <li>
                    <Link to="/policies/returns" className="hover:text-almond transition-colors">
                      Returns &amp; Refunds
                    </Link>
                  </li>
                  <li>
                    <Link to="/policies/privacy" className="hover:text-almond transition-colors">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link to="/policies/terms" className="hover:text-almond transition-colors">
                      Terms &amp; Conditions
                    </Link>
                  </li>
                  <li>
                    <Link to="/policies/food-safety" className="hover:text-almond transition-colors">
                      Food Safety
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Footer Newsletter */}
            <div className="pt-2 border-t border-cream/15">
              <p className="text-sm font-medium text-cream mb-1">
                Harvest Notes &amp; 10% Welcome Offer
              </p>
              <p className="text-xs text-cream/70 mb-3">
                Receive seasonal orchard harvest arrivals and pantry recipes.
              </p>
              {subscribed ? (
                <p className="text-xs text-almond font-medium py-2">
                  Thank you for joining! Apply code <span className="font-bold">ORCHARD10</span> at
                  checkout.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Newsletter email address"
                    className="flex-1 min-w-0 bg-cream text-brown px-3 py-2 rounded text-sm placeholder:text-brown/55"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="px-4 py-2 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <span>Join</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Social Links */}
        <div className="mt-12 pt-6 border-t border-cream/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/70">
          <p>
            © {new Date().getFullYear()} Golden Orchard. Harvested Richness, Delivered Fresh. All
            rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href={SITE_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-almond transition-colors"
            >
              Instagram
            </a>
            <a
              href={SITE_CONFIG.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-almond transition-colors"
            >
              Facebook
            </a>
            <a
              href={SITE_CONFIG.social.pinterest}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-almond transition-colors"
            >
              Pinterest
            </a>
            <a
              href={SITE_CONFIG.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-almond transition-colors"
            >
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
