import React, { useState } from 'react';
import { Star, Upload } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { CategorySlug } from '../../types/store';
import { useStore } from '../../context/StoreContext';
import { SafeImage } from '../../components/SafeImage/SafeImage';
import { SeoHead } from '../../components/SeoHead/SeoHead';

export const ReviewsPage: React.FC = () => {
  const { reviews, products, addReview } = useStore();
  const [selectedCat, setSelectedCat] = useState<'all' | CategorySlug>('all');

  const [customerName, setCustomerName] = useState('');
  const [city, setCity] = useState('');
  const [productId, setProductId] = useState(products[0]?.id || '');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');

  const filteredReviews =
    selectedCat === 'all' ? reviews : reviews.filter((r) => r.category === selectedCat);

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setPhotoUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const chosen = products.find((p) => p.id === productId);
    await addReview({
      id: `rev-${Date.now()}`,
      productId: chosen?.id,
      productName: chosen?.name || 'Golden Orchard Harvest',
      category: chosen?.category || 'almonds',
      customerName: customerName.trim(),
      city: city.trim() || 'India',
      rating,
      title: title.trim() || 'Wonderful freshness',
      comment: comment.trim(),
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
      verified: true,
      photoUrl: photoUrl || undefined,
    });
    setCustomerName('');
    setCity('');
    setTitle('');
    setComment('');
    setPhotoUrl('');
  };

  return (
    <>
      <SeoHead
        title="Customer Reviews & Testimonials | Golden Orchard"
        description="Read verified household stories, pantry photos, and ratings from Golden Orchard customers across India."
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Reviews', url: '/reviews' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-1">
              Customer Stories
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brown">
              Verified Reviews &amp; Testimonials
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCat('all')}
              className={`px-3.5 py-1.5 rounded text-xs font-semibold border cursor-pointer ${
                selectedCat === 'all'
                  ? 'bg-olive text-white border-olive'
                  : 'bg-white text-brown border-sage/50'
              }`}
            >
              All Categories
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => setSelectedCat(c.slug)}
                className={`px-3.5 py-1.5 rounded text-xs font-semibold border cursor-pointer ${
                  selectedCat === c.slug
                    ? 'bg-olive text-white border-olive'
                    : 'bg-white text-brown border-sage/50'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {filteredReviews.map((rev) => (
              <article
                key={rev.id}
                className="bg-white border border-sage/40 rounded-md overflow-hidden flex flex-col"
              >
                {rev.photoUrl && (
                  <div className="aspect-[16/10] bg-cream overflow-hidden">
                    <SafeImage
                      src={rev.photoUrl}
                      alt={rev.productName || 'Customer harvest photo'}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="w-4 h-4 text-almond fill-current" />
                        ))}
                      </div>
                      <span className="text-[11px] text-brown/60">{rev.date}</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-brown mb-1.5">{rev.title}</h3>
                    <p className="text-sm text-brown/80 leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
                  </div>
                  <div className="pt-3 border-t border-sage/30 text-xs text-brown/70">
                    <p className="font-semibold text-brown">
                      {rev.customerName} · {rev.city}
                    </p>
                    <p>{rev.productName}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="lg:col-span-4 bg-white border border-sage/40 rounded-md p-6">
            <h2 className="font-serif text-2xl font-bold text-brown mb-1">Share Your Experience</h2>
            <p className="text-xs text-brown/70 mb-4">
              Tell fellow shoppers how Golden Orchard tastes in your home.
            </p>
            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-brown mb-1">Harvest Item</label>
                <select
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-brown mb-1">Name *</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-brown mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-brown mb-1">Rating</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setRating(n)}
                      className="p-1 cursor-pointer"
                      aria-label={`Rate ${n} stars`}
                    >
                      <Star
                        className={`w-5 h-5 ${
                          n <= rating ? 'text-almond fill-current' : 'text-sage'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-brown mb-1">Headline *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Summary of your experience"
                  className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-brown mb-1">Review *</label>
                <textarea
                  rows={3}
                  required
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Comment on freshness, packaging, or taste..."
                  className="w-full bg-cream/50 border border-sage/60 rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-olive cursor-pointer hover:underline">
                  <Upload className="w-4 h-4" />
                  <span>Upload photo (optional)</span>
                  <input type="file" accept="image/*" onChange={handlePhoto} className="sr-only" />
                </label>
                {photoUrl && (
                  <img
                    src={photoUrl}
                    alt="Preview"
                    className="mt-2 w-20 h-16 object-cover rounded border border-sage/40"
                  />
                )}
              </div>
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover cursor-pointer"
              >
                Publish Review
              </button>
            </form>
          </aside>
        </div>
      </div>
    </>
  );
};
