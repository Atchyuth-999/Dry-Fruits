import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ArrowDownUp, Search } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { CATEGORIES } from '../../data/categories';
import { CategorySlug, DietaryTag, PackSize } from '../../types/store';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { SeoHead } from '../../components/SeoHead/SeoHead';

const DIETARY_TAGS: DietaryTag[] = [
  'Vegan',
  'Organic',
  'Sugar-Free',
  'Raw',
  'Roasted',
  'Unsalted',
  'Lightly Salted',
];

const PACK_SIZES: PackSize[] = ['250g', '500g', '1kg'];

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'bestsellers';

export const ShopPage: React.FC = () => {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialSort = (searchParams.get('sort') as SortOption) || 'featured';
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [selectedCategories, setSelectedCategories] = useState<CategorySlug[]>([]);
  const [selectedDietary, setSelectedDietary] = useState<DietaryTag[]>([]);
  const [selectedSize, setSelectedSize] = useState<PackSize | 'all'>('all');
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(true);
  const [localQuery, setLocalQuery] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(9);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);
  const [isFiltering, setIsFiltering] = useState<boolean>(false);

  useEffect(() => {
    setIsFiltering(true);
    const t = setTimeout(() => setIsFiltering(false), 160);
    return () => clearTimeout(t);
  }, [selectedCategories, selectedDietary, selectedSize, maxPrice, sortBy, localQuery]);

  const toggleCategory = (slug: CategorySlug) => {
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]
    );
  };

  const toggleDietary = (tag: DietaryTag) => {
    setSelectedDietary((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedDietary([]);
    setSelectedSize('all');
    setMaxPrice(3000);
    setInStockOnly(true);
    setLocalQuery('');
    setSortBy('featured');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (inStockOnly && !p.inStock) return false;
      if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) return false;
      if (
        selectedDietary.length > 0 &&
        !selectedDietary.every((tag) => p.dietaryTags.includes(tag))
      ) {
        return false;
      }
      if (selectedSize !== 'all' && !p.weights.some((w) => w.weight === selectedSize && w.inStock)) {
        return false;
      }
      const priceToCheck =
        selectedSize !== 'all'
          ? p.weights.find((w) => w.weight === selectedSize)?.price || p.weights[0].price
          : p.weights[0].price;
      if (priceToCheck > maxPrice) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.shortDescription.toLowerCase().includes(q) &&
        !p.origin.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sortBy === 'price-asc') return a.weights[0].price - b.weights[0].price;
      if (sortBy === 'price-desc') return b.weights[0].price - a.weights[0].price;
      if (sortBy === 'bestsellers') return b.reviewCount - a.reviewCount;
      if (sortBy === 'newest') return (b.badge === 'New Harvest' ? 1 : 0) - (a.badge === 'New Harvest' ? 1 : 0);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });

    return sorted;
  }, [products, inStockOnly, selectedCategories, selectedDietary, selectedSize, maxPrice, localQuery, sortBy]);

  const activeChips: { label: string; onRemove: () => void }[] = [
    ...selectedCategories.map((slug) => ({
      label: CATEGORIES.find((c) => c.slug === slug)?.name || slug,
      onRemove: () => toggleCategory(slug),
    })),
    ...selectedDietary.map((tag) => ({
      label: tag,
      onRemove: () => toggleDietary(tag),
    })),
    ...(selectedSize !== 'all'
      ? [{ label: `Pack: ${selectedSize}`, onRemove: () => setSelectedSize('all') }]
      : []),
    ...(maxPrice < 3000
      ? [{ label: `Under ₹${maxPrice}`, onRemove: () => setMaxPrice(3000) }]
      : []),
    ...(localQuery.trim()
      ? [{ label: `"${localQuery.trim()}"`, onRemove: () => setLocalQuery('') }]
      : []),
  ];

  const FilterPanelContent = (
    <div className="space-y-6">
      {/* Search inside Shop */}
      <div>
        <label htmlFor="shop-filter-search" className="block text-xs font-semibold text-brown mb-2">
          Search Harvest
        </label>
        <div className="relative">
          <input
            id="shop-filter-search"
            type="search"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="Filter by nut or origin..."
            className="w-full bg-cream/60 border border-sage/60 rounded pl-9 pr-3 py-2 text-sm text-brown"
          />
          <Search className="w-4 h-4 text-olive absolute left-3 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Category Filter */}
      <div className="pt-4 border-t border-sage/35">
        <p className="text-xs font-semibold uppercase tracking-wider text-brown mb-3">Category</p>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <label key={cat.slug} className="flex items-center gap-2.5 text-sm text-brown cursor-pointer">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.slug)}
                onChange={() => toggleCategory(cat.slug)}
                className="accent-olive w-4 h-4 rounded"
              />
              <span>{cat.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Pack Size */}
      <div className="pt-4 border-t border-sage/35">
        <p className="text-xs font-semibold uppercase tracking-wider text-brown mb-3">Pack Size</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedSize('all')}
            className={`px-3 py-1.5 rounded text-xs font-medium border cursor-pointer ${
              selectedSize === 'all'
                ? 'bg-olive text-white border-olive'
                : 'bg-white text-brown border-sage/50'
            }`}
          >
            All Sizes
          </button>
          {PACK_SIZES.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => setSelectedSize(sz)}
              className={`px-3 py-1.5 rounded text-xs font-medium border cursor-pointer ${
                selectedSize === sz
                  ? 'bg-olive text-white border-olive'
                  : 'bg-white text-brown border-sage/50'
              }`}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      {/* Max Price Slider */}
      <div className="pt-4 border-t border-sage/35">
        <div className="flex items-center justify-between text-xs font-semibold text-brown mb-2">
          <span className="uppercase tracking-wider">Max Price</span>
          <span className="tabular-nums">₹{maxPrice.toLocaleString('en-IN')}</span>
        </div>
        <input
          type="range"
          min={250}
          max={3000}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price in INR"
          className="w-full accent-olive cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-brown/60 mt-1 tabular-nums">
          <span>₹250</span>
          <span>₹3,000</span>
        </div>
      </div>

      {/* Dietary Tags */}
      <div className="pt-4 border-t border-sage/35">
        <p className="text-xs font-semibold uppercase tracking-wider text-brown mb-3">
          Dietary &amp; Preparation
        </p>
        <div className="flex flex-wrap gap-1.5">
          {DIETARY_TAGS.map((tag) => {
            const active = selectedDietary.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleDietary(tag)}
                className={`px-2.5 py-1 rounded text-xs font-medium border cursor-pointer transition-colors ${
                  active
                    ? 'bg-olive text-white border-olive'
                    : 'bg-cream/60 text-brown border-sage/45 hover:border-olive'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability */}
      <div className="pt-4 border-t border-sage/35">
        <label className="flex items-center gap-2.5 text-sm text-brown cursor-pointer">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="accent-olive w-4 h-4"
          />
          <span>Show In-Stock Harvests Only</span>
        </label>
      </div>
    </div>
  );

  return (
    <>
      <SeoHead
        title="Shop All Dry Fruits, Nuts & Seeds | Golden Orchard"
        description="Browse single-origin almonds, cashews, pistachios, walnuts, Medjool dates, dried fruits, and roasted trail mixes sorted by harvest quality."
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Shop All', url: '/shop' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* Page Header */}
        <div className="border-b border-sage/40 pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive mb-1">
              Complete Collection
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown">
              Shop All Harvests
            </h1>
            <p className="text-sm text-brown/75 mt-1.5 max-w-2xl">
              Single-origin kernels, sun-dried fruits, and roasted blends packed fresh in 250g,
              500g, and 1kg barrier pouches.
            </p>
          </div>

          {/* Sort & Mobile Filter Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 rounded border border-sage bg-white text-sm font-semibold text-brown cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-olive" />
              <span>Filters</span>
            </button>

            <div className="inline-flex items-center gap-2 bg-white border border-sage/60 rounded px-3 py-2">
              <ArrowDownUp className="w-4 h-4 text-olive shrink-0" aria-hidden="true" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="text-sm font-medium text-brown bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="bestsellers">Sort: Best Sellers</option>
                <option value="newest">Sort: New Harvest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Filter Drawer */}
        {mobileFiltersOpen && (
          <div className="lg:hidden bg-white border border-sage/50 rounded-md p-5 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-xl font-bold text-brown">Filter Harvests</h3>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="text-sm font-semibold text-olive cursor-pointer"
              >
                Done
              </button>
            </div>
            {FilterPanelContent}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block lg:col-span-3 bg-white border border-sage/40 rounded-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl font-bold text-brown">Filter</h2>
              {activeChips.length > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs font-semibold text-olive hover:underline cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>
            {FilterPanelContent}
          </aside>

          {/* Main Grid */}
          <div className="lg:col-span-9">
            {/* Active Filter Chips & Result Count */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <p className="text-sm text-brown/75 tabular-nums">
                Showing <strong>{Math.min(visibleCount, filteredProducts.length)}</strong> of{' '}
                <strong>{filteredProducts.length}</strong> harvests
              </p>

              {activeChips.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {activeChips.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={chip.onRemove}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white border border-sage text-xs font-medium text-brown hover:border-olive cursor-pointer"
                    >
                      <span>{chip.label}</span>
                      <X className="w-3 h-3 text-olive" />
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="text-xs font-semibold text-olive hover:underline ml-1 cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>
              )}
            </div>

            {isFiltering ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-white border border-sage/30 rounded-md h-80 animate-pulse p-4 space-y-3"
                  >
                    <div className="bg-cream h-44 rounded" />
                    <div className="bg-cream h-4 w-2/3 rounded" />
                    <div className="bg-cream h-3 w-full rounded" />
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="bg-white border border-sage/40 rounded-md p-12 text-center">
                <h3 className="font-serif text-2xl font-bold text-brown mb-2">
                  No harvests match those exact filters
                </h3>
                <p className="text-sm text-brown/75 max-w-md mx-auto mb-6">
                  Try widening your price range or clearing dietary filters to explore our full
                  orchard catalog.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="px-5 py-2.5 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                  {filteredProducts.slice(0, visibleCount).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {visibleCount < filteredProducts.length && (
                  <div className="mt-10 text-center">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((c) => c + 6)}
                      className="px-6 py-3 rounded border border-olive text-olive text-sm font-semibold hover:bg-olive hover:text-white transition-colors cursor-pointer"
                    >
                      Load More Harvests ({filteredProducts.length - visibleCount} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
