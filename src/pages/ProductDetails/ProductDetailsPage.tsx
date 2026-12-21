import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  Heart,
  ShoppingBag,
  Plus,
  Minus,
  ShieldCheck,
  Repeat,
  Leaf,
  Upload,
  ArrowRight,
} from 'lucide-react';
import { getProductBySlug } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';
import { SITE_CONFIG } from '../../config/siteConfig';
import { SafeImage } from '../../components/SafeImage/SafeImage';
import { PincodeChecker } from '../../components/PincodeChecker/PincodeChecker';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { SeoHead } from '../../components/SeoHead/SeoHead';

export const ProductDetailsPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const {
    products,
    reviews,
    recentlyViewed,
    addToCart,
    toggleWishlist,
    isInWishlist,
    recordProductView,
    addReview,
  } = useStore();

  const product = getProductBySlug(slug);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomPos, setZoomPos] = useState<{ x: number; y: number } | null>(null);
  const [selectedWeightIdx, setSelectedWeightIdx] = useState(0);
  const [purchaseMode, setPurchaseMode] = useState<'once' | 'subscribe'>('once');
  const [quantity, setQuantity] = useState(1);

  // Review Form State
  const [revName, setRevName] = useState('');
  const [revCity, setRevCity] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');
  const [revPhoto, setRevPhoto] = useState<string>('');

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedWeightIdx(0);
    setQuantity(1);
    setPurchaseMode('once');
    if (product) {
      recordProductView(product.id);
    }
  }, [slug]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-brown mb-3">Harvest Not Found</h1>
        <p className="text-sm text-brown/75 mb-6">
          We couldn&apos;t find the product you were looking for.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-olive text-white text-sm font-semibold"
        >
          <span>Explore All Harvests</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const activeWeight = product.weights[selectedWeightIdx] || product.weights[0];
  const effectivePrice =
    purchaseMode === 'subscribe'
      ? Math.round(activeWeight.price * (1 - SITE_CONFIG.subscribeDiscountRate))
      : activeWeight.price;
  const wishlisted = isInWishlist(product.id);

  const productReviews = reviews.filter(
    (r) => r.productId === product.id || r.category === product.category
  );

  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.isFeatured))
    .slice(0, 4);

  const recentlyViewedProducts = recentlyViewed
    .filter((id) => id !== product.id)
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4);

  const handleAddToCart = (buyNow = false) => {
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0],
      weight: activeWeight.weight,
      unitPrice: effectivePrice,
      quantity,
      isSubscription: purchaseMode === 'subscribe',
    });
    if (buyNow) {
      navigate('/checkout');
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setRevPhoto(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;
    await addReview({
      id: `rev-${Date.now()}`,
      productId: product.id,
      productName: product.name,
      category: product.category,
      customerName: revName.trim(),
      city: revCity.trim() || 'India',
      rating: revRating,
      title: revTitle.trim() || 'Fresh orchard quality',
      comment: revComment.trim(),
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
      verified: true,
      photoUrl: revPhoto || undefined,
    });
    setRevName('');
    setRevCity('');
    setRevTitle('');
    setRevComment('');
    setRevPhoto('');
  };

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.description,
    brand: { '@type': 'Brand', name: 'Golden Orchard' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: effectivePrice,
      availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  return (
    <>
      <SeoHead
        title={`${product.name} | Golden Orchard`}
        description={product.shortDescription}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: product.categoryLabel, url: `/category/${product.category}` },
          { name: product.name, url: `/product/${product.slug}` },
        ]}
        jsonLd={productSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav className="text-xs text-brown/65 flex items-center gap-2 mb-6" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-olive">
            Home
          </Link>
          <span>/</span>
          <Link to={`/category/${product.category}`} className="hover:text-olive">
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-brown font-medium truncate">{product.name}</span>
        </nav>

        {/* Contiguous Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Gallery with Interactive Zoom Lens */}
          <div className="lg:col-span-6 space-y-4">
            <div
              className="relative aspect-[4/3] bg-white border border-sage/40 rounded-md overflow-hidden cursor-zoom-in"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                setZoomPos({ x, y });
              }}
              onMouseLeave={() => setZoomPos(null)}
            >
              <SafeImage
                src={product.images[activeImageIdx] || product.images[0]}
                alt={`${product.name} angle ${activeImageIdx + 1}`}
                eager
                className="w-full h-full object-cover transition-transform duration-150"
                style={
                  zoomPos
                    ? {
                        transform: 'scale(1.65)',
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                      }
                    : undefined
                }
              />
              {product.badge && (
                <span className="absolute top-3 left-3 bg-almond text-brown text-xs font-semibold px-3 py-1 rounded">
                  {product.badge}
                </span>
              )}
              <span className="hidden sm:block absolute bottom-3 right-3 bg-white/90 text-brown text-[11px] px-2.5 py-1 rounded border border-sage/40">
                Hover image to inspect kernels
              </span>
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={img + idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`w-20 h-16 rounded overflow-hidden border-2 cursor-pointer transition-colors ${
                      activeImageIdx === idx ? 'border-olive' : 'border-sage/40 hover:border-sage'
                    }`}
                  >
                    <SafeImage src={img} alt={`${product.name} thumbnail`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Purchase Controls */}
          <div className="lg:col-span-6 bg-white border border-sage/40 rounded-md p-6 sm:p-8 space-y-5">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-brown/70 mb-1.5">
                <span>
                  {product.categoryLabel} · {product.origin}
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Star className="w-4 h-4 text-almond fill-current" />
                  <strong className="text-brown">{product.rating.toFixed(1)}</strong>
                  <span>({product.reviewCount} reviews)</span>
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown">
                {product.name}
              </h1>
              <p className="text-sm text-brown/80 leading-relaxed mt-2">{product.description}</p>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 pb-4 border-b border-sage/30">
              <span className="text-3xl font-bold text-brown tabular-nums">
                {formatINR(effectivePrice)}
              </span>
              {activeWeight.mrp && activeWeight.mrp > effectivePrice && (
                <span className="text-base text-brown/50 line-through tabular-nums">
                  {formatINR(activeWeight.mrp)}
                </span>
              )}
              <span className="text-xs text-brown/65">
                / {activeWeight.weight} · Inclusive of all taxes
              </span>
            </div>

            {/* Weight Selector */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-brown mb-2.5">
                Pack Weight
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                {product.weights.map((w, idx) => (
                  <button
                    key={w.weight}
                    type="button"
                    onClick={() => setSelectedWeightIdx(idx)}
                    className={`p-2.5 rounded border text-center cursor-pointer transition-colors ${
                      selectedWeightIdx === idx
                        ? 'bg-cream border-olive text-brown'
                        : 'bg-white border-sage/50 text-brown/80 hover:border-olive'
                    }`}
                  >
                    <span className="block text-sm font-bold">{w.weight}</span>
                    <span className="block text-xs text-brown/75 tabular-nums">
                      {formatINR(w.price)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Subscribe & Save Option */}
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-brown">
                Purchase Frequency
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPurchaseMode('once')}
                  className={`p-3 rounded border text-left cursor-pointer transition-colors ${
                    purchaseMode === 'once'
                      ? 'bg-cream border-olive'
                      : 'bg-white border-sage/50 hover:border-olive'
                  }`}
                >
                  <span className="block text-sm font-semibold text-brown">One-time Purchase</span>
                  <span className="block text-xs text-brown/70 tabular-nums">
                    {formatINR(activeWeight.price)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setPurchaseMode('subscribe')}
                  className={`p-3 rounded border text-left cursor-pointer transition-colors ${
                    purchaseMode === 'subscribe'
                      ? 'bg-cream border-olive'
                      : 'bg-white border-sage/50 hover:border-olive'
                  }`}
                >
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-brown">
                    <Repeat className="w-3.5 h-3.5 text-olive" />
                    <span>Subscribe &amp; Save 10%</span>
                  </span>
                  <span className="block text-xs text-brown/70 tabular-nums">
                    {formatINR(Math.round(activeWeight.price * 0.9))} / month · Cancel anytime
                  </span>
                </button>
              </div>
            </div>

            {/* Quantity + CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center border border-sage/60 rounded bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-11 inline-flex items-center justify-center text-brown hover:bg-cream cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-11 h-11 inline-flex items-center justify-center text-brown hover:bg-cream cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleAddToCart(false)}
                className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 py-3 px-5 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag</span>
              </button>

              <button
                type="button"
                onClick={() => handleAddToCart(true)}
                className="py-3 px-5 rounded bg-brown text-cream text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                Buy Now
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Add to wishlist"
                className={`w-11 h-11 rounded border flex items-center justify-center cursor-pointer transition-colors ${
                  wishlisted
                    ? 'bg-olive text-white border-olive'
                    : 'bg-white text-brown border-sage/60 hover:border-olive'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Pincode Checker */}
            <PincodeChecker />

            {/* Provenance Metadata */}
            <div className="grid grid-cols-3 gap-3 pt-2 text-xs border-t border-sage/30">
              <div>
                <p className="text-brown/60">Origin</p>
                <p className="font-semibold text-brown mt-0.5">{product.origin}</p>
              </div>
              <div>
                <p className="text-brown/60">Harvest / Batch</p>
                <p className="font-semibold text-brown mt-0.5">{product.harvestDate}</p>
              </div>
              <div>
                <p className="text-brown/60">Shelf Life</p>
                <p className="font-semibold text-brown mt-0.5">{product.shelfLife}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-brown/75 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-olive" />
                {product.dietaryTags.join(' · ')}
              </span>
            </div>
          </div>
        </div>

        {/* Nutrition Facts & Storage Panel */}
        <section className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white border border-sage/40 rounded-md p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-bold text-brown mb-1">Nutrition Facts</h2>
            <p className="text-xs text-brown/70 mb-5">
              Values per serving: {product.nutrition.servingSize}
            </p>
            <div className="divide-y divide-sage/30 text-sm tabular-nums">
              <div className="py-2.5 flex justify-between">
                <span>Energy</span>
                <strong>{product.nutrition.energyKcal} kcal</strong>
              </div>
              <div className="py-2.5 flex justify-between">
                <span>Plant Protein</span>
                <strong>{product.nutrition.proteinG} g</strong>
              </div>
              <div className="py-2.5 flex justify-between">
                <span>Total Carbohydrates</span>
                <strong>{product.nutrition.carbsG} g</strong>
              </div>
              <div className="py-2.5 flex justify-between">
                <span>Dietary Fibre</span>
                <strong>{product.nutrition.dietaryFiberG} g</strong>
              </div>
              <div className="py-2.5 flex justify-between">
                <span>Healthy Unsaturated Fats</span>
                <strong>{product.nutrition.healthyFatsG} g</strong>
              </div>
              <div className="py-2.5 flex justify-between">
                <span>Sodium</span>
                <strong>{product.nutrition.sodiumMg} mg</strong>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-sage/40 rounded-md p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-brown mb-3">
                Storage &amp; Freshness Care
              </h2>
              <p className="text-sm text-brown/80 leading-relaxed mb-4">{product.storageTips}</p>

              <h3 className="font-serif text-lg font-semibold text-brown mb-2">
                Nutritional Highlights
              </h3>
              <ul className="space-y-1.5 text-sm text-brown/80">
                {product.nutrition.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-olive shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-cream rounded text-xs text-brown/80">
              Packed in a nitrogen-flushed, food-grade barrier pouch inside our FSSAI-compliant
              facility.
            </div>
          </div>
        </section>

        {/* Product Reviews + Photo Upload Submission */}
        <section className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brown">
              Customer Reviews
            </h2>
            {productReviews.map((r) => (
              <article
                key={r.id}
                className="bg-white border border-sage/35 rounded-md p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: r.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 text-almond fill-current" />
                    ))}
                  </div>
                  <span className="text-xs text-brown/60">{r.date}</span>
                </div>
                <h4 className="font-serif text-lg font-semibold text-brown">{r.title}</h4>
                <p className="text-sm text-brown/80 leading-relaxed">{r.comment}</p>
                {r.photoUrl && (
                  <img
                    src={r.photoUrl}
                    alt={`Customer review for ${product.name}`}
                    className="w-24 h-20 object-cover rounded border border-sage/40"
                  />
                )}
                <p className="text-xs font-medium text-brown/70">
                  {r.customerName} · {r.city} · Verified Orchard Buyer
                </p>
              </article>
            ))}
          </div>

          <div className="lg:col-span-5 bg-white border border-sage/40 rounded-md p-6 h-fit">
            <h3 className="font-serif text-xl font-bold text-brown mb-1">Write a Review</h3>
            <p className="text-xs text-brown/70 mb-4">
              Share how you enjoy {product.name} in your daily kitchen.
            </p>
            <form onSubmit={handleReviewSubmit} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-brown mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    placeholder="e.g. Kavita Rao"
                    className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-brown mb-1">City</label>
                  <input
                    type="text"
                    value={revCity}
                    onChange={(e) => setRevCity(e.target.value)}
                    placeholder="e.g. Mumbai"
                    className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brown mb-1">Rating</label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRevRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= revRating ? 'text-almond fill-current' : 'text-sage'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brown mb-1">Review Title</label>
                <input
                  type="text"
                  value={revTitle}
                  onChange={(e) => setRevTitle(e.target.value)}
                  placeholder="Crisp, sweet, and fresh"
                  className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-brown mb-1">Your Review</label>
                <textarea
                  rows={3}
                  required
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  placeholder="Tell other shoppers about freshness, crunch, or packaging..."
                  className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-olive cursor-pointer hover:underline">
                  <Upload className="w-4 h-4" />
                  <span>Attach a photo (optional)</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="sr-only"
                  />
                </label>
                {revPhoto && (
                  <img
                    src={revPhoto}
                    alt="Uploaded preview"
                    className="mt-2 w-20 h-16 object-cover rounded border border-sage/50"
                  />
                )}
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          </div>
        </section>

        {/* Related Products */}
        <section className="mt-16">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brown mb-6">
            Pair With These Harvests
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        {/* Recently Viewed */}
        {recentlyViewedProducts.length > 0 && (
          <section className="mt-14 pt-10 border-t border-sage/35">
            <h2 className="font-serif text-2xl font-bold text-brown mb-6">Recently Viewed</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentlyViewedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
};
