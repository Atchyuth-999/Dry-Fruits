import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatINR } from '../../utils/format';
import { SafeImage } from '../../components/SafeImage/SafeImage';
import { SeoHead } from '../../components/SeoHead/SeoHead';

export const WishlistPage: React.FC = () => {
  const { wishlist, products, toggleWishlist, addToCart } = useStore();

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <>
      <SeoHead
        title="My Wishlist | Golden Orchard"
        description="View your saved Golden Orchard dry fruits, nuts, dates, and healthy blends."
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Wishlist', url: '/wishlist' },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="border-b border-sage/35 pb-5 mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive mb-1">
              Saved Pantry Picks
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown">Your Wishlist</h1>
          </div>
          <span className="text-sm text-brown/70 tabular-nums">
            {savedProducts.length} saved item{savedProducts.length === 1 ? '' : 's'}
          </span>
        </div>

        {savedProducts.length === 0 ? (
          <div className="bg-white border border-sage/40 rounded-md p-12 text-center max-w-xl mx-auto">
            <div className="w-14 h-14 rounded-full bg-cream flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6 text-olive" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-brown mb-2">
              Your Wishlist Is Empty
            </h2>
            <p className="text-sm text-brown/75 mb-6">
              Tap the heart icon on any almond, cashew, date, or hamper card to save your favourites
              for later.
            </p>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover"
            >
              <span>Browse Orchard Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {savedProducts.map((p) => {
              const firstPack = p.weights[0];
              return (
                <article
                  key={p.id}
                  className="bg-white border border-sage/40 rounded-md overflow-hidden flex flex-col"
                >
                  <Link to={`/product/${p.slug}`} className="aspect-[4/3] bg-cream overflow-hidden">
                    <SafeImage
                      src={p.images[0]}
                      alt={p.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="text-xs text-brown/65 mb-1">{p.categoryLabel}</p>
                      <h3 className="font-serif text-lg font-bold text-brown">
                        <Link to={`/product/${p.slug}`} className="hover:text-olive">
                          {p.name}
                        </Link>
                      </h3>
                      <p className="text-sm font-bold text-brown mt-1.5 tabular-nums">
                        {formatINR(firstPack.price)}{' '}
                        <span className="text-xs font-normal text-brown/65">
                          / {firstPack.weight}
                        </span>
                      </p>
                    </div>

                    <div className="flex gap-2 pt-2 border-t border-sage/30">
                      <button
                        type="button"
                        onClick={() =>
                          addToCart({
                            productId: p.id,
                            slug: p.slug,
                            name: p.name,
                            image: p.images[0],
                            weight: firstPack.weight,
                            unitPrice: firstPack.price,
                            quantity: 1,
                          })
                        }
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded bg-olive text-white text-xs font-semibold hover:bg-olive-hover cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Bag</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(p.id)}
                        aria-label={`Remove ${p.name} from wishlist`}
                        className="w-9 h-9 rounded border border-sage/60 text-brown/75 hover:border-brown hover:text-brown flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};
