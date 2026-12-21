import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, ArrowLeft, ShoppingBag } from 'lucide-react';
import { RECIPES_AND_GUIDES, getArticleBySlug } from '../../data/recipes';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';
import { SafeImage } from '../../components/SafeImage/SafeImage';
import { SeoHead } from '../../components/SeoHead/SeoHead';

export const RecipesPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const { products, addToCart } = useStore();
  const [filterType, setFilterType] = useState<'All' | 'Recipe' | 'Nutrition' | 'Storage'>('All');

  // Individual Article View
  if (slug) {
    const article = getArticleBySlug(slug);
    if (!article) {
      return (
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <h1 className="font-serif text-3xl font-bold text-brown mb-3">Article Not Found</h1>
          <Link to="/recipes" className="text-olive font-semibold underline">
            Back to Recipes &amp; Blog
          </Link>
        </div>
      );
    }

    const related = products.filter((p) => article.relatedProductIds.includes(p.id));

    return (
      <>
        <SeoHead
          title={`${article.title} | Golden Orchard Journal`}
          description={article.excerpt}
          breadcrumbs={[
            { name: 'Home', url: '/' },
            { name: 'Recipes & Blog', url: '/recipes' },
            { name: article.title, url: `/recipes/${article.slug}` },
          ]}
        />

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link
            to="/recipes"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-olive hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Recipes &amp; Guides</span>
          </Link>

          <div className="flex items-center gap-2 text-xs text-brown/70 mb-3">
            <span className="font-semibold text-olive">{article.type}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readTime}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brown mb-6">
            {article.title}
          </h1>

          <div className="aspect-[16/9] rounded-md overflow-hidden border border-sage/40 mb-8 bg-white">
            <SafeImage
              src={article.image}
              alt={article.title}
              eager
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-white border border-sage/40 rounded-md p-6 sm:p-10 space-y-6">
            <p className="text-base sm:text-lg font-medium text-brown leading-relaxed">
              {article.excerpt}
            </p>

            <div className="space-y-4 text-sm sm:text-base text-brown/85 leading-relaxed">
              {article.bodyParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="bg-cream/75 border border-sage/40 rounded p-5">
              <h2 className="font-serif text-xl font-bold text-brown mb-3">
                {article.type === 'Recipe' ? 'Ingredients' : 'Key Takeaways'}
              </h2>
              <ul className="space-y-2 text-sm text-brown list-disc list-inside">
                {article.ingredientsOrChecklist.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Shoppable Related Products */}
          {related.length > 0 && (
            <section className="mt-12">
              <h2 className="font-serif text-2xl font-bold text-brown mb-5">
                Shop the Harvests Mentioned
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white border border-sage/40 rounded-md p-4 flex items-center gap-4"
                  >
                    <SafeImage
                      src={p.images[0]}
                      alt={p.name}
                      className="w-20 h-20 object-cover rounded shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <Link
                        to={`/product/${p.slug}`}
                        className="font-serif text-lg font-bold text-brown hover:text-olive line-clamp-1"
                      >
                        {p.name}
                      </Link>
                      <p className="text-xs text-brown/70 mt-0.5 tabular-nums">
                        {formatINR(p.weights[0].price)} / {p.weights[0].weight}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          addToCart({
                            productId: p.id,
                            slug: p.slug,
                            name: p.name,
                            image: p.images[0],
                            weight: p.weights[0].weight,
                            unitPrice: p.weights[0].price,
                            quantity: 1,
                          })
                        }
                        className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-olive text-white text-xs font-semibold hover:bg-olive-hover cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Bag</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>
      </>
    );
  }

  // Listing View
  const filtered =
    filterType === 'All'
      ? RECIPES_AND_GUIDES
      : RECIPES_AND_GUIDES.filter((a) => a.type === filterType);

  return (
    <>
      <SeoHead
        title="Recipes, Nutrition & Storage Blog | Golden Orchard"
        description="Explore wholesome dry fruit recipes, soaking guides, nutrition insights, and monsoon pantry storage tips from Golden Orchard."
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Recipes & Blog', url: '/recipes' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-1">
              The Orchard Journal
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brown">
              Recipes, Nutrition &amp; Storage Guides
            </h1>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter journal articles">
            {(['All', 'Recipe', 'Nutrition', 'Storage'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setFilterType(t)}
                className={`px-4 py-2 rounded text-xs font-semibold border cursor-pointer transition-colors ${
                  filterType === t
                    ? 'bg-olive text-white border-olive'
                    : 'bg-white text-brown border-sage/50 hover:border-olive'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((art) => (
            <Link
              key={art.id}
              to={`/recipes/${art.slug}`}
              className="group bg-white border border-sage/40 rounded-md overflow-hidden hover:border-almond transition-colors flex flex-col"
            >
              <div className="aspect-[4/3] bg-cream overflow-hidden">
                <SafeImage
                  src={art.image}
                  alt={art.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs text-brown/65 mb-2 flex items-center gap-2">
                  <span className="font-semibold text-olive">{art.type}</span>
                  <span aria-hidden="true">·</span>
                  <span>{art.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{art.publishedDate}</span>
                </div>
                <h2 className="font-serif text-xl font-bold text-brown group-hover:text-olive transition-colors mb-2">
                  {art.title}
                </h2>
                <p className="text-sm text-brown/75 leading-relaxed">{art.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};
