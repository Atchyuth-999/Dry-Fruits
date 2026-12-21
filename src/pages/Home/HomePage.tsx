import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Leaf,
  ShieldCheck,
  PackageCheck,
  Sprout,
  Star,
  Gift,
  BookOpen,
  Instagram,
} from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { RECIPES_AND_GUIDES } from '../../data/recipes';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { SafeImage } from '../../components/SafeImage/SafeImage';
import { SeoHead } from '../../components/SeoHead/SeoHead';
import { storeApi } from '../../services/storeApi';
import { SITE_CONFIG } from '../../config/siteConfig';

const AnimatedCounter: React.FC<{ target: number; suffix?: string; label: string }> = ({
  target,
  suffix = '',
  label,
}) => {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVal(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const duration = 900;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            setVal(Math.round(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-center md:text-left">
      <p className="font-serif text-3xl font-bold text-brown tabular-nums">
        {val.toLocaleString('en-IN')}
        {suffix}
      </p>
      <p className="text-xs text-brown/75 mt-1">{label}</p>
    </div>
  );
};

export const HomePage: React.FC = () => {
  const { products, reviews, showToast } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterJoined, setNewsletterJoined] = useState(false);

  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 4);
  const featuredRecipes = RECIPES_AND_GUIDES.slice(0, 3);
  const featuredTestimonials = reviews.slice(0, 3);

  const galleryShots = [
    { src: '/images/almonds-bowl.jpg', alt: 'Kashmiri and California almonds in shell and shelled' },
    { src: '/images/dates-medjool.jpg', alt: 'Jumbo Medjool dates served in white ceramic bowl' },
    { src: '/images/pistachios-closeup.jpg', alt: 'Naturally split roasted pistachios' },
    { src: '/images/mixed-nuts-hero.jpg', alt: 'Roasted almonds, cashews, and dried berries bowl' },
    { src: '/images/tea-dates-nuts.jpg', alt: 'Traditional serving tray with walnuts, dates, and tea' },
    { src: '/images/orchard-trees.jpg', alt: 'Sunlit hillside almond orchard groves' },
  ];

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    await storeApi.subscribeNewsletter(newsletterEmail.trim());
    setNewsletterJoined(true);
    setNewsletterEmail('');
    showToast('Subscribed! Apply ORCHARD10 at checkout for 10% off.');
  };

  return (
    <>
      <SeoHead
        title="Golden Orchard — Harvested Richness, Delivered Fresh"
        description="Shop single-origin Kashmiri Mamra almonds, Konkan W180 cashews, pistachios, walnuts, Medjool dates, seeds, and festive gift hampers from Golden Orchard."
        breadcrumbs={[{ name: 'Home', url: '/' }]}
      />

      {/* 1. Full-Width Editorial Hero Banner */}
      <section className="relative bg-brown text-white overflow-hidden">
        <div className="relative min-h-[500px] lg:min-h-[580px] flex items-center">
          <SafeImage
            src="/images/nuts-table-hero.jpg"
            alt="Whole walnuts, almonds, and orchard nuts arranged on natural dark timber"
            eager
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-brown/90 via-brown/70 to-brown/25"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
            <div className="max-w-xl space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-almond">
                Single-Origin Dry Fruits &amp; Orchard Nuts
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold text-white leading-tight">
                Harvested Richness, Delivered Fresh.
              </h1>
              <p className="text-base sm:text-lg text-cream/90 leading-relaxed">
                From snow-fed Kashmiri walnut and Mamra almond orchards to sunlit Konkan cashew
                groves—vacuum-sealed in small weekly batches with zero preservatives.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors whitespace-nowrap"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/gift-hampers"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-cream text-brown text-sm font-semibold hover:bg-almond transition-colors whitespace-nowrap"
                >
                  <Gift className="w-4 h-4 text-olive" />
                  <span>Explore Gift Hampers</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-section">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive mb-1.5">
              Orchard Aisles
            </p>
            <h2 className="font-serif text-3xl font-bold text-brown">Shop by Category</h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-olive hover:underline"
          >
            <span>View Full Harvest Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/category/${cat.slug}`}
              className="group bg-white border border-sage/35 rounded-md overflow-hidden hover:border-almond transition-all duration-200 hover:-translate-y-0.5 flex flex-col"
            >
              <div className="aspect-[4/3] bg-cream overflow-hidden">
                <SafeImage
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3.5 sm:p-4">
                <h3 className="font-serif text-lg font-semibold text-brown group-hover:text-olive transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-brown/70 mt-0.5 line-clamp-1">{cat.shortTagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Bestsellers */}
      <section className="bg-white/60 border-y border-sage/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive mb-1.5">
                Pantry Favourites
              </p>
              <h2 className="font-serif text-3xl font-bold text-brown">Bestselling Harvests</h2>
            </div>
            <Link
              to="/shop?sort=bestsellers"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-olive hover:underline"
            >
              <span>Shop All Bestsellers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Promise Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-white border border-sage/40 rounded-md p-6 sm:p-10">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brown">
              The Golden Orchard Promise
            </h2>
            <p className="text-sm text-brown/75 mt-1.5">
              Every pouch passes through cold-chain storage, optical sorting, and nitrogen-flushed
              sealing before leaving our roastery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Leaf,
                title: '100% Natural Harvest',
                desc: 'Unbleached shells, unsulphured dried fruits, and zero artificial gloss or colour.',
              },
              {
                icon: ShieldCheck,
                title: 'Zero Preservatives',
                desc: 'No chemical anti-caking agents or synthetic coatings—pure whole kernels only.',
              },
              {
                icon: PackageCheck,
                title: 'Vacuum-Sealed Freshness',
                desc: 'Small-batch nitrogen-flushed pouches lock in crisp harvest crunch for months.',
              },
              {
                icon: Sprout,
                title: 'Farm-Direct Sourcing',
                desc: 'Direct partnerships across Kashmir, Konkan, Kerman, and Jordan Valley growers.',
              },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-start p-4 bg-cream/60 rounded">
                <item.icon className="w-6 h-6 text-olive mb-3" aria-hidden="true" />
                <h4 className="font-serif text-lg font-semibold text-brown mb-1">{item.title}</h4>
                <p className="text-sm text-brown/75 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Gift Hampers Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-brown text-cream rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-almond">
              Festive &amp; Occasion Gifting
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Curated Keepsake Hampers for Every Milestone
            </h2>
            <p className="text-sm sm:text-base text-cream/85 max-w-xl leading-relaxed">
              From Diwali harvest chests and Eid oasis caskets to bespoke corporate gifting and
              wedding trousseau boxes—build your own hamper or pick from six chef-curated editions.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/gift-hampers"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors"
              >
                <span>Shop Gift Hampers</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/bulk-orders"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-almond/60 text-almond text-sm font-semibold hover:bg-almond hover:text-brown transition-colors"
              >
                <span>Corporate &amp; Bulk Orders</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5 min-h-[280px] relative">
            <SafeImage
              src="/images/gift-box.jpg"
              alt="Artisan wrapped Golden Orchard gift hamper box with ribbon"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 6. Our Sourcing Teaser & Trust Stats */}
      <section className="bg-white border-y border-sage/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 aspect-[4/3] rounded-md overflow-hidden border border-sage/30">
            <SafeImage
              src="/images/orchard-trees.jpg"
              alt="Sunlit hillside almond orchard partner estate"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive">
              Traceable Provenance
            </p>
            <h2 className="font-serif text-3xl font-bold text-brown">
              From Harvest Grove to Your Pantry Table
            </h2>
            <p className="text-sm sm:text-base text-brown/80 leading-relaxed">
              We work directly with multi-generational orchard families and test every incoming lot
              for moisture stability, aflatoxin safety, and kernel grade before cold storage.
            </p>

            <div className="grid grid-cols-3 gap-4 py-4 border-y border-sage/35">
              <AnimatedCounter target={18400} suffix="+" label="Happy Households" />
              <AnimatedCounter target={28} label="Partner Orchards" />
              <AnimatedCounter target={99} suffix="%" label="Repeat Freshness Score" />
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/our-sourcing"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors"
              >
                <span>Explore Our Sourcing</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-sage text-brown text-sm font-semibold hover:border-olive transition-colors"
              >
                <span>Read Our Story</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive mb-1.5">
              Trusted Across India
            </p>
            <h2 className="font-serif text-3xl font-bold text-brown">Notes from Our Customers</h2>
          </div>
          <Link
            to="/reviews"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-olive hover:underline"
          >
            <span>Read All Reviews</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredTestimonials.map((rev) => (
            <div
              key={rev.id}
              className="bg-white border border-sage/35 rounded-md p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 text-almond fill-current" />
                  ))}
                </div>
                <h4 className="font-serif text-lg font-semibold text-brown mb-2">{rev.title}</h4>
                <p className="text-sm text-brown/80 leading-relaxed mb-4">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-sage/25 text-xs text-brown/70 flex items-center justify-between">
                <span className="font-semibold text-brown">
                  {rev.customerName} · {rev.city}
                </span>
                <span>{rev.productName}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Recipes & Pantry Journal Teaser */}
      <section className="bg-white/70 border-y border-sage/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive mb-1.5">
                The Orchard Journal
              </p>
              <h2 className="font-serif text-3xl font-bold text-brown">
                Recipes, Nutrition &amp; Storage Guides
              </h2>
            </div>
            <Link
              to="/recipes"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-olive hover:underline"
            >
              <BookOpen className="w-4 h-4" />
              <span>Read All Articles</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredRecipes.map((art) => (
              <Link
                key={art.id}
                to={`/recipes/${art.slug}`}
                className="group bg-white border border-sage/35 rounded-md overflow-hidden hover:border-almond transition-colors flex flex-col"
              >
                <div className="aspect-[4/3] bg-cream overflow-hidden">
                  <SafeImage
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs text-brown/65 mb-2 flex items-center gap-2">
                    <span className="font-semibold text-olive">{art.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.readTime}</span>
                  </div>
                  <h4 className="font-serif text-xl font-semibold text-brown group-hover:text-olive transition-colors mb-2">
                    {art.title}
                  </h4>
                  <p className="text-sm text-brown/75 line-clamp-2">{art.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Instagram-Inspired Community Gallery + Newsletter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="font-serif text-2xl font-bold text-brown">
                Inside the Golden Orchard Pantry
              </h3>
              <p className="text-sm text-brown/70">
                Daily rituals, morning bowls, and orchard harvest dispatches.
              </p>
            </div>
            <a
              href={SITE_CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-olive hover:underline"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow @goldenorchard</span>
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {galleryShots.map((shot, i) => (
              <div
                key={i}
                className="aspect-square rounded overflow-hidden border border-sage/30 bg-white"
              >
                <SafeImage
                  src={shot.src}
                  alt={shot.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter Welcome Card */}
        <div className="bg-white border border-almond/60 rounded-md p-8 sm:p-10 text-center max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive mb-2">
            First Harvest Welcome
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brown mb-2">
            Enjoy 10% Off Your First Orchard Order
          </h2>
          <p className="text-sm text-brown/75 max-w-lg mx-auto mb-6">
            Join our harvest dispatch list for fresh crop arrivals, pantry recipes, and seasonal
            festive previews.
          </p>

          {newsletterJoined ? (
            <div className="inline-block bg-cream border border-almond rounded px-6 py-3 text-sm text-brown">
              Thank you for joining! Apply code <strong className="font-bold">ORCHARD10</strong> at
              checkout.
            </div>
          ) : (
            <form
              onSubmit={handleNewsletter}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address for 10% discount"
                className="flex-1 bg-cream border border-sage/60 rounded px-4 py-2.5 text-sm text-brown placeholder:text-brown/50"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover transition-colors cursor-pointer whitespace-nowrap"
              >
                Unlock 10% Off
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
};
