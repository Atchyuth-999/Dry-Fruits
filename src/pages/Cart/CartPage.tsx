import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Trash2, ShoppingBag, Truck, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';
import { SITE_CONFIG } from '../../config/siteConfig';
import { SafeImage } from '../../components/SafeImage/SafeImage';
import { SeoHead } from '../../components/SeoHead/SeoHead';

export const CartPage: React.FC = () => {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart } = useStore();

  const remainingForFree = Math.max(0, SITE_CONFIG.freeShippingThreshold - cartSubtotal);
  const progressPct = Math.min(100, (cartSubtotal / SITE_CONFIG.freeShippingThreshold) * 100);
  const shippingFee =
    cart.length === 0 || cartSubtotal >= SITE_CONFIG.freeShippingThreshold
      ? 0
      : SITE_CONFIG.standardShippingFee;
  const estimatedTax = Math.round(cartSubtotal * SITE_CONFIG.gstRate);
  const grandTotal = cartSubtotal + shippingFee + estimatedTax;

  return (
    <>
      <SeoHead
        title="Shopping Bag | Golden Orchard"
        description="Review your selected Golden Orchard dry fruits, nuts, and hampers before proceeding to checkout."
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Shopping Bag', url: '/cart' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown mb-8">
          Your Shopping Bag
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white border border-sage/40 rounded-md p-12 text-center max-w-xl mx-auto">
            <div className="w-14 h-14 rounded-full bg-cream flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-6 h-6 text-olive" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-brown mb-2">
              Your Orchard Bag Is Empty
            </h2>
            <p className="text-sm text-brown/75 mb-6">
              Explore our single-origin almonds, coastal cashews, Medjool dates, and curated gift
              hampers.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-4">
              {/* Free Shipping Banner */}
              <div className="bg-white border border-sage/40 rounded-md p-4">
                <div className="flex items-center gap-2 text-sm text-brown mb-2">
                  <Truck className="w-4 h-4 text-olive shrink-0" />
                  {remainingForFree === 0 ? (
                    <span className="font-semibold">
                      Complimentary insulated shipping unlocked across India!
                    </span>
                  ) : (
                    <span>
                      Add <strong className="tabular-nums">{formatINR(remainingForFree)}</strong>{' '}
                      more for free shipping above ₹999
                    </span>
                  )}
                </div>
                <div className="w-full h-2 bg-cream rounded-full overflow-hidden">
                  <div
                    className="h-full bg-olive transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              <div className="bg-white border border-sage/40 rounded-md divide-y divide-sage/30">
                {cart.map((item) => (
                  <div key={item.key} className="p-4 sm:p-6 flex flex-col sm:flex-row gap-4 sm:items-center">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-20 object-cover rounded border border-sage/30 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <Link
                        to={item.slug.startsWith('hamper') ? '/gift-hampers' : `/product/${item.slug}`}
                        className="font-serif text-lg font-bold text-brown hover:text-olive"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-brown/70 mt-0.5">
                        Pack: {item.weight}
                        {item.isSubscription ? ' · Monthly Subscribe & Save (10% off)' : ''}
                      </p>
                      {item.customContents && (
                        <p className="text-xs text-brown/65 mt-1">
                          Contents: {item.customContents.join(', ')}
                        </p>
                      )}
                      {item.giftMessage && (
                        <p className="text-xs text-olive mt-1">Card Note: &ldquo;{item.giftMessage}&rdquo;</p>
                      )}
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      <div className="inline-flex items-center border border-sage/50 rounded">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-9 h-9 inline-flex items-center justify-center text-brown hover:bg-cream cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-9 text-center text-sm font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-9 h-9 inline-flex items-center justify-center text-brown hover:bg-cream cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right min-w-[85px]">
                        <p className="text-base font-bold text-brown tabular-nums">
                          {formatINR(item.unitPrice * item.quantity)}
                        </p>
                        <p className="text-[11px] text-brown/60 tabular-nums">
                          {formatINR(item.unitPrice)} each
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="p-2 text-brown/55 hover:text-brown cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-olive hover:underline"
                >
                  <span>&larr; Continue Shopping</span>
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4 bg-white border border-sage/40 rounded-md p-6 space-y-4">
              <h2 className="font-serif text-2xl font-bold text-brown">Order Summary</h2>
              <div className="space-y-2.5 text-sm border-b border-sage/30 pb-4 tabular-nums">
                <div className="flex justify-between">
                  <span className="text-brown/75">Subtotal</span>
                  <span className="font-semibold text-brown">{formatINR(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brown/75">Estimated GST (5%)</span>
                  <span className="font-semibold text-brown">{formatINR(estimatedTax)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brown/75">Standard Shipping</span>
                  <span className="font-semibold text-brown">
                    {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-baseline">
                <span className="text-base font-semibold text-brown">Estimated Total</span>
                <span className="text-2xl font-bold text-brown tabular-nums">
                  {formatINR(grandTotal)}
                </span>
              </div>

              <p className="text-xs text-brown/65">
                Apply welcome code <strong>ORCHARD10</strong> or festive codes on the next step.
              </p>

              <Link
                to="/checkout"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </aside>
          </div>
        )}
      </div>
    </>
  );
};
