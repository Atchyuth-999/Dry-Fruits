import React from 'react';
import { Link } from 'react-router-dom';
import { Award, HeartHandshake, Leaf, ShieldCheck, ArrowRight } from 'lucide-react';
import { SafeImage } from '../../components/SafeImage/SafeImage';
import { SeoHead } from '../../components/SeoHead/SeoHead';

export const AboutPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="About Golden Orchard — Our Story & Quality Philosophy"
        description="Learn how Golden Orchard began with a mission to bring single-origin, unbleached dry fruits and nuts straight from partner orchards to Indian homes."
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'About Us', url: '/about' },
        ]}
      />

      <section className="bg-white border-b border-sage/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              Our Heritage &amp; Philosophy
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brown">
              Crafted Around One Simple Rule: Respect the Harvest
            </h1>
            <p className="text-sm sm:text-base text-brown/80 leading-relaxed">
              Golden Orchard was founded to solve a quiet frustration shared by every Indian
              household: dry fruits sold in bright retail bags often sit in warm wholesale markets
              for months, losing aroma, oil richness, and crispness long before they reach your
              kitchen jar.
            </p>
          </div>
          <div className="lg:col-span-5 aspect-[4/3] rounded-md overflow-hidden border border-sage/35">
            <SafeImage
              src="/images/tea-dates-nuts.jpg"
              alt="Traditional tray of fresh walnuts, dates, raisins, and tea"
              eager
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-5">
          <h2 className="font-serif text-3xl font-bold text-brown">The Founder&apos;s Journey</h2>
          <p className="text-sm sm:text-base text-brown/80 leading-relaxed">
            Growing up with family ties to wholesale spice and orchard produce trading, our
            founders noticed a sharp contrast between freshly shelled walnuts tasted in Anantnag
            and the dark, papery halves stocked in city stores six months later.
          </p>
          <p className="text-sm sm:text-base text-brown/80 leading-relaxed">
            In 2021, we built our first temperature-controlled cold room and small-batch ceramic
            drum roastery with one commitment: purchase single-origin crops directly after harvest,
            store them cold, never bleach shells or sulphur-treat apricots, and pack retail pouches
            within days of dispatch.
          </p>
          <p className="text-sm sm:text-base text-brown/80 leading-relaxed">
            Today, more than 18,400 households and hospitality kitchens trust Golden Orchard for
            morning soaked almonds, festive gifting, and wholesome daily snacking.
          </p>
        </div>

        <div className="lg:col-span-5 bg-white border border-sage/40 rounded-md p-6 sm:p-8 space-y-5 h-fit">
          <h3 className="font-serif text-2xl font-bold text-brown">
            Standards &amp; Certifications
          </h3>
          <ul className="space-y-4 text-sm text-brown/80">
            <li className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-olive shrink-0 mt-0.5" />
              <div>
                <strong className="block text-brown">FSSAI Licensed Packing Facility</strong>
                <span>Strict hygienic grading, cold storage, and allergen separation logs.</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Award className="w-5 h-5 text-olive shrink-0 mt-0.5" />
              <div>
                <strong className="block text-brown">HACCP &amp; ISO 22000 Protocols</strong>
                <span>Batch-level traceability from orchard lot number to delivery pouch.</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Leaf className="w-5 h-5 text-olive shrink-0 mt-0.5" />
              <div>
                <strong className="block text-brown">Zero Bleaching or Artificial Glaze</strong>
                <span>Natural ivory pistachio shells and sun-amber unsulphured fruits.</span>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <HeartHandshake className="w-5 h-5 text-olive shrink-0 mt-0.5" />
              <div>
                <strong className="block text-brown">Direct Grower Partnerships</strong>
                <span>Fair, transparent farm-gate pricing across 28 partner estates.</span>
              </div>
            </li>
          </ul>
          <div className="pt-2">
            <Link
              to="/our-sourcing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-olive hover:underline"
            >
              <span>Inspect Our 3-Stage Lab Testing</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
