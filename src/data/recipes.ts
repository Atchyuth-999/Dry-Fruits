import { RecipeArticle } from '../types/store';

export const RECIPES_AND_GUIDES: RecipeArticle[] = [
  {
    id: 'art-1',
    slug: 'soaked-mamra-almonds-morning-ritual',
    title: 'Why Soaking Kashmiri Mamra Almonds Unlocks Better Digestion',
    type: 'Nutrition',
    readTime: '4 min read',
    publishedDate: 'November 2026',
    excerpt:
      'Discover what happens inside the almond kernel overnight—from enzyme activation and softer skins to gentler morning nutrient absorption.',
    image: '/images/almonds-bowl.jpg',
    bodyParagraphs: [
      'For generations across Indian households, peeling and eating four to six soaked almonds each morning has been a quiet daily ritual. Modern nutritional science explains why this simple habit works so well: the thin brown almond skin contains tannins and phytic acid designed by nature to protect the seed until rain arrives.',
      'Soaking raw Mamra or Nonpareil almonds in filtered room-temperature water for 8 to 10 hours softens the peel so it slips off cleanly, reducing astringency and making fat-soluble Vitamin E, magnesium, and almond polyphenols easier for the gut to absorb.',
      'Because Kashmiri Mamra almonds carry roughly 40% more natural oil than standard irrigated varieties, soaking gives them a remarkably creamy, butter-soft snap rather than a watery bite.',
    ],
    ingredientsOrChecklist: [
      '6–8 raw Kashmiri Mamra or California Nonpareil almonds',
      '1/2 cup filtered water at room temperature',
      'Soak overnight (8–10 hours) in a glass bowl, covered',
      'Drain, rinse once, slip off the softened brown peel, and enjoy fresh',
    ],
    relatedProductIds: ['go-alm-01', 'go-alm-02'],
  },
  {
    id: 'art-2',
    slug: 'no-bake-medjool-walnut-cacao-truffles',
    title: '15-Minute Medjool Date, Kashmiri Walnut & Cardamom Energy Bites',
    type: 'Recipe',
    readTime: '5 min read',
    publishedDate: 'November 2026',
    excerpt:
      'Silky Jumbo Medjool dates blended with crisp toasted walnut halves, green cardamom, and pumpkin seeds for clean afternoon sweetness.',
    image: '/images/recipe-bowl.jpg',
    bodyParagraphs: [
      'When afternoon fatigue hits, refined biscuits offer a brief spike followed by a crash. By pairing naturally caramel-soft Medjool dates with Omega-3-rich Kashmiri walnut halves, you slow down sugar release while creating a truffle-like bite.',
      'Lightly dry-toast the walnut halves in a cast-iron skillet for 3 minutes before pulsing in a food processor—this releases warm nutty aroma without scorching delicate oils.',
      'Roll into 12 bite-sized truffles, coat lightly in crushed emerald pistachio kernels or raw chia seeds, and keep chilled in a glass jar for up to two weeks.',
    ],
    ingredientsOrChecklist: [
      '12 pitted Royal Jumbo Medjool dates',
      '1 cup Kashmiri Snow-White Walnut Halves (lightly toasted)',
      '1/4 cup AAA Green Pumpkin Seeds',
      '1/2 tsp freshly crushed green cardamom',
      'Pinch of flaky sea salt & crushed pistachios for rolling',
    ],
    relatedProductIds: ['go-dat-01', 'go-wal-01', 'go-pis-02'],
  },
  {
    id: 'art-3',
    slug: 'monsoon-storage-guide-for-nuts-and-dates',
    title: 'The Pantry Keeper’s Guide: Keeping Nuts Crisp Through Indian Summers & Monsoons',
    type: 'Storage',
    readTime: '4 min read',
    publishedDate: 'October 2026',
    excerpt:
      'Heat, humidity, and light are the three enemies of fresh nuts. Learn exact jar temperatures, freezer rules, and shelf-life timelines.',
    image: '/images/nuts-table-2.jpg',
    bodyParagraphs: [
      'Dry fruits taste wonderfully stable, yet tree nuts and seeds hold delicate unsaturated fats that slowly oxidise when stored near stove steam or sunny windowsills. In coastal humidity, walnuts and cashews can lose their crisp snap in under two weeks if left in unsealed bags.',
      'The single easiest upgrade is moving opened nuts into airtight, wide-mouth glass jars with silicone gaskets and tucking them onto the middle shelf of your refrigerator. Cold temperatures pause oil oxidation and keep natural pantry pests away without preservatives.',
      'Soft Medjool and Ajwa dates behave slightly differently: store them airtight in the fridge to prevent drying out, and let them sit at room temperature for 10 minutes before serving for velvet softness.',
    ],
    ingredientsOrChecklist: [
      'Keep raw almonds & cashews in airtight glass jars below 15°C',
      'Always refrigerate shelled walnuts immediately after opening',
      'Keep jars away from stove steam, dishwashers, and sunny counters',
      'Use clean dry spoons—never wet fingers—when scooping from bulk jars',
    ],
    relatedProductIds: ['go-wal-01', 'go-cas-01', 'go-dat-01'],
  },
  {
    id: 'art-4',
    slug: 'saffron-cashew-pistachio-morning-milk',
    title: 'Warm Saffron, Konkan Cashew & Pistachio Almond Milk',
    type: 'Recipe',
    readTime: '6 min read',
    publishedDate: 'October 2026',
    excerpt:
      'A restorative evening or winter morning cup blended from soaked almonds, creamy W180 cashews, cardamom, and emerald pistachios.',
    image: '/images/cashews-whole.jpg',
    bodyParagraphs: [
      'Blending soaked Konkan W180 cashews alongside peeled Nonpareil almonds creates a naturally velvety plant milk that needs no gums, thickeners, or refined sugar.',
      'Warm gently over a low flame—never bring to a rolling boil—with crushed green cardamom and a pinch of saffron, then finish with slivered emerald pistachios and chopped figs.',
    ],
    ingredientsOrChecklist: [
      '15 California Nonpareil Almonds (soaked & peeled)',
      '10 Konkan W180 King Cashews (soaked 2 hours)',
      '2 Soft Medjool Dates (for gentle sweetness)',
      '2 cups warm water, 2 cardamom pods & 2 tbsp crushed emerald pistachios',
    ],
    relatedProductIds: ['go-alm-02', 'go-cas-01', 'go-pis-02'],
  },
  {
    id: 'art-5',
    slug: 'omega-3-seeds-and-walnuts-for-daily-focus',
    title: 'Building a Daily Brain-Fuel Bowl: Walnuts, Chia & Pepitas Compared',
    type: 'Nutrition',
    readTime: '5 min read',
    publishedDate: 'September 2026',
    excerpt:
      'How combining plant ALA omega-3s from walnuts and chia with zinc-rich pumpkin seeds supports steady daily focus.',
    image: '/images/pumpkin-seeds.jpg',
    bodyParagraphs: [
      'Not all fats behave alike. Walnuts and organic chia seeds lead the plant world in alpha-linolenic acid (ALA), an essential omega-3 fatty acid your body cannot manufacture on its own.',
      'Pairing 4–5 Kashmiri walnut halves with one tablespoon each of chia seeds and raw pumpkin pepitas adds over 3 grams of ALA alongside 9 grams of complete plant protein and bioavailable zinc.',
    ],
    ingredientsOrChecklist: [
      '4–5 Kashmiri Snow-White Walnut Halves (2.5g ALA)',
      '1 tbsp Organic Raw Black Chia Seeds (2.4g ALA)',
      '2 tbsp AAA Green Pumpkin Seeds (Zinc & Magnesium)',
      'Handful of Ruby Dried Cranberries for Vitamin C & tart balance',
    ],
    relatedProductIds: ['go-wal-01', 'go-sed-01', 'go-sed-02', 'go-drf-03'],
  },
  {
    id: 'art-6',
    slug: 'how-to-spot-unbleached-natural-dried-fruits',
    title: 'Amber vs Neon Orange: How to Spot Naturally Sun-Dried Apricots & Figs',
    type: 'Storage',
    readTime: '4 min read',
    publishedDate: 'September 2026',
    excerpt:
      'Why true sun-dried apricots look deep russet-amber rather than bright neon orange—and why unbleached shells matter.',
    image: '/images/apricots-dried.jpg',
    bodyParagraphs: [
      'Many shoppers expect dried apricots to glow bright tangerine and pistachio shells to look stark snowy white. Yet both of those visual cues usually signal chemical processing—sulphur dioxide fumigation on apricots or peroxide bleaching on pistachios.',
      'At Golden Orchard, we embrace nature’s true harvest tones: warm amber-russet apricots, golden-beige ivory pistachio shells, and unglazed Kandahari raisins that taste unmistakably of the orchard.',
    ],
    ingredientsOrChecklist: [
      'Natural sun-dried apricots are deep amber-brown, never neon orange',
      'Unbleached pistachio shells are warm ivory-tan with light natural mottling',
      'Real sun-dried figs show fine natural sugar dusting rather than oily gloss',
    ],
    relatedProductIds: ['go-drf-02', 'go-drf-01', 'go-pis-01'],
  },
];

export function getArticleBySlug(slug: string): RecipeArticle | undefined {
  return RECIPES_AND_GUIDES.find((a) => a.slug === slug);
}
