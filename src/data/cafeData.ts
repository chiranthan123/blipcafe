export const BRAND = {
  name: 'The Blip Cafe',
  category: 'Gaming Cafe',
  rating: '4.8',
  reviewCount: 157,
  spendingRange: '₹200–₹400 per person',
  phone: '080884 95950',
  phoneHref: 'tel:+918088495950',
  closingTime: '10:30 PM',
  address:
    '1st Floor, Palm Spring Layout, 10, Gubbalala Main Road, Gubbalala, Subramanyapura, Bengaluru, Karnataka 560109',
  shortAddress: 'Gubbalala Main Road, Subramanyapura, Bengaluru',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=The+Blip+Cafe+Palm+Spring+Layout+Gubbalala+Main+Road+Bengaluru+560109',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=The+Blip+Cafe+Gubbalala+Main+Road+Bengaluru+560109&output=embed',
  instagramPlaceholderUrl: 'https://www.instagram.com/',
  services: [
    'PlayStation 4 Gaming',
    'PlayStation 5 Gaming',
    'Racing Simulators',
    'Food & Beverages',
    'Dine-in',
    'Takeaway',
  ],
} as const;

export interface ExperienceCardItem {
  id: string;
  number: string;
  title: string;
  description: string;
  tag: string;
  image: string;
  imageAlt: string;
  accent: 'purple' | 'orange';
}

export const EXPERIENCE_CARDS: ExperienceCardItem[] = [
  {
    id: 'console-gaming',
    number: '01',
    title: 'Console Gaming',
    description: 'Enjoy gaming sessions with PlayStation 4 and PlayStation 5.',
    tag: 'PS4 & PS5',
    image: '/images/exp-console.jpg',
    imageAlt: 'Concept visual of PlayStation 4 and PlayStation 5 controllers on a dark slate gaming table',
    accent: 'purple',
  },
  {
    id: 'racing-simulator',
    number: '02',
    title: 'Racing Simulator',
    description: 'Experience racing in an immersive simulator environment.',
    tag: 'Sim Cockpit',
    image: '/images/exp-racing.jpg',
    imageAlt: 'Concept visual of an immersive racing simulator cockpit with bucket seat and curved screen',
    accent: 'orange',
  },
  {
    id: 'food-drinks',
    number: '03',
    title: 'Food & Drinks',
    description: 'Enjoy snacks, sandwiches, wraps, fries and refreshing mocktails.',
    tag: 'Dine-in & Takeaway',
    image: '/images/exp-food.jpg',
    imageAlt: 'Concept visual of wraps, grilled sandwiches, fries, and craft mocktails on a dark cafe table',
    accent: 'orange',
  },
  {
    id: 'hangout-zone',
    number: '04',
    title: 'Hangout Zone',
    description: 'Relax, connect and spend quality time with friends.',
    tag: 'Social Lounge',
    image: '/images/exp-hangout.jpg',
    imageAlt: 'Concept visual of a cozy dark-toned lounge seating booth with warm ambient lighting',
    accent: 'purple',
  },
];

export interface GamingZonePanel {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  accent: 'purple' | 'orange';
}

export const GAMING_ZONES: GamingZonePanel[] = [
  {
    id: 'ps5',
    eyebrow: 'Current-Gen Console',
    title: 'PlayStation 5',
    description:
      'Step into crisp, responsive console gaming on PlayStation 5 setups designed for solo runs or couch multiplayer with your crew.',
    highlights: ['DualSense Wireless Play', 'Lounge Seating', 'Dine-in Friendly'],
    image: '/images/hero-lounge.jpg',
    imageAlt: 'Concept visual of a PlayStation 5 gaming lounge station with ambient lighting',
    accent: 'purple',
  },
  {
    id: 'ps4',
    eyebrow: 'Classic Fan Favorite',
    title: 'PlayStation 4',
    description:
      'Jump straight into laid-back multiplayer sessions on reliable PlayStation 4 stations built for casual hangouts and friendly rivalries.',
    highlights: ['Couch Multiplayer', 'Casual & Group Friendly', 'Comfortable Setup'],
    image: '/images/exp-console.jpg',
    imageAlt: 'Concept visual of PlayStation console controllers ready for multiplayer',
    accent: 'purple',
  },
  {
    id: 'racing-sim',
    eyebrow: 'Immersive Cockpit',
    title: 'Racing Simulators',
    description:
      'Take the wheel in dedicated racing simulator rigs with bucket seating, steering feedback, and pedal control for a true track-day feel.',
    highlights: ['Dedicated Rig Seating', 'Wheel & Pedal Controls', 'Immersive Display'],
    image: '/images/exp-racing.jpg',
    imageAlt: 'Concept visual of a dedicated racing simulator rig in a dark gaming room',
    accent: 'orange',
  },
];

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'chipotle-paneer-wrap',
    name: 'Chipotle Paneer Wrap',
    category: 'Cafe Favorite',
    description:
      'A guest favorite at The Blip Cafe — warm, smoky, and satisfying for mid-session fueling.',
    image: '/images/food-wrap.jpg',
    imageAlt: 'Illustrative food photograph of a grilled Chipotle Paneer Wrap on dark slate',
    featured: true,
  },
  {
    id: 'sandwiches',
    name: 'Sandwiches',
    category: 'Freshly Prepared',
    description:
      'Toasted cafe-style sandwiches crafted for easy sharing between rounds, available for dine-in and takeaway.',
    image: '/images/food-sandwich.jpg',
    imageAlt: 'Illustrative food photograph of a toasted cafe sandwich on dark stoneware',
  },
  {
    id: 'fries',
    name: 'Fries',
    category: 'Crisp Sides',
    description:
      'Golden, crispy fries served hot — the classic table companion for group gaming sessions.',
    image: '/images/food-fries.jpg',
    imageAlt: 'Illustrative food photograph of crispy golden fries in a black basket',
  },
  {
    id: 'mocktails',
    name: 'Mocktails',
    category: 'Craft Beverages',
    description:
      'Chilled, refreshing mocktails mixed to keep the energy up while you unwind with friends.',
    image: '/images/food-mocktail.jpg',
    imageAlt: 'Illustrative photograph of two vibrant chilled mocktails on a dark counter',
  },
];

