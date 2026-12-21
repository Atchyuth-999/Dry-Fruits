import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../../types/store';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';
import { SafeImage } from '../SafeImage/SafeImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist, openQuickView } = useStore();
  const [selectedIdx, setSelectedIdx] = useState(0);

  const activeWeight = product.weights[selectedIdx] || product.weights[0];
  const wishlisted = isInWishlist(product.id);

  const handleAdd = () => {
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      weight: activeWeight.weight,
      unitPrice: activeWeight.price,
      quantity: 1,
    });
  };

  return (
    <article className="group bg-white border border-sage/35 rounded-md overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-almond">
      {/* Product Photo Container */}
      <div className="relative aspect-[4/3] bg-cream overflow-hidden">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <SafeImage
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Single subtle badge (Almond background + Dark Brown text) */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-almond text-brown text-[11px] font-semibold tracking-wide px-2.5 py-1 rounded">
            {product.badge}
          </span>
        )}

        {/* Wishlist & Quick View Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`w-9 h-9 rounded flex items-center justify-center border transition-colors cursor-pointer ${
              wishlisted
                ? 'bg-olive text-white border-olive'
                : 'bg-white/95 text-brown border-sage/40 hover:border-olive hover:text-olive'
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="w-9 h-9 rounded bg-white/95 text-brown border border-sage/40 hover:border-olive hover:text-olive flex items-center justify-center transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Product Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-brown/65 mb-1.5">
          <Link to={`/category/${product.category}`} className="hover:text-olive transition-colors">
            {product.categoryLabel}
          </Link>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <Star className="w-3.5 h-3.5 text-almond fill-current" aria-hidden="true" />
            <span className="font-medium text-brown">{product.rating.toFixed(1)}</span>
            <span>({product.reviewCount})</span>
          </span>
        </div>

        <h4 className="font-serif text-lg font-semibold text-brown leading-snug mb-1.5">
          <Link to={`/product/${product.slug}`} className="hover:text-olive transition-colors">
            {product.name}
          </Link>
        </h4>

        <p className="text-sm text-brown/75 line-clamp-2 mb-4 flex-1">{product.shortDescription}</p>

        {/* Pack Size Selector */}
        <div className="flex items-center gap-1.5 mb-3.5" role="group" aria-label="Select pack weight">
          {product.weights.map((w, idx) => (
            <button
              key={w.weight}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`px-2.5 py-1 text-xs font-medium rounded border transition-colors cursor-pointer whitespace-nowrap ${
                selectedIdx === idx
                  ? 'bg-cream border-olive text-brown font-semibold'
                  : 'bg-white border-sage/45 text-brown/70 hover:border-sage'
              }`}
            >
              {w.weight}
            </button>
          ))}
        </div>

        {/* Price + Add to Cart */}
        <div className="pt-3 border-t border-sage/30 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-base font-bold text-brown tabular-nums">
                {formatINR(activeWeight.price)}
              </span>
              <span className="text-xs text-brown/60">/ {activeWeight.weight}</span>
            </div>
            {activeWeight.mrp && activeWeight.mrp > activeWeight.price && (
              <span className="text-xs text-brown/50 line-through tabular-nums">
                {formatINR(activeWeight.mrp)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded bg-olive text-white text-xs sm:text-sm font-semibold hover:bg-olive-hover transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
};
