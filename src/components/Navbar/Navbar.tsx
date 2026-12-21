import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ArrowRight,
} from 'lucide-react';
import { BrandLogo } from '../BrandLogo/BrandLogo';
import { PRIMARY_NAV_ITEMS } from '../../data/navigation';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';

export const Navbar: React.FC = () => {
  const { cartCount, wishlist, products, openCartDrawer, user } = useStore();
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const navigate = useNavigate();
  const location = useLocation();

  const liveResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.origin.toLowerCase().includes(q) ||
          p.dietaryTags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 5);
  }, [searchQuery, products]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchOpen(false);
    setMobileMenuOpen(false);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    /* CRITICAL: Never use position: sticky or position: fixed on the navbar. Must scroll naturally out of view. */
    <header className="relative bg-cream border-b border-sage/40 w-full z-30">
      {/* Slim Dismissible Announcement Bar */}
      {showAnnouncement && (
        <div className="bg-brown text-cream text-xs py-2 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="w-4 hidden sm:block" aria-hidden="true" />
            <p className="text-center font-medium tracking-wide">
              Free insulated shipping across India above ₹999 · Harvest-sealed within 48 hours ·{' '}
              <Link to="/track-order" className="underline text-almond hover:text-white ml-1">
                Track Order
              </Link>
            </p>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement"
              className="text-cream/80 hover:text-white p-0.5 cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Top Utility Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-4">
          {/* Mobile Hamburger Trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded border border-sage/50 bg-white text-brown hover:border-olive transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* Brand Wordmark */}
          <Link to="/" aria-label="Golden Orchard Home" className="shrink-0">
            <BrandLogo variant="dark" />
          </Link>

          {/* Desktop Quick Search Bar */}
          <div className="hidden md:block flex-1 max-w-md mx-6 relative">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Search almonds, W180 cashews, dates, seeds..."
                aria-label="Search dry fruits and hampers"
                className="w-full bg-white border border-sage/60 rounded-md pl-10 pr-4 py-2 text-sm text-brown placeholder:text-brown/50 focus:border-olive"
              />
              <Search
                className="w-4 h-4 text-olive absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
            </form>

            {/* Live Search Suggestions Dropdown */}
            {searchOpen && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-sage/60 rounded-md shadow-lg z-40 overflow-hidden">
                {liveResults.length > 0 ? (
                  <ul className="divide-y divide-sage/30">
                    {liveResults.map((p) => (
                      <li key={p.id}>
                        <Link
                          to={`/product/${p.slug}`}
                          onClick={() => {
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-cream transition-colors"
                        >
                          <img
                            src={p.images[0]}
                            alt={p.name}
                            className="w-10 h-10 object-cover rounded shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-brown truncate">{p.name}</p>
                            <p className="text-xs text-brown/65">
                              {p.categoryLabel} · {formatINR(p.weights[0].price)} ({p.weights[0].weight})
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <button
                        type="button"
                        onClick={handleSearchSubmit}
                        className="w-full text-left px-4 py-2.5 text-xs font-semibold text-olive bg-cream/60 hover:bg-cream flex items-center justify-between cursor-pointer"
                      >
                        <span>View all results for &ldquo;{searchQuery}&rdquo;</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  </ul>
                ) : (
                  <div className="p-4 text-sm text-brown/75">
                    No direct matches for &ldquo;{searchQuery}&rdquo;. Press Enter to see suggested harvests.
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="w-full py-1.5 text-[11px] text-brown/60 bg-cream border-t border-sage/30 hover:text-brown cursor-pointer"
                >
                  Close suggestions
                </button>
              </div>
            )}
          </div>

          {/* Right Utility Icons */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Toggle mobile search"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-sage/50 bg-white text-brown hover:border-olive transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              to="/account"
              aria-label={user.isSignedIn ? `Account (${user.name})` : 'Account'}
              className="inline-flex items-center gap-1.5 px-2.5 h-11 rounded hover:bg-white/80 text-brown transition-colors"
            >
              <User className="w-5 h-5 text-olive" />
              <span className="hidden xl:inline text-sm font-medium whitespace-nowrap">
                {user.isSignedIn ? user.name.split(' ')[0] : 'Account'}
              </span>
            </Link>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="relative inline-flex items-center justify-center w-11 h-11 rounded hover:bg-white/80 text-brown transition-colors"
            >
              <Heart className="w-5 h-5 text-olive" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-almond text-brown text-[11px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCartDrawer}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative inline-flex items-center gap-2 px-3 h-11 rounded bg-olive text-white hover:bg-olive-hover transition-colors cursor-pointer shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-sm font-semibold tabular-nums hidden sm:inline">
                Bag ({cartCount})
              </span>
              <span className="text-xs font-semibold tabular-nums sm:hidden">{cartCount}</span>
            </button>
          </div>
        </div>

        {/* Mobile Expandable Search Panel */}
        {searchOpen && (
          <div className="md:hidden pb-4">
            <form onSubmit={handleSearchSubmit} className="flex gap-2">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search almonds, cashews, dates..."
                aria-label="Search dry fruits"
                className="flex-1 bg-white border border-sage/60 rounded px-3 py-2.5 text-sm text-brown"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded bg-olive text-white text-sm font-semibold cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Desktop Category & Editorial Navigation Row */}
        <nav
          aria-label="Primary categories and pages"
          className="hidden lg:flex items-center justify-between border-t border-sage/35 py-2.5 gap-3 flex-wrap"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive =
              location.pathname === item.to ||
              (item.to !== '/' && location.pathname.startsWith(item.to));

            return (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() => item.dropdown && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={item.to}
                  className={`inline-flex items-center gap-1 py-1 text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    isActive
                      ? 'text-olive border-olive'
                      : 'text-brown border-transparent hover:text-olive hover:border-olive'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.dropdown && <ChevronDown className="w-3.5 h-3.5 opacity-70" />}
                </Link>

                {item.dropdown && openDropdown === item.label && (
                  <div className="absolute left-0 top-full pt-2 z-40 w-72">
                    <div className="bg-white border border-sage/50 rounded-md shadow-lg p-4">
                      <p className="text-xs font-semibold tracking-wider uppercase text-olive mb-2.5">
                        {item.dropdown.title}
                      </p>
                      <ul className="space-y-2">
                        {item.dropdown.links.map((sub) => (
                          <li key={sub.to}>
                            <Link
                              to={sub.to}
                              onClick={() => setOpenDropdown(null)}
                              className="block rounded px-2.5 py-1.5 hover:bg-cream transition-colors"
                            >
                              <span className="block text-sm font-medium text-brown">
                                {sub.label}
                              </span>
                              {sub.subtitle && (
                                <span className="block text-xs text-brown/65">{sub.subtitle}</span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Full-Height Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-brown/45"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-full max-w-sm bg-cream h-full overflow-y-auto shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-sage/40 bg-white">
              <BrandLogo variant="dark" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 inline-flex items-center justify-center rounded border border-sage/50 text-brown cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 flex-1 space-y-1">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isExpanded = mobileExpanded === item.label;
                return (
                  <div key={item.to} className="border-b border-sage/30 last:border-b-0 py-1">
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.to}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex-1 py-2.5 text-base font-medium text-brown hover:text-olive"
                      >
                        {item.label}
                      </Link>
                      {item.dropdown && (
                        <button
                          type="button"
                          onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                          aria-label={`Expand ${item.label} subcategories`}
                          className="w-11 h-11 inline-flex items-center justify-center text-olive cursor-pointer"
                        >
                          <ChevronRight
                            className={`w-4 h-4 transition-transform ${
                              isExpanded ? 'rotate-90' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    {item.dropdown && isExpanded && (
                      <ul className="pl-4 pb-3 space-y-1.5">
                        {item.dropdown.links.map((sub) => (
                          <li key={sub.to}>
                            <Link
                              to={sub.to}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block py-1.5 text-sm text-brown/80 hover:text-olive"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-5 bg-white border-t border-sage/40 grid grid-cols-2 gap-3">
              <Link
                to="/account"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded border border-sage text-sm font-medium text-brown"
              >
                <User className="w-4 h-4 text-olive" />
                <span>Account</span>
              </Link>
              <Link
                to="/track-order"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded bg-olive text-white text-sm font-semibold"
              >
                <span>Track Order</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
