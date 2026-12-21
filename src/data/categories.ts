import { CategoryInfo } from '../types/store';

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'almonds',
    name: 'Almonds',
    shortTagline: 'Kashmiri Mamra & California Nonpareil',
    editorialIntro:
      'From oil-rich, hand-cracked Kashmiri Mamra kernels grown in high-altitude orchards to crisp, golden California Nonpareil almonds, our almond collection is sorted by kernel size and cold-stored until dispatch.',
    originNote: 'Pampore & Pulwama (Kashmir), Central Valley (California)',
    healthHighlights: [
      'Natural source of Vitamin E & antioxidant polyphenols',
      'Rich in plant protein (21g per 100g) and magnesium',
      'Cold-stored below 10°C to preserve delicate almond oils',
    ],
    image: '/images/almonds-bowl.jpg',
  },
  {
    slug: 'cashews',
    name: 'Cashews',
    shortTagline: 'Konkan W180 King Whole & Slow-Roasted',
    editorialIntro:
      'Harvested along India’s sunlit Konkan and Malabar coasts, our W180 and W240 whole cashews are prized for their ivory colour, sweet butteriness, and zero-oil slow roasting.',
    originNote: 'Ratnagiri & Sindhudurg (Konkan), Kollam (Kerala)',
    healthHighlights: [
      'Naturally creamy monounsaturated fatty acids',
      'Essential copper, zinc, and dietary magnesium',
      'Drum-roasted in small batches without palm or seed oils',
    ],
    image: '/images/cashews-whole.jpg',
  },
  {
    slug: 'pistachios',
    name: 'Pistachios',
    shortTagline: 'Naturally Split Roasted & Emerald Kernels',
    editorialIntro:
      'Selected for naturally opened shells and vibrant emerald-green kernels, our pistachios deliver a crisp, aromatic snap whether lightly kissed with sea salt or left completely raw.',
    originNote: 'Kerman Highlands & Gaziantep Partner Estates',
    healthHighlights: [
      'Highest potassium & Vitamin B6 among tree nuts',
      'Rich in eye-supporting lutein and zeaxanthin',
      'Unbleached, naturally ivory shells—zero chemical whitening',
    ],
    image: '/images/pistachios-closeup.jpg',
  },
  {
    slug: 'walnuts',
    name: 'Walnuts',
    shortTagline: 'Kashmiri Snow-White Halves & In-Shell',
    editorialIntro:
      'Foraged from legacy walnut groves across Kashmir’s snow-fed valleys, our light-amber and snow-white halves offer delicate crunch without the bitterness of stale, heat-damaged nuts.',
    originNote: 'Anantnag & Kupwara (Jammu & Kashmir)',
    healthHighlights: [
      'Richest tree-nut source of plant Omega-3 (ALA)',
      'Supports cognitive clarity and cardiovascular balance',
      'Vacuum-sealed immediately after artisanal shelling',
    ],
    image: '/images/walnuts-whole.jpg',
  },
  {
    slug: 'dates',
    name: 'Dates',
    shortTagline: 'Jumbo Medjool, Ajwa & Kimia Soft Dates',
    editorialIntro:
      'Sun-ripened on the palm and never coated in glucose syrup, our Medjool, Ajwa, and Mabroom dates deliver natural caramel depth, supple flesh, and wholesome unrefined sweetness.',
    originNote: 'Al-Ula Oasis & Jordan Valley Groves',
    healthHighlights: [
      '100% pure fruit sweetness—zero added sugar or syrup',
      'Abundant natural potassium, iron, and soluble fibre',
      'Climate-controlled transit from oasis harvest to your pantry',
    ],
    image: '/images/dates-medjool.jpg',
  },
  {
    slug: 'dried-fruits',
    name: 'Dried Fruits',
    shortTagline: 'Sun-Dried Figs, Apricots, Cranberries & Raisins',
    editorialIntro:
      'Plump Turkish Smyrna figs, ruby cranberries, apricot halves, and sweet Afghan sun-dried raisins—carefully dehydrated to retain true fruit tang without artificial dyes or glazing agents.',
    originNote: 'Izmir & Malatya (Turkey), Kandahar, Himachal Orchards',
    healthHighlights: [
      'Zero sulphur-dioxide bleaching on our natural range',
      'Concentrated dietary fibre and prebiotic fruit minerals',
      'Ideal for morning porridge, baking, and snacking',
    ],
    image: '/images/figs-dried.jpg',
  },
  {
    slug: 'seeds',
    name: 'Seeds',
    shortTagline: 'AAA Pumpkin Pepitas, Chia & Flax',
    editorialIntro:
      'Triple-cleaned, stone-free superseeds packed with plant omega-3s, zinc, and crunch. Stir into yoghurt bowls, blend into smoothies, or toast lightly for salads and artisan loaves.',
    originNote: 'Rajasthan, Madhya Pradesh & Andean Partner Farms',
    healthHighlights: [
      'Rich in plant-based zinc, iron, and soluble mucilage fibre',
      'Raw, unroasted, and double-sieved for 99.9% purity',
      'Resealable UV-barrier pouches preserve crunch for months',
    ],
    image: '/images/pumpkin-seeds.jpg',
  },
  {
    slug: 'trail-mixes',
    name: 'Trail Mixes',
    shortTagline: 'Chef-Balanced Nut, Berry & Seed Blends',
    editorialIntro:
      'Thoughtfully proportioned blends of roasted nuts, tart berries, and crisp seeds crafted in small weekly batches—built for clean desk snacking, morning hikes, and travel.',
    originNote: 'Crafted Fresh at Golden Orchard Roastery, India',
    healthHighlights: [
      'Balanced macronutrients: slow carbs, healthy fats & protein',
      'No refined sugar coatings, no hydrogenated oils',
      'Portioned fresh weekly for peak crispness in every bite',
    ],
    image: '/images/mixed-nuts-hero.jpg',
  },
];

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug);
}
