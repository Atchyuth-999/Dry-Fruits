import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Heart, Star, ArrowRight, ShieldCheck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';
import { SafeImage } from '../SafeImage/SafeImage';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, closeQuickView, addToCart, toggleWishlist, isInWishlist } =
    useStore();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showNutrition, setShowNutrition] = useState(false);

  useEffect(() => {
    setSelectedIdx(0);
    setShowNutrition(false);
  }, [quickViewProduct?.id]);

  if (!quickViewProduct) return null;

  const activeWeight = quickViewProduct.weights[selectedIdx] || quickViewProduct.weights[0];
  const wishlisted = isInWishlist(quickViewProduct.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${quickViewProduct.name}`}
    >
      <div className="fixed inset-0 bg-brown/50" onClick={closeQuickView} />

      <div className="relative bg-white border border-sage/50 rounded-md max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl grid grid-cols-1 md:grid-cols-2">
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded bg-white/95 border border-sage/50 text-brown hover:border-olive flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image */}
        <div className="bg-cream aspect-[4/3] md:aspect-auto md:h-full">
          <SafeImage
            src={quickViewProduct.images[0]}
            alt={quickViewProduct.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Details */}
        <div className="p-6 flex flex-col">
          <div className="flex items-center gap-2 text-xs text-brown/70 mb-1.5">
            <span>{quickViewProduct.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{quickViewProduct.origin}</span>
          </div>

          <h3 className="font-serif text-2xl font-bold text-brown mb-2">
            {quickViewProduct.name}
          </h3>

          <div className="flex items-center gap-2 text-xs mb-3">
            <span className="inline-flex items-center gap-1 font-semibold text-brown tabular-nums">
              <Star className="w-3.5 h-3.5 text-almond fill-current" />
              {quickViewProduct.rating.toFixed(1)}
            </span>
            <span className="text-brown/60">({quickViewProduct.reviewCount} verified reviews)</span>
          </div>

          <p className="text-sm text-brown/80 leading-relaxed mb-4">
            {quickViewProduct.shortDescription}
          </p>

          {/* Weight Selector */}
          <div className="mb-4">
            <p className="text-xs font-semibold text-brown mb-2">Select Pack Size</p>
            <div className="flex flex-wrap gap-2">
              {quickViewProduct.weights.map((w, idx) => (
                <button
                  key={w.weight}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`px-3 py-1.5 rounded border text-xs font-semibold transition-colors cursor-pointer ${
                    selectedIdx === idx
                      ? 'bg-cream border-olive text-brown'
                      : 'bg-white border-sage/50 text-brown/75 hover:border-olive'
                  }`}
                >
                  {w.weight} — {formatINR(w.price)}
                </button>
              ))}
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2.5 mb-4">
            <span className="text-2xl font-bold text-brown tabular-nums">
              {formatINR(activeWeight.price)}
            </span>
            {activeWeight.mrp && activeWeight.mrp > activeWeight.price && (
              <span className="text-sm text-brown/50 line-through tabular-nums">
                {formatINR(activeWeight.mrp)}
              </span>
            )}
            <span className="text-xs text-brown/65">Inclusive of GST</span>
          </div>

          {/* Nutrition Toggle */}
          <div className="mb-5">
            <button
              type="button"
              onClick={() => setShowNutrition((v) => !v)}
              className="text-xs font-semibold text-olive underline cursor-pointer"
            >
              {showNutrition ? 'Hide Nutrition Summary' : 'View Nutrition Facts (per serving)'}
            </button>
            {showNutrition && (
              <div className="mt-2.5 p-3 bg-cream rounded border border-sage/40 text-xs space-y-1 tabular-nums">
                <p className="font-semibold text-brown">
                  Serving: {quickViewProduct.nutrition.servingSize}
                </p>
                <p className="text-brown/80">
                  Energy: {quickViewProduct.nutrition.energyKcal} kcal · Protein:{' '}
                  {quickViewProduct.nutrition.proteinG}g · Fibre:{' '}
                  {quickViewProduct.nutrition.dietaryFiberG}g · Healthy Fats:{' '}
                  {quickViewProduct.nutrition.healthyFatsG}g
                </p>
              </div>
            )}
          </div>

          <div className="mt-auto space-y-2.5">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  addToCart({
                    productId: quickViewProduct.id,
                    slug: quickViewProduct.slug,
                    name: quickViewProduct.name,
                    image: quickViewProduct.images[0],
                    weight: activeWeight.weight,
                    unitPrice: activeWeight.price,
                    quantity: 1,
                  });
                  closeQuickView();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id)}
                aria-label="Save to wishlist"
                className={`w-11 h-11 rounded border flex items-center justify-center cursor-pointer transition-colors ${
                  wishlisted
                    ? 'bg-olive text-white border-olive'
                    : 'bg-white text-brown border-sage/60 hover:border-olive'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <Link
              to={`/product/${quickViewProduct.slug}`}
              onClick={closeQuickView}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-olive hover:underline"
            >
              <span>View Full Harvest Details, Storage &amp; Reviews</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <div className="flex items-center gap-1.5 text-[11px] text-brown/65 pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-olive" />
              <span>{quickViewProduct.harvestDate} · Vacuum-sealed freshness</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
