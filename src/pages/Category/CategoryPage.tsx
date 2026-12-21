import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, ArrowRight, ArrowDownUp } from 'lucide-react';
import { getCategoryBySlug } from '../../data/categories';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { SafeImage } from '../../components/SafeImage/SafeImage';
import { SeoHead } from '../../components/SeoHead/SeoHead';

export const CategoryPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const { products } = useStore();
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const category = getCategoryBySlug(slug);

  const items = useMemo(() => {
    const filtered = products.filter((p) => p.category === slug);
    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.weights[0].price - b.weights[0].price;
      if (sortBy === 'price-desc') return b.weights[0].price - a.weights[0].price;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [products, slug, sortBy]);

  if (!category) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-brown mb-3">Category Not Found</h1>
        <p className="text-sm text-brown/75 mb-6">
          Explore our complete selection of almonds, cashews, pistachios, walnuts, dates, and seeds.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-olive text-white text-sm font-semibold"
        >
          <span>Return to Shop All</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={`${category.name} — Single-Origin Harvest | Golden Orchard`}
        description={category.editorialIntro}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Shop', url: '/shop' },
          { name: category.name, url: `/category/${category.slug}` },
        ]}
      />

      {/* Editorial Category Header */}
      <section className="bg-white border-b border-sage/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <nav className="text-xs text-brown/65 flex items-center gap-2" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-olive">
                Home
              </Link>
              <span>/</span>
              <Link to="/shop" className="hover:text-olive">
                Shop
              </Link>
              <span>/</span>
              <span className="text-brown font-medium">{category.name}</span>
            </nav>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown">
              {category.name}
            </h1>
            <p className="text-xs font-semibold uppercase tracking-wider text-olive">
              Origin: {category.originNote}
            </p>
            <p className="text-sm sm:text-base text-brown/80 leading-relaxed max-w-2xl">
              {category.editorialIntro}
            </p>

            <ul className="space-y-2 pt-2">
              {category.healthHighlights.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm text-brown">
                  <Check className="w-4 h-4 text-olive shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 aspect-[4/3] rounded-md overflow-hidden border border-sage/35 bg-cream">
            <SafeImage
              src={category.image}
              alt={category.name}
              eager
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Filtered Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between gap-4 mb-8">
          <p className="text-sm text-brown/75 tabular-nums">
            <strong>{items.length}</strong> harvests available in {category.name}
          </p>

          <div className="inline-flex items-center gap-2 bg-white border border-sage/60 rounded px-3 py-2">
            <ArrowDownUp className="w-4 h-4 text-olive" aria-hidden="true" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
              aria-label="Sort category products"
              className="text-sm font-medium text-brown bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
};
