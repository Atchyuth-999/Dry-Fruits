import React from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';
import { SITE_CONFIG } from '../../config/siteConfig';
import { SafeImage } from '../SafeImage/SafeImage';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    isCartDrawerOpen,
    closeCartDrawer,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  if (!isCartDrawerOpen) return null;

  const remainingForFreeShipping = Math.max(0, SITE_CONFIG.freeShippingThreshold - cartSubtotal);
  const progressPct = Math.min(100, (cartSubtotal / SITE_CONFIG.freeShippingThreshold) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="fixed inset-0 bg-brown/45" onClick={closeCartDrawer} />

      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-sage/40 bg-cream flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-olive" aria-hidden="true" />
            <h3 className="font-serif text-xl font-bold text-brown">Your Orchard Bag</h3>
          </div>
          <button
            type="button"
            onClick={closeCartDrawer}
            aria-label="Close shopping bag"
            className="w-10 h-10 inline-flex items-center justify-center rounded border border-sage/50 bg-white text-brown hover:border-olive cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="px-6 py-3 bg-cream/60 border-b border-sage/30">
          <div className="flex items-center gap-2 text-xs text-brown mb-1.5">
            <Truck className="w-4 h-4 text-olive shrink-0" aria-hidden="true" />
            {remainingForFreeShipping === 0 ? (
              <span className="font-medium">
                You have unlocked complimentary insulated delivery across India.
              </span>
            ) : (
              <span>
                Add <strong className="tabular-nums">{formatINR(remainingForFreeShipping)}</strong>{' '}
                more for free shipping above ₹999
              </span>
            )}
          </div>
          <div className="w-full h-1.5 bg-sage/35 rounded-full overflow-hidden">
            <div
              className="h-full bg-olive transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-cream flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-olive" />
              </div>
              <p className="font-serif text-xl font-semibold text-brown mb-1">Your bag is empty</p>
              <p className="text-sm text-brown/70 max-w-xs mb-6">
                Explore single-origin Kashmiri almonds, Konkan cashews, Medjool dates, and gift
                hampers.
              </p>
              <Link
                to="/shop"
                onClick={closeCartDrawer}
                className="px-5 py-2.5 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors"
              >
                Browse Orchard Harvest
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.key}
                className="flex gap-3.5 pb-4 border-b border-sage/30 last:border-b-0"
              >
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded border border-sage/30 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={item.slug.startsWith('hamper') ? '/gift-hampers' : `/product/${item.slug}`}
                      onClick={closeCartDrawer}
                      className="text-sm font-semibold text-brown hover:text-olive line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="text-brown/50 hover:text-brown p-1 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-brown/65 mt-0.5">
                    {item.weight}
                    {item.isSubscription ? ' · Monthly Subscribe & Save (10% off)' : ''}
                  </p>
                  {item.customContents && item.customContents.length > 0 && (
                    <p className="text-[11px] text-brown/65 mt-1 line-clamp-2">
                      Includes: {item.customContents.join(', ')}
                    </p>
                  )}

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-sage/50 rounded">
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 inline-flex items-center justify-center text-brown hover:bg-cream cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 inline-flex items-center justify-center text-brown hover:bg-cream cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-brown tabular-nums">
                      {formatINR(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-sage/40 bg-cream space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-brown/75">Subtotal</span>
              <span className="text-lg font-bold text-brown tabular-nums">
                {formatINR(cartSubtotal)}
              </span>
            </div>
            <p className="text-xs text-brown/65">
              Taxes (5% GST) and delivery preferences calculated at checkout.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <Link
                to="/cart"
                onClick={closeCartDrawer}
                className="text-center py-2.5 px-4 rounded border border-olive text-olive text-sm font-semibold hover:bg-white transition-colors"
              >
                View Bag
              </Link>
              <Link
                to="/checkout"
                onClick={closeCartDrawer}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors"
              >
                <span>Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