export type GalleryCategory = 'All' | 'Gaming' | 'Racing' | 'Food & Drinks' | 'Cafe Atmosphere';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  aspect: 'wide' | 'tall' | 'square';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-lounge',
    title: 'Main Console Lounge',
    category: 'Cafe Atmosphere',
    caption: 'Illustrative concept visual — plush lounge seating with ambient RGB lighting.',
    image: '/images/hero-lounge.jpg',
    aspect: 'wide',
  },
  {
    id: 'gal-controllers',
    title: 'PS4 & PS5 Stations',
    category: 'Gaming',
    caption: 'Illustrative concept visual — DualSense and DualShock console setups.',
    image: '/images/exp-console.jpg',
    aspect: 'square',
  },
  {
    id: 'gal-racing',
    title: 'Sim Racing Cockpit',
    category: 'Racing',
    caption: 'Illustrative concept visual — dedicated racing simulator rig.',
    image: '/images/exp-racing.jpg',
    aspect: 'tall',
  },
  {
    id: 'gal-wrap',
    title: 'Chipotle Paneer Wrap',
    category: 'Food & Drinks',
    caption: 'Illustrative stock visual — signature cafe wrap highlight.',
    image: '/images/food-wrap.jpg',
    aspect: 'square',
  },
  {
    id: 'gal-mocktails',
    title: 'Signature Mocktails',
    category: 'Food & Drinks',
    caption: 'Illustrative stock visual — refreshing chilled mocktails.',
    image: '/images/food-mocktail.jpg',
    aspect: 'square',
  },
  {
    id: 'gal-hangout',
    title: 'Social Booths',
    category: 'Cafe Atmosphere',
    caption: 'Illustrative concept visual — cozy hangout seating for friends.',
    image: '/images/exp-hangout.jpg',
    aspect: 'wide',
  },
  {
    id: 'gal-spread',
    title: 'Table Spread',
    category: 'Food & Drinks',
    caption: 'Illustrative stock visual — wraps, sandwiches, fries, and drinks.',
    image: '/images/exp-food.jpg',
    aspect: 'square',
  },
  {
    id: 'gal-fries',
    title: 'Crispy Fries',
    category: 'Food & Drinks',
    caption: 'Illustrative stock visual — hot fries for the table.',
    image: '/images/food-fries.jpg',
    aspect: 'square',
  },
];

export interface ReviewTheme {
  id: string;
  label: string;
  summary: string;
  highlightTag: string;
}

export const REVIEW_THEMES: ReviewTheme[] = [
  {
    id: 'review-1',
    label: 'Verified Google Review Theme (Paraphrased)',
    summary:
      'Customers appreciate the availability of PS4 and PS5 and reasonable prices.',
    highlightTag: 'PS4 & PS5 • Great Value',
  },
  {
    id: 'review-2',
    label: 'Verified Google Review Theme (Paraphrased)',
    summary:
      'Customers enjoy the cozy gaming environment and Chipotle Paneer Wrap.',
    highlightTag: 'Cozy Vibe • Chipotle Paneer Wrap',
  },
  {
    id: 'review-3',
    label: 'Verified Google Review Theme (Paraphrased)',
    summary:
      'Customers appreciate the gaming experience and friendly atmosphere.',
    highlightTag: 'Gaming Experience • Friendly Staff',
  },
];
