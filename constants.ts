import { MenuCategory, Review, DishHighlight } from './types';

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Signature', href: '#signature' },
  { name: 'Menu', href: '#menu' },
  { name: 'Ambience', href: '#ambience' },
  { name: 'Events', href: '#events' },
  { name: 'Reserve', href: '#reserve', isPrimary: true },
];

export const HIGHLIGHTS: DishHighlight[] = [
  {
    id: '1',
    title: 'Wagyu A5 Tartare',
    description: 'Hand-cut Hokkaido beef, smoked egg yolk, truffle caviar, gold leaf.',
    image: 'https://picsum.photos/800/1000?random=1'
  },
  {
    id: '2',
    title: 'Blue Lobster Ravioli',
    description: 'Brittany blue lobster, saffron foam, fennel pollen, aged parmesan.',
    image: 'https://picsum.photos/800/1000?random=2'
  },
  {
    id: '3',
    title: 'Noir Chocolate Sphere',
    description: 'Valrhona dark chocolate, salted caramel core, warm hazelnut pour.',
    image: 'https://picsum.photos/800/1000?random=3'
  }
];

export const MENU_DATA: MenuCategory[] = [
  {
    title: 'Starters',
    items: [
      { id: 's1', name: 'Oysters Royale', description: 'Champagne foam, cucumber pearls', price: '$42' },
      { id: 's2', name: 'Foie Gras Terrine', description: 'Fig jam, brioche toast, cognac reduction', price: '$55' },
      { id: 's3', name: 'Scallop Carpaccio', description: 'Yuzu vinaigrette, chili threads, micro cilantro', price: '$38' },
    ]
  },
  {
    title: 'Mains',
    items: [
      { id: 'm1', name: 'Smoked Duck Breast', description: 'Cherry gastrique, parsnip purée, wild rice', price: '$85' },
      { id: 'm2', name: 'Chilean Sea Bass', description: 'Miso glaze, bok choy, ginger dashi', price: '$92' },
      { id: 'm3', name: 'Lamb Rack', description: 'Herb crust, ratatouille emulsion, rosemary jus', price: '$110' },
    ]
  },
  {
    title: 'Wine & Spirits',
    items: [
      { id: 'w1', name: 'Château Margaux 2015', description: 'Glass', price: '$120' },
      { id: 'w2', name: 'Dom Pérignon Vintage', description: 'Glass', price: '$95' },
      { id: 'w3', name: 'The Obsidian Martini', description: 'Black vodka, elderflower, blackberry smoke', price: '$35' },
    ]
  }
];

export const TESTIMONIALS: Review[] = [
  {
    id: 'r1',
    author: 'Eleanor Sterling',
    role: 'Michelin Guide',
    quote: "A culinary performance that transcends mere dining. The attention to detail is nothing short of obsessive."
  },
  {
    id: 'r2',
    author: 'Marcus Thorne',
    role: 'Luxury Lifestyle Magazine',
    quote: "Obsidian & Ivory defines modern opulence. Dark, moody, and utterly delicious."
  },
  {
    id: 'r3',
    author: 'Sarah Jenkins',
    role: 'Event Director',
    quote: "The private dining experience was seamless. Perfection from the first pour to the final bite."
  }
];