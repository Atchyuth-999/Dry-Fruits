import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PackageCheck, Truck, CheckCircle2, ClipboardCheck, Search } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';
import { OrderRecord } from '../../types/store';
import { SeoHead } from '../../components/SeoHead/SeoHead';

const STAGES: OrderRecord['status'][] = ['Placed', 'Packed', 'Shipped', 'Delivered'];

export const TrackOrderPage: React.FC = () => {
  const { orders } = useStore();
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('id') || 'GO-2026-1042';

  const [orderIdInput, setOrderIdInput] = useState(initialId);
  const [contactInput, setContactInput] = useState('');
  const [matchedOrder, setMatchedOrder] = useState<OrderRecord | null>(null);
  const [notFound, setNotFound] = useState(false);

  const performLookup = (id: string, contact: string) => {
    const cleanId = id.trim().toUpperCase();
    const cleanContact = contact.trim().toLowerCase();
    const found = orders.find((o) => {
      const idMatch = o.id.toUpperCase() === cleanId;
      if (!cleanContact) return idMatch;
      return (
        idMatch &&
        (o.email.toLowerCase() === cleanContact || o.phone.replace(/\D/g, '') === cleanContact.replace(/\D/g, ''))
      );
    });
    setMatchedOrder(found || null);
    setNotFound(!found);
  };

  useEffect(() => {
    if (initialId && orders.length > 0) {
      performLookup(initialId, '');
    }
  }, [orders]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performLookup(orderIdInput, contactInput);
  };

  const activeStageIdx = matchedOrder ? STAGES.indexOf(matchedOrder.status) : -1;

  return (
    <>
      <SeoHead
        title="Track Your Order | Golden Orchard"
        description="Check live dispatch and delivery milestones for your Golden Orchard dry fruit order."
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Track Order', url: '/track-order' },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-1">
            Order Lookup
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown mb-2">
            Track Your Orchard Dispatch
          </h1>
          <p className="text-sm text-brown/75">
            Enter your Order ID (try sample <strong className="text-brown">GO-2026-1042</strong>)
            and optional email or mobile number.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-sage/40 rounded-md p-6 mb-8 grid grid-cols-1 sm:grid-cols-12 gap-3"
        >
          <div className="sm:col-span-5">
            <label className="block text-xs font-semibold text-brown mb-1">Order ID *</label>
            <input
              type="text"
              required
              value={orderIdInput}
              onChange={(e) => setOrderIdInput(e.target.value)}
              placeholder="e.g. GO-2026-1042"
              className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm uppercase"
            />
          </div>
          <div className="sm:col-span-5">
            <label className="block text-xs font-semibold text-brown mb-1">
              Email or Mobile (optional)
            </label>
            <input
              type="text"
              value={contactInput}
              onChange={(e) => setContactInput(e.target.value)}
              placeholder="aarav.sample@example.com"
              className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2 flex items-end">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Track</span>
            </button>
          </div>
        </form>

        {notFound && (
          <div className="bg-white border border-sage/40 rounded-md p-8 text-center">
            <p className="font-serif text-xl font-bold text-brown mb-1">Order Not Found</p>
            <p className="text-sm text-brown/75">
              Please double-check your Order ID (for example <strong>GO-2026-1042</strong>) or
              verify the email/mobile number used at checkout.
            </p>
          </div>
        )}

        {matchedOrder && (
          <div className="bg-white border border-sage/40 rounded-md p-6 sm:p-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-sage/30">
              <div>
                <p className="text-xs text-brown/65">Order Reference</p>
                <h2 className="font-serif text-2xl font-bold text-brown">{matchedOrder.id}</h2>
              </div>
              <div className="sm:text-right">
                <p className="text-xs text-brown/65">Estimated Delivery</p>
                <p className="text-sm font-semibold text-olive">
                  {matchedOrder.estimatedDelivery}
                </p>
              </div>
            </div>

            {/* 4-Stage Timeline */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { stage: 'Placed', icon: ClipboardCheck, label: 'Order Placed' },
                { stage: 'Packed', icon: PackageCheck, label: 'Freshly Sealed' },
                { stage: 'Shipped', icon: Truck, label: 'In Transit' },
                { stage: 'Delivered', icon: CheckCircle2, label: 'Delivered' },
              ].map((s, idx) => {
                const completed = idx <= activeStageIdx;
                return (
                  <div
                    key={s.stage}
                    className={`p-4 rounded border text-center ${
                      completed
                        ? 'bg-cream border-olive text-brown'
                        : 'bg-white border-sage/40 text-brown/45'
                    }`}
                  >
                    <s.icon
                      className={`w-6 h-6 mx-auto mb-2 ${completed ? 'text-olive' : 'text-sage'}`}
                    />
                    <p className="text-xs font-semibold">{s.label}</p>
                  </div>
                );
              })}
            </div>

            {/* Order Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 text-sm">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-brown/60">
                  Shipping To
                </p>
                <p className="font-semibold text-brown">{matchedOrder.customerName}</p>
                <p className="text-brown/80">
                  {matchedOrder.addressSummary} — {matchedOrder.pincode}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-brown/60">
                  Items ({matchedOrder.items.length})
                </p>
                {matchedOrder.items.map((item) => (
                  <p key={item.key} className="text-brown/85">
                    {item.name} ({item.weight}) × {item.quantity}
                  </p>
                ))}
                <p className="font-bold text-brown pt-1 tabular-nums">
                  Total: {formatINR(matchedOrder.total)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
