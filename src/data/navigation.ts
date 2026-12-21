export interface NavItem {
  label: string;
  to: string;
  dropdown?: {
    title: string;
    links: { label: string; to: string; subtitle?: string }[];
  };
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'Shop All', to: '/shop' },
  {
    label: 'Almonds',
    to: '/category/almonds',
    dropdown: {
      title: 'Almond Harvest',
      links: [
        { label: 'Kashmiri Mamra Royal Almonds', to: '/product/kashmiri-mamra-almonds', subtitle: 'Oil-rich heritage kernels' },
        { label: 'California Nonpareil Whole', to: '/product/california-nonpareil-almonds', subtitle: 'Crisp everyday grade' },
        { label: 'Slow-Roasted Pink Salt', to: '/product/slow-roasted-himalayan-salt-almonds', subtitle: 'Dry-roasted, zero oil' },
        { label: 'View All Almonds', to: '/category/almonds' },
      ],
    },
  },
  {
    label: 'Cashews',
    to: '/category/cashews',
    dropdown: {
      title: 'Coastal Cashews',
      links: [
        { label: 'Konkan W180 King Whole', to: '/product/konkan-w180-king-cashews', subtitle: 'Jumbo ivory whole grade' },
        { label: 'Tellicherry Pepper Roasted', to: '/product/malabar-black-pepper-cashews', subtitle: 'Small-batch spiced crunch' },
        { label: 'View All Cashews', to: '/category/cashews' },
      ],
    },
  },
  {
    label: 'Pistachios',
    to: '/category/pistachios',
    dropdown: {
      title: 'Pistachio Groves',
      links: [
        { label: 'Kerman Roasted & Salted', to: '/product/iranian-roasted-salted-pistachios', subtitle: 'Naturally split shells' },
        { label: 'Emerald Raw Kernels', to: '/product/unsalted-raw-pistachio-kernels', subtitle: 'Unshelled culinary grade' },
        { label: 'View All Pistachios', to: '/category/pistachios' },
      ],
    },
  },
  {
    label: 'Walnuts',
    to: '/category/walnuts',
    dropdown: {
      title: 'Kashmiri Walnuts',
      links: [
        { label: 'Snow-White Walnut Halves', to: '/product/kashmiri-snow-white-walnut-halves', subtitle: 'Omega-3 butterfly halves' },
        { label: 'Kagzi Paper-Shell Whole', to: '/product/kashmiri-kagzi-inshell-walnuts', subtitle: 'Thin-shelled whole akhrot' },
        { label: 'View All Walnuts', to: '/category/walnuts' },
      ],
    },
  },
  {
    label: 'Dates',
    to: '/category/dates',
    dropdown: {
      title: 'Oasis Dates',
      links: [
        { label: 'Royal Jumbo Medjool', to: '/product/royal-jumbo-medjool-dates', subtitle: 'Velvety caramel texture' },
        { label: 'Al-Ula Heritage Ajwa', to: '/product/madinah-ajwa-soft-dates', subtitle: 'Unpolished dark dates' },
        { label: 'View All Dates', to: '/category/dates' },
      ],
    },
  },
  {
    label: 'Dried Fruits',
    to: '/category/dried-fruits',
    dropdown: {
      title: 'Sun-Dried Fruits',
      links: [
        { label: 'Smyrna Anjeer (Figs)', to: '/product/turkish-sun-dried-anjeer-figs' },
        { label: 'Malatya Dried Apricots', to: '/product/malatya-sun-dried-apricots' },
        { label: 'Ruby Whole Cranberries', to: '/product/ruby-whole-dried-cranberries' },
        { label: 'Afghan Golden Kishmish', to: '/product/afghan-golden-green-raisins' },
        { label: 'Trail Mixes & Blends', to: '/category/trail-mixes' },
      ],
    },
  },
  { label: 'Seeds', to: '/category/seeds' },
  { label: 'Gift Hampers', to: '/gift-hampers' },
  { label: 'Bulk Orders', to: '/bulk-orders' },
  { label: 'Our Sourcing', to: '/our-sourcing' },
  { label: 'Recipes & Blog', to: '/recipes' },
  { label: 'Contact Us', to: '/contact' },
];
