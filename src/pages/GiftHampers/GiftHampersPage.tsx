import React, { useState } from 'react';
import { Gift, Check, ShoppingBag, Plus, Minus } from 'lucide-react';
import { HAMPERS, CUSTOM_BOX_SIZES } from '../../data/hampers';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';
import { SafeImage } from '../../components/SafeImage/SafeImage';
import { SeoHead } from '../../components/SeoHead/SeoHead';

const OCCASIONS = [
  'All',
  'Diwali',
  'Eid',
  'Christmas',
  'Weddings',
  'Corporate Gifts',
  'Get Well Soon',
] as const;

export const GiftHampersPage: React.FC = () => {
  const { products, addToCart } = useStore();
  const [occasion, setOccasion] = useState<(typeof OCCASIONS)[number]>('All');

  // Custom Hamper Builder State
  const [selectedBoxId, setSelectedBoxId] = useState(CUSTOM_BOX_SIZES[1].id);
  const [pickedProductIds, setPickedProductIds] = useState<string[]>([
    'go-alm-01',
    'go-cas-01',
    'go-pis-01',
    'go-dat-01',
  ]);
  const [giftWrap, setGiftWrap] = useState<'Olive Linen Ribbon' | 'Almond Wax Seal'>('Olive Linen Ribbon');
  const [giftMessage, setGiftMessage] = useState('');

  const selectedBox = CUSTOM_BOX_SIZES.find((b) => b.id === selectedBoxId) || CUSTOM_BOX_SIZES[1];

  const filteredHampers =
    occasion === 'All' ? HAMPERS : HAMPERS.filter((h) => h.occasion === occasion);

  const handleToggleItem = (productId: string) => {
    const count = pickedProductIds.filter((id) => id === productId).length;
    if (count > 0) {
      // remove one instance
      const idx = pickedProductIds.indexOf(productId);
      setPickedProductIds((prev) => prev.filter((_, i) => i !== idx));
    } else if (pickedProductIds.length < selectedBox.slotCount) {
      setPickedProductIds((prev) => [...prev, productId]);
    }
  };

  const handleAddMoreInstance = (productId: string) => {
    if (pickedProductIds.length < selectedBox.slotCount) {
      setPickedProductIds((prev) => [...prev, productId]);
    }
  };

  const handleSelectBox = (boxId: string, slots: number) => {
    setSelectedBoxId(boxId);
    setPickedProductIds((prev) => prev.slice(0, slots));
  };

  const customTotal =
    selectedBox.baseBoxFee +
    pickedProductIds.reduce((sum, id) => {
      const prod = products.find((p) => p.id === id);
      return sum + (prod ? prod.weights[0].price : 0);
    }, 0);

  const handleAddCustomHamper = () => {
    if (pickedProductIds.length !== selectedBox.slotCount) return;
    const names = pickedProductIds.map((id) => {
      const p = products.find((item) => item.id === id);
      return `${p?.name || 'Harvest'} (250g)`;
    });
    addToCart({
      productId: `custom-${selectedBox.id}`,
      slug: 'hamper-custom',
      name: `Custom ${selectedBox.name} (${giftWrap})`,
      image: '/images/gift-box.jpg',
      weight: `${selectedBox.slotCount} x 250g`,
      unitPrice: customTotal,
      quantity: 1,
      customContents: names,
      giftMessage: giftMessage.trim() || undefined,
    });
  };

  return (
    <>
      <SeoHead
        title="Gift Hampers & Festive Collection | Golden Orchard"
        description="Shop curated dry fruit hampers for Diwali, Eid, Christmas, weddings, and corporate gifting—or build a custom orchard keepsake box."
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Gift Hampers', url: '/gift-hampers' },
        ]}
      />

      {/* Editorial Hero */}
      <section className="bg-brown text-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-almond">
              Festive &amp; Occasion Collection
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white">
              Gifting Worth Savouring
            </h1>
            <p className="text-sm sm:text-base text-cream/85 max-w-xl leading-relaxed">
              Presented in structured keepsake chests with glass jars, botanical greeting cards, and
              hand-tied linen ribbons—crafted for Diwali, Eid, Christmas, weddings, and milestone
              moments.
            </p>
          </div>
          <div className="lg:col-span-5 aspect-[4/3] rounded-md overflow-hidden border border-almond/30">
            <SafeImage
              src="/images/gift-box.jpg"
              alt="Golden Orchard keepsake gift hamper"
              eager
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Curated Hampers with Occasion Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-serif text-3xl font-bold text-brown">Curated Gift Hampers</h2>
            <p className="text-sm text-brown/75 mt-1">
              Ready-to-ship hampers with complimentary greeting card personalisation.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter hampers by occasion">
            {OCCASIONS.map((occ) => (
              <button
                key={occ}
                type="button"
                onClick={() => setOccasion(occ)}
                className={`px-3.5 py-1.5 rounded text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  occasion === occ
                    ? 'bg-olive text-white border-olive'
                    : 'bg-white text-brown border-sage/50 hover:border-olive'
                }`}
              >
                {occ}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredHampers.map((h) => (
            <article
              key={h.id}
              className="bg-white border border-sage/40 rounded-md overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-cream overflow-hidden">
                <SafeImage src={h.image} alt={h.name} className="w-full h-full object-cover" />
                {h.badge && (
                  <span className="absolute top-3 left-3 bg-almond text-brown text-xs font-semibold px-2.5 py-1 rounded">
                    {h.badge}
                  </span>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs font-semibold text-olive mb-1">
                  {h.occasion} · {h.weightLabel}
                </p>
                <h3 className="font-serif text-xl font-bold text-brown mb-1.5">{h.name}</h3>
                <p className="text-sm text-brown/75 mb-4">{h.tagline}</p>

                <div className="bg-cream/60 rounded p-3.5 mb-5 flex-1">
                  <p className="text-xs font-semibold text-brown mb-2">Inside This Chest:</p>
                  <ul className="space-y-1 text-xs text-brown/80">
                    {h.contents.map((item) => (
                      <li key={item} className="flex items-start gap-1.5">
                        <Check className="w-3.5 h-3.5 text-olive shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-sage/30 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xl font-bold text-brown tabular-nums">
                      {formatINR(h.price)}
                    </span>
                    <span className="text-xs text-brown/50 line-through ml-2 tabular-nums">
                      {formatINR(h.mrp)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        productId: h.id,
                        slug: h.slug,
                        name: h.name,
                        image: h.image,
                        weight: h.weightLabel,
                        unitPrice: h.price,
                        quantity: 1,
                        customContents: h.contents,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-olive text-white text-xs sm:text-sm font-semibold hover:bg-olive-hover cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add Hamper</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Custom Hamper Builder */}
      <section className="bg-white border-t border-sage/35 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive mb-1">
              Bespoke Orchard Curation
            </p>
            <h2 className="font-serif text-3xl font-bold text-brown">
              Build Your Custom Gift Hamper
            </h2>
            <p className="text-sm text-brown/75 mt-1.5">
              Select a box size, hand-pick your 250g orchard harvests, and include a personal message.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Steps 1 & 2 */}
            <div className="lg:col-span-8 space-y-8">
              {/* Step 1: Box Size */}
              <div>
                <h3 className="font-serif text-xl font-bold text-brown mb-3">
                  1. Choose Keepsake Box Size
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {CUSTOM_BOX_SIZES.map((box) => (
                    <button
                      key={box.id}
                      type="button"
                      onClick={() => handleSelectBox(box.id, box.slotCount)}
                      className={`p-4 rounded-md border text-left transition-colors cursor-pointer ${
                        selectedBoxId === box.id
                          ? 'bg-cream border-olive'
                          : 'bg-white border-sage/50 hover:border-olive'
                      }`}
                    >
                      <span className="block font-serif text-lg font-bold text-brown">
                        {box.name}
                      </span>
                      <span className="block text-xs font-semibold text-olive mt-0.5 tabular-nums">
                        {box.slotCount} Jars · Box Fee {formatINR(box.baseBoxFee)}
                      </span>
                      <span className="block text-xs text-brown/70 mt-1.5">{box.description}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Pick Harvests */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-serif text-xl font-bold text-brown">
                    2. Pick {selectedBox.slotCount} Harvests (250g each)
                  </h3>
                  <span className="text-xs font-semibold text-olive tabular-nums">
                    {pickedProductIds.length} / {selectedBox.slotCount} selected
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {products.slice(0, 12).map((p) => {
                    const countInBox = pickedProductIds.filter((id) => id === p.id).length;
                    const price250 = p.weights[0].price;
                    return (
                      <div
                        key={p.id}
                        className={`flex items-center gap-3 p-3 rounded border transition-colors ${
                          countInBox > 0 ? 'bg-cream/80 border-olive' : 'bg-white border-sage/45'
                        }`}
                      >
                        <SafeImage
                          src={p.images[0]}
                          alt={p.name}
                          className="w-16 h-14 object-cover rounded shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-brown truncate">{p.name}</p>
                          <p className="text-xs text-brown/70 tabular-nums">
                            250g · {formatINR(price250)}
                          </p>
                        </div>

                        {countInBox > 0 ? (
                          <div className="inline-flex items-center border border-olive rounded bg-white">
                            <button
                              type="button"
                              onClick={() => handleToggleItem(p.id)}
                              aria-label={`Remove one ${p.name}`}
                              className="w-7 h-7 flex items-center justify-center text-brown cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold tabular-nums">
                              {countInBox}
                            </span>
                            <button
                              type="button"
                              disabled={pickedProductIds.length >= selectedBox.slotCount}
                              onClick={() => handleAddMoreInstance(p.id)}
                              aria-label={`Add another ${p.name}`}
                              className="w-7 h-7 flex items-center justify-center text-brown disabled:opacity-40 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={pickedProductIds.length >= selectedBox.slotCount}
                            onClick={() => handleAddMoreInstance(p.id)}
                            className="px-3 py-1.5 rounded bg-olive text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
                          >
                            Select
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 3: Gift Summary & Message */}
            <div className="lg:col-span-4 bg-cream border border-sage/50 rounded-md p-6 space-y-5">
              <div className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-olive" />
                <h3 className="font-serif text-xl font-bold text-brown">Your Custom Box</h3>
              </div>

              <div className="space-y-2 text-xs">
                <p className="font-semibold text-brown">
                  {selectedBox.name} ({pickedProductIds.length}/{selectedBox.slotCount} filled)
                </p>
                {pickedProductIds.length === 0 ? (
                  <p className="text-brown/65">Pick harvests on the left to fill your box.</p>
                ) : (
                  <ul className="space-y-1.5 bg-white p-3 rounded border border-sage/35">
                    {pickedProductIds.map((id, idx) => {
                      const prod = products.find((p) => p.id === id);
                      return (
                        <li key={`${id}-${idx}`} className="flex justify-between gap-2">
                          <span className="truncate">{prod?.name}</span>
                          <span className="font-semibold tabular-nums">
                            {formatINR(prod?.weights[0].price || 0)}
                          </span>
                        </li>
                      );
                    })}
                    <li className="flex justify-between gap-2 pt-1.5 border-t border-sage/30 text-brown/75">
                      <span>Keepsake Box &amp; Wrap</span>
                      <span className="tabular-nums">{formatINR(selectedBox.baseBoxFee)}</span>
                    </li>
                  </ul>
                )}
              </div>

              <div>
                <p className="text-xs font-semibold text-brown mb-2">3. Gift Wrapping Style</p>
                <div className="grid grid-cols-2 gap-2">
                  {(['Olive Linen Ribbon', 'Almond Wax Seal'] as const).map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setGiftWrap(style)}
                      className={`py-2 px-2.5 rounded border text-xs font-medium cursor-pointer ${
                        giftWrap === style
                          ? 'bg-white border-olive text-brown font-semibold'
                          : 'bg-white/60 border-sage/50 text-brown/75'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brown mb-1.5">
                  Complimentary Card Message
                </label>
                <textarea
                  rows={3}
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  placeholder="Write a warm note to be printed on our botanical card..."
                  className="w-full bg-white border border-sage/60 rounded px-3 py-2 text-sm text-brown"
                />
              </div>

              <div className="pt-3 border-t border-sage/40 flex items-center justify-between">
                <span className="text-sm font-medium text-brown">Total Hamper Price</span>
                <span className="text-2xl font-bold text-brown tabular-nums">
                  {formatINR(customTotal)}
                </span>
              </div>

              <button
                type="button"
                disabled={pickedProductIds.length !== selectedBox.slotCount}
                onClick={handleAddCustomHamper}
                className="w-full py-3 px-4 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover disabled:opacity-45 transition-colors cursor-pointer"
              >
                {pickedProductIds.length === selectedBox.slotCount
                  ? 'Add Custom Hamper to Bag'
                  : `Select ${selectedBox.slotCount - pickedProductIds.length} More Item(s)`}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
