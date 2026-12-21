import { Hamper } from '../types/store';

export const HAMPERS: Hamper[] = [
  {
    id: 'hamper-diwali-royal',
    slug: 'royal-diwali-harvest-chest',
    name: 'The Royal Orchard Harvest Chest',
    occasion: 'Diwali',
    tagline: 'Four linen-lined glass jars of Mamra almonds, W180 cashews, Kerman pistachios & Medjool dates.',
    price: 2890,
    mrp: 3350,
    weightLabel: '1 kg Assortment (4 x 250g)',
    image: '/images/gift-box.jpg',
    contents: [
      'Kashmiri Mamra Royal Almonds (250g)',
      'Konkan W180 King Whole Cashews (250g)',
      'Kerman Roasted & Salted Pistachios (250g)',
      'Royal Jumbo Medjool Dates (250g)',
      'Engraved Brass Tasting Spoon & Greeting Card',
    ],
    badge: 'Most Gifted',
  },
  {
    id: 'hamper-eid-oasis',
    slug: 'al-ula-oasis-date-nut-casket',
    name: 'Al-Ula Oasis Date & Nut Casket',
    occasion: 'Eid',
    tagline: 'Velvet-wrapped wooden keepsake box curated with Ajwa dates, Jumbo Medjool, pistachios & figs.',
    price: 2450,
    mrp: 2790,
    weightLabel: '1 kg Assortment (4 x 250g)',
    image: '/images/tea-dates-nuts.jpg',
    contents: [
      'Al-Ula Heritage Ajwa Dates (250g)',
      'Royal Jumbo Medjool Dates (250g)',
      'Emerald Raw Pistachio Kernels (250g)',
      'Sun-Dried Smyrna Anjeer Figs (250g)',
      'Botanical Wax-Sealed Eid Card',
    ],
    badge: 'Festive Edition',
  },
  {
    id: 'hamper-christmas-hearth',
    slug: 'winter-hearth-nut-berry-box',
    name: 'Winter Hearth Nut & Berry Box',
    occasion: 'Christmas',
    tagline: 'Warm spiced roasted cashews, cranberries, walnut halves & pink-salt almonds for cosy gatherings.',
    price: 1990,
    mrp: 2290,
    weightLabel: '1 kg Assortment (4 x 250g)',
    image: '/images/nuts-table-hero.jpg',
    contents: [
      'Slow-Roasted Pink Salt Almonds (250g)',
      'Tellicherry Pepper Roasted Cashews (250g)',
      'Kashmiri Snow-White Walnut Halves (250g)',
      'Ruby Whole Dried Cranberries (250g)',
      'Hand-Tied Olive Ribbon Gift Wrap',
    ],
  },
  {
    id: 'hamper-wedding-trousseau',
    slug: 'saffron-grove-wedding-trousseau-tray',
    name: 'Heritage Wedding Trousseau Box',
    occasion: 'Weddings',
    tagline: 'An heirloom-style six-jar curation crafted for wedding invitations and family milestones.',
    price: 3650,
    mrp: 4190,
    weightLabel: '1.5 kg Assortment (6 x 250g)',
    image: '/images/mixed-nuts-assortment.jpg',
    contents: [
      'Kashmiri Mamra Royal Almonds (250g)',
      'Konkan W180 King Whole Cashews (250g)',
      'Kerman Roasted Pistachios (250g)',
      'Kashmiri Snow-White Walnuts (250g)',
      'Kandahari Golden Kishmish (250g)',
      'Royal Jumbo Medjool Dates (250g)',
    ],
    badge: 'Bespoke Option',
  },
  {
    id: 'hamper-corporate-executive',
    slug: 'executive-orchard-desk-tin-duo',
    name: 'Executive Orchard Desk Set',
    occasion: 'Corporate Gifts',
    tagline: 'Sleek matte-olive keepsake box with daily trail mix and roasted almonds—custom logo sleeves available.',
    price: 1290,
    mrp: 1490,
    weightLabel: '500g Duo (2 x 250g)',
    image: '/images/mixed-nuts-bowl.jpg',
    contents: [
      'Orchard Harvest Daily Nut & Berry Mix (250g)',
      'Slow-Roasted Pink Salt Almonds (250g)',
      'Matte Olive Keepsake Box with Card Insert',
    ],
  },
  {
    id: 'hamper-wellness-recovery',
    slug: 'nourishing-wellness-recovery-box',
    name: 'Nourishing Wellness & Care Hamper',
    occasion: 'Get Well Soon',
    tagline: 'Gentle, unsalted, nutrient-dense raw nuts, soft figs, and seed goodness to wish a speedy recovery.',
    price: 1850,
    mrp: 2150,
    weightLabel: '1 kg Assortment (4 x 250g)',
    image: '/images/mixed-nuts-hero.jpg',
    contents: [
      'California Nonpareil Whole Almonds (250g)',
      'Kashmiri Snow-White Walnut Halves (250g)',
      'Sun-Dried Smyrna Anjeer Figs (250g)',
      'AAA Green Pumpkin Seeds (250g)',
      'Handwritten Wellness Note Card',
    ],
  },
];

export interface CustomBoxSize {
  id: string;
  name: string;
  slotCount: number;
  baseBoxFee: number;
  description: string;
}

export const CUSTOM_BOX_SIZES: CustomBoxSize[] = [
  {
    id: 'box-duo',
    name: 'Petite Duo Box',
    slotCount: 2,
    baseBoxFee: 150,
    description: '2 x 250g jars in a linen-finish olive gift box with ribbon.',
  },
  {
    id: 'box-quartet',
    name: 'Heritage Quartet Box',
    slotCount: 4,
    baseBoxFee: 220,
    description: '4 x 250g jars arranged in a structured keepsake box.',
  },
  {
    id: 'box-grand',
    name: 'Grand Orchard Chest',
    slotCount: 6,
    baseBoxFee: 320,
    description: '6 x 250g jars in our signature two-tier presentation chest.',
  },
];
