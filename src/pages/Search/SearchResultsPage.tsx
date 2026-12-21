import React, { useMemo, useState } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { RECIPES_AND_GUIDES } from '../../data/recipes';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { SeoHead } from '../../components/SeoHead/SeoHead';

export const SearchResultsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get('q') || '';
  const [input, setInput] = useState(query);
  const { products } = useStore();

  const matchingProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.dietaryTags.some((t) => t.toLowerCase().includes(q))
    );
  }, [query, products]);

  const matchingArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return RECIPES_AND_GUIDES.filter(
      (a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
    );
  }, [query]);

  const suggestedProducts = products.filter((p) => p.isBestseller).slice(0, 4);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(input.trim())}`);
  };

  return (
    <>
      <SeoHead
        title={`Search Results${query ? ` for "${query}"` : ''} | Golden Orchard`}
        description="Search Golden Orchard's dry fruit catalog, gift hampers, and recipes."
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Search', url: '/search' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-2xl mb-10">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown mb-4">
            {query ? `Search Results for "${query}"` : 'Search Golden Orchard'}
          </h1>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="search"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Try 'Mamra', 'Cashews', 'Medjool', or 'Organic'..."
                className="w-full bg-white border border-sage/60 rounded pl-10 pr-4 py-2.5 text-sm text-brown"
              />
              <Search className="w-4 h-4 text-olive absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>

        {matchingProducts.length > 0 ? (
          <section className="space-y-6">
            <p className="text-sm text-brown/75">
              Found <strong>{matchingProducts.length}</strong> matching harvests
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {matchingProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>

            {matchingArticles.length > 0 && (
              <div className="pt-8 border-t border-sage/35">
                <h2 className="font-serif text-2xl font-bold text-brown mb-4">
                  Related Journal Articles
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {matchingArticles.map((art) => (
                    <Link
                      key={art.id}
                      to={`/recipes/${art.slug}`}
                      className="bg-white border border-sage/40 rounded p-4 hover:border-olive transition-colors"
                    >
                      <span className="text-xs font-semibold text-olive">{art.type}</span>
                      <h3 className="font-serif text-lg font-semibold text-brown mt-1">
                        {art.title}
                      </h3>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </section>
        ) : (
          <section className="space-y-8">
            <div className="bg-white border border-sage/40 rounded-md p-8 text-center max-w-2xl">
              <h2 className="font-serif text-2xl font-bold text-brown mb-2">
                No direct matches found
              </h2>
              <p className="text-sm text-brown/75 mb-5">
                We couldn&apos;t find harvests matching &ldquo;{query}&rdquo;. Explore our most
                requested orchard selections below or browse all categories.
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-olive text-white text-sm font-semibold"
              >
                <span>Browse Full Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-bold text-brown mb-5">
                Suggested Bestsellers
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {suggestedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
};
