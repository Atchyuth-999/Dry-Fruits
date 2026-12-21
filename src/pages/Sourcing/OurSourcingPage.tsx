import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, FlaskConical, ShieldCheck, Recycle, ArrowRight } from 'lucide-react';
import { SafeImage } from '../../components/SafeImage/SafeImage';
import { SeoHead } from '../../components/SeoHead/SeoHead';

const PARTNER_REGIONS = [
  {
    region: 'Pampore & Anantnag, Kashmir',
    crop: 'Mamra Almonds & Snow-White Walnuts',
    season: 'October – November Harvest',
    detail:
      'High-altitude snow-fed orchards harvested manually without chemical ripening agents, producing oil-dense almond kernels and clean butterfly walnut halves.',
  },
  {
    region: 'Sindhudurg & Ratnagiri, Konkan Coast',
    crop: 'W180 King Whole Cashews',
    season: 'March – May & November Curing',
    detail:
      'Coastal laterite orchards producing jumbo ivory cashew kernels, steam-separated and slow-cured to preserve delicate natural sweetness.',
  },
  {
    region: 'Kerman & Izmir Highlands',
    crop: 'Split Pistachios & Sun-Dried Smyrna Figs',
    season: 'September – October Harvest',
    detail:
      'Naturally tree-split pistachios and unsulphured Aegean figs sun-dried on elevated wooden racks—never bleached.',
  },
  {
    region: 'Jordan Valley & Al-Ula Oasis',
    crop: 'Jumbo Medjool & Ajwa Dates',
    season: 'August – October Harvest',
    detail:
      'Palm-ripened dates shipped inside refrigerated sea containers straight to our cold room—zero glucose syrup glazing.',
  },
];

export const OurSourcingPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Our Sourcing & 3-Stage Quality Testing | Golden Orchard"
        description="Trace every Golden Orchard harvest back to partner farms in Kashmir, Konkan, Kerman, and Jordan Valley—backed by moisture and aflatoxin lab checks."
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Our Sourcing', url: '/our-sourcing' },
        ]}
      />

      <section className="bg-white border-b border-sage/35">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
              Orchard-to-Pantry Traceability
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brown">
              Sourced Where Each Tree Thrives Best
            </h1>
            <p className="text-sm sm:text-base text-brown/80 leading-relaxed">
              Great dry fruits cannot be rushed in a warehouse. We partner directly with 28 orchard
              families and agricultural cooperatives across four signature growing belts, paying
              harvest-grade premiums so crops are picked at peak maturity.
            </p>
          </div>
          <div className="lg:col-span-6 aspect-[4/3] rounded-md overflow-hidden border border-sage/35">
            <SafeImage
              src="/images/orchard-trees.jpg"
              alt="Hillside partner almond orchard"
              eager
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Partner Regions Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-serif text-3xl font-bold text-brown mb-8">
          Our Partner Orchard Belts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PARTNER_REGIONS.map((item) => (
            <div
              key={item.region}
              className="bg-white border border-sage/40 rounded-md p-6 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-olive font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {item.region}
                </span>
                <span className="text-brown/65">{item.season}</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-brown">{item.crop}</h3>
              <p className="text-sm text-brown/80 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3-Stage Quality Testing */}
      <section className="bg-white border-y border-sage/35 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive mb-1">
              Food Safety Protocol
            </p>
            <h2 className="font-serif text-3xl font-bold text-brown">
              Every Lot Passes Three Rigorous Checks
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01. Moisture Calibration',
                icon: FlaskConical,
                desc: 'Digital halogen moisture analysis verifies each batch sits within its ideal window (under 5% for kernels, 18–22% for soft Medjool dates) to block mould without preservatives.',
              },
              {
                step: '02. Aflatoxin ELISA Screening',
                icon: ShieldCheck,
                desc: 'Independent NABL-accredited lab testing checks every incoming lot against strict FSSAI & EU aflatoxin limits before any kernel enters our roastery.',
              },
              {
                step: '03. Optical & Hand Sorting',
                icon: Recycle,
                desc: 'Laser colour sorters paired with trained human grading tables remove chipped shells, insect nibbles, and foreign stems for 99.9% clean yield.',
              },
            ].map((stage) => (
              <div key={stage.step} className="bg-cream/65 border border-sage/40 rounded-md p-6">
                <stage.icon className="w-6 h-6 text-olive mb-3" />
                <h3 className="font-serif text-xl font-bold text-brown mb-2">{stage.step}</h3>
                <p className="text-sm text-brown/80 leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability & Packaging */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 aspect-[4/3] rounded-md overflow-hidden border border-sage/35">
          <SafeImage
            src="/images/cashews-harvest.jpg"
            alt="Freshly harvested whole cashews"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-olive">
            Packaging &amp; Stewardship
          </p>
          <h2 className="font-serif text-3xl font-bold text-brown">
            Nitrogen-Flushed Freshness, Minimal Waste
          </h2>
          <p className="text-sm sm:text-base text-brown/80 leading-relaxed">
            Instead of soaking nuts in preservatives or lining shelves with year-old stock, we keep
            whole crops in cold rooms at 8°C and pack retail pouches weekly. Food-grade nitrogen
            displaces oxygen inside every pouch so natural oils stay sweet and crisp.
          </p>
          <p className="text-sm text-brown/80 leading-relaxed">
            Our shipping cartons use 100% recycled kraft corrugated board, and our keepsake gift
            chests are crafted for long-term home storage.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-olive text-white text-sm font-semibold hover:bg-olive-hover"
          >
            <span>Shop Fresh Harvests</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
};
