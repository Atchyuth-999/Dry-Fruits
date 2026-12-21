import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  CheckCircle2,
  Tag,
  AlertCircle,
  Truck,
  ArrowRight,
  ShoppingBag,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { checkIndianPincode, formatINR } from '../../utils/format';
import { SITE_CONFIG } from '../../config/siteConfig';
import { OrderRecord } from '../../types/store';
import { SeoHead } from '../../components/SeoHead/SeoHead';

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotal, user, addresses, placeOrder, showToast } = useStore();
  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];

  const [fullName, setFullName] = useState(user.name || defaultAddr?.fullName || '');
  const [email, setEmail] = useState(user.email || '');
  const [phone, setPhone] = useState(user.phone || defaultAddr?.phone || '');
  const [addressLine, setAddressLine] = useState(defaultAddr?.line1 || '');
  const [city, setCity] = useState(defaultAddr?.city || '');
  const [stateName, setStateName] = useState(defaultAddr?.state || '');
  const [pincode, setPincode] = useState(defaultAddr?.pincode || '');
  const [pincodeMessage, setPincodeMessage] = useState<string | null>(null);

  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'upi' | 'card' | 'netbanking'>('cod');

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const couponDef = appliedCoupon ? SITE_CONFIG.coupons[appliedCoupon] : null;
  const discount = couponDef ? Math.round(cartSubtotal * couponDef.rate) : 0;
  const discountedSubtotal = Math.max(0, cartSubtotal - discount);

  const shippingFee =
    deliveryMethod === 'express'
      ? SITE_CONFIG.expressShippingFee
      : discountedSubtotal >= SITE_CONFIG.freeShippingThreshold
      ? 0
      : SITE_CONFIG.standardShippingFee;

  const tax = Math.round(discountedSubtotal * SITE_CONFIG.gstRate);
  const total = discountedSubtotal + shippingFee + tax;

  const handlePincodeBlur = () => {
    if (!pincode.trim()) return;
    const res = checkIndianPincode(pincode);
    setPincodeMessage(res.etaText);
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    const found = SITE_CONFIG.coupons[code];
    if (!found) {
      setCouponError('Invalid coupon code. Try ORCHARD10 or WELCOME10.');
      return;
    }
    if (found.minOrder && cartSubtotal < found.minOrder) {
      setCouponError(`Minimum subtotal of ${formatINR(found.minOrder)} required for ${code}.`);
      return;
    }
    setCouponError(null);
    setAppliedCoupon(code);
    showToast(`Coupon ${code} applied (${found.label})`);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    // Never simulate a successful real online payment when gateway credentials are unconfigured
    if (paymentMethod !== 'cod') {
      showToast(
        'Online payment gateway credentials are not yet configured. Please choose Cash on Delivery (COD) to complete your order.',
        'error'
      );
      return;
    }

    const pinResult = checkIndianPincode(pincode);
    if (!pinResult.valid) {
      setPincodeMessage(pinResult.etaText);
      showToast('Please enter a valid 6-digit Indian pincode.', 'error');
      return;
    }

    const orderId = `GO-2026-${Math.floor(1100 + Math.random() * 8800)}`;
    const etaDays = deliveryMethod === 'express' ? 2 : 4;
    const etaDate = new Date(Date.now() + etaDays * 86400000).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

    const newOrder: OrderRecord = {
      id: orderId,
      createdAt: new Date().toISOString(),
      customerName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      addressSummary: `${addressLine.trim()}, ${city.trim()}, ${stateName.trim()}`,
      pincode: pincode.trim(),
      deliveryMethod,
      paymentMethod: 'cod',
      items: cart,
      subtotal: cartSubtotal,
      discount,
      shipping: shippingFee,
      tax,
      total,
      status: 'Placed',
      estimatedDelivery: etaDate,
    };

    const saved = await placeOrder(newOrder);
    setConfirmedOrder(saved);
  };

  if (confirmedOrder) {
    return (
      <>
        <SeoHead
          title={`Order Confirmed (${confirmedOrder.id}) | Golden Orchard`}
          description="Your Golden Orchard Cash on Delivery order has been placed."
        />
        <div className="max-w-3xl mx-auto px-4 py-14 sm:py-20">
          <div className="bg-white border border-sage/50 rounded-md p-8 sm:p-10 space-y-6">
            <div className="text-center space-y-2">
              <CheckCircle2 className="w-12 h-12 text-olive mx-auto" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
                Cash on Delivery Confirmed
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown">
                Order #{confirmedOrder.id} Confirmed
              </h1>
              <p className="text-sm text-brown/75">
                Preparing shipment for {confirmedOrder.customerName}. Estimated delivery:{' '}
                <strong>{confirmedOrder.estimatedDelivery}</strong>.
              </p>
            </div>

            <div className="bg-cream/65 border border-sage/40 rounded p-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-brown/75">Delivery Address</span>
                <span className="font-medium text-brown text-right">
                  {confirmedOrder.addressSummary} — {confirmedOrder.pincode}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-brown/75">Payment Method</span>
                <span className="font-medium text-brown">Cash on Delivery (Pay on Arrival)</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-sage/35 text-base font-bold">
                <span>Amount Payable on Delivery</span>
                <span className="tabular-nums">{formatINR(confirmedOrder.total)}</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to={`/track-order?id=${encodeURIComponent(confirmedOrder.id)}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover"
              >
                <span>Track Order Status</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/shop"
                className="px-6 py-3 rounded border border-sage text-brown text-sm font-semibold hover:border-olive"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-10 h-10 text-olive mx-auto mb-3" />
        <h1 className="font-serif text-3xl font-bold text-brown mb-2">Your Bag Is Empty</h1>
        <p className="text-sm text-brown/75 mb-6">
          Add fresh harvests or gift hampers to your bag before checking out.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded bg-olive text-white text-sm font-semibold"
        >
          <span>Shop Orchard Collection</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title="Secure Checkout | Golden Orchard"
        description="Complete your Golden Orchard dry fruit order with pincode verification and delivery options."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 pb-28 lg:pb-14">
        <div className="flex items-center justify-between border-b border-sage/35 pb-5 mb-8">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown">Checkout</h1>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-olive">
            <ShieldCheck className="w-4 h-4" />
            <span>Verified Orchard Dispatch</span>
          </span>
        </div>

        <form id="checkout-form" onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Forms */}
          <div className="lg:col-span-7 space-y-6">
            {/* 1. Customer & Shipping Address */}
            <div className="bg-white border border-sage/40 rounded-md p-6 space-y-4">
              <h2 className="font-serif text-2xl font-bold text-brown">
                1. Customer &amp; Delivery Address
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-brown mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Recipient full name"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-brown mb-1">
                    Mobile Number *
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
                <div>
                  <label className="block text-xs font-semibold text-brown mb-1">
                    6-Digit Pincode *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    inputMode="numeric"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/[^\d]/g, ''))}
                    onBlur={handlePincodeBlur}
                    placeholder="e.g. 560038"
                    className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                  />
                  {pincodeMessage && (
                    <p className="text-[11px] text-olive mt-1">{pincodeMessage}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brown mb-1">
                  Street Address / Apartment *
                </label>
                <input
                  type="text"
                  required
                  value={addressLine}
                  onChange={(e) => setAddressLine(e.target.value)}
                  placeholder="House/Flat No., Building, Street"
                  className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-brown mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Bengaluru"
                    className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-brown mb-1">State *</label>
                  <input
                    type="text"
                    required
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    placeholder="e.g. Karnataka"
                    className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* 2. Delivery Speed */}
            <div className="bg-white border border-sage/40 rounded-md p-6 space-y-4">
              <h2 className="font-serif text-2xl font-bold text-brown">2. Delivery Options</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('standard')}
                  className={`p-4 rounded border text-left cursor-pointer ${
                    deliveryMethod === 'standard'
                      ? 'bg-cream border-olive'
                      : 'bg-white border-sage/50'
                  }`}
                >
                  <div className="flex items-center justify-between font-semibold text-sm text-brown">
                    <span>Standard Insulated</span>
                    <span className="tabular-nums">
                      {discountedSubtotal >= SITE_CONFIG.freeShippingThreshold
                        ? 'Free'
                        : formatINR(SITE_CONFIG.standardShippingFee)}
                    </span>
                  </div>
                  <p className="text-xs text-brown/70 mt-1">3–5 business days across India</p>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod('express')}
                  className={`p-4 rounded border text-left cursor-pointer ${
                    deliveryMethod === 'express'
                      ? 'bg-cream border-olive'
                      : 'bg-white border-sage/50'
                  }`}
                >
                  <div className="flex items-center justify-between font-semibold text-sm text-brown">
                    <span>Priority Air Express</span>
                    <span className="tabular-nums">{formatINR(SITE_CONFIG.expressShippingFee)}</span>
                  </div>
                  <p className="text-xs text-brown/70 mt-1">1–2 business days in metro cities</p>
                </button>
              </div>
            </div>

            {/* 3. Payment Method Selection */}
            <div className="bg-white border border-sage/40 rounded-md p-6 space-y-4">
              <h2 className="font-serif text-2xl font-bold text-brown">3. Payment Method</h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'cod', label: 'Cash on Delivery' },
                  { id: 'upi', label: 'UPI' },
                  { id: 'card', label: 'Cards' },
                  { id: 'netbanking', label: 'Net Banking' },
                ].map((pm) => (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id as typeof paymentMethod)}
                    className={`py-2.5 px-3 rounded border text-xs font-semibold cursor-pointer transition-colors ${
                      paymentMethod === pm.id
                        ? 'bg-olive text-white border-olive'
                        : 'bg-white text-brown border-sage/50 hover:border-olive'
                    }`}
                  >
                    {pm.label}
                  </button>
                ))}
              </div>

              {paymentMethod === 'cod' ? (
                <div className="p-3.5 bg-cream/70 border border-sage/40 rounded text-xs text-brown flex items-start gap-2">
                  <Truck className="w-4 h-4 text-olive shrink-0 mt-0.5" />
                  <span>
                    Pay <strong className="tabular-nums">{formatINR(total)}</strong> via cash or
                    UPI QR directly to the courier upon doorstep delivery.
                  </span>
                </div>
              ) : (
                <div className="p-4 bg-cream border border-almond rounded text-xs text-brown flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-brown shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">
                      Live Payment Gateway Credentials Required for {paymentMethod.toUpperCase()}
                    </p>
                    <p className="text-brown/80 mt-0.5">
                      Online payment processing is disabled until live merchant keys and server
                      webhook verification are configured. Please select{' '}
                      <strong>Cash on Delivery</strong> above to place your order now.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Order Summary & Coupon */}
          <aside className="lg:col-span-5 bg-white border border-sage/40 rounded-md p-6 space-y-5">
            <h2 className="font-serif text-2xl font-bold text-brown">Order Summary</h2>

            <ul className="divide-y divide-sage/30 max-h-64 overflow-y-auto pr-1">
              {cart.map((item) => (
                <li key={item.key} className="py-3 flex justify-between gap-3 text-sm">
                  <div>
                    <p className="font-medium text-brown">{item.name}</p>
                    <p className="text-xs text-brown/65">
                      {item.weight} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-semibold text-brown tabular-nums shrink-0">
                    {formatINR(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            {/* Coupon Box */}
            <div className="pt-2 border-t border-sage/30">
              <label className="block text-xs font-semibold text-brown mb-1.5">
                Apply Coupon (try ORCHARD10)
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Enter code"
                    className="w-full bg-cream/50 border border-sage/60 rounded pl-8 pr-3 py-2 text-xs uppercase"
                  />
                  <Tag className="w-3.5 h-3.5 text-olive absolute left-2.5 top-1/2 -translate-y-1/2" />
                </div>
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 rounded border border-olive text-olive text-xs font-semibold hover:bg-olive hover:text-white cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {couponError && <p className="text-xs text-brown mt-1">{couponError}</p>}
              {appliedCoupon && (
                <p className="text-xs text-olive font-semibold mt-1">
                  Applied {appliedCoupon}: -{formatINR(discount)}
                </p>
              )}
            </div>

            {/* Totals */}
            <div className="space-y-2 text-sm border-t border-sage/30 pt-4 tabular-nums">
              <div className="flex justify-between">
                <span className="text-brown/75">Subtotal</span>
                <span>{formatINR(cartSubtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-olive font-medium">
                  <span>Coupon Savings ({appliedCoupon})</span>
                  <span>-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-brown/75">GST (5%)</span>
                <span>{formatINR(tax)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brown/75">Delivery</span>
                <span>{shippingFee === 0 ? 'Free' : formatINR(shippingFee)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-brown pt-2 border-t border-sage/35">
                <span>Total</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={paymentMethod !== 'cod'}
              className="w-full py-3.5 px-5 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover disabled:opacity-45 transition-colors cursor-pointer"
            >
              {paymentMethod === 'cod'
                ? `Place Cash on Delivery Order (${formatINR(total)})`
                : 'Select Cash on Delivery to Complete Order'}
            </button>
          </aside>
        </form>

        {/* Mobile Sticky Order Summary CTA (Checkout Flow Only) */}
        <div className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-sage/50 px-4 py-3 z-40 flex items-center justify-between gap-4 shadow-lg">
          <div>
            <p className="text-[11px] text-brown/70">Order Total</p>
            <p className="text-lg font-bold text-brown tabular-nums">{formatINR(total)}</p>
          </div>
          <button
            type="submit"
            form="checkout-form"
            disabled={paymentMethod !== 'cod'}
            className="px-5 py-2.5 rounded bg-olive text-white text-sm font-semibold disabled:opacity-45 cursor-pointer"
          >
            {paymentMethod === 'cod' ? 'Place Order' : 'Use COD'}
          </button>
        </div>
      </div>
    </>
  );
};
