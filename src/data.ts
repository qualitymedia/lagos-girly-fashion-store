/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from './types';

export const LUXURY_PRODUCTS: Product[] = [
  {
    id: 'lg-001',
    name: 'Tiwa Silk Boubou & Scarf Set',
    price: 85000, // In Nigerian Naira
    oldPrice: 110000,
    rating: 4.9,
    reviewCount: 42,
    description: 'The ultimate "Rich Lagos Aunty" silhouette. Cut from ultra-premium lustrous raw silk, this divine Boubou is designed to catch the amber hour light of Lagos perfectly. Features asymmetric sleeve pleating and a hand-finished matching headscarf.',
    details: [
      '100% premium grade Mulberry Silk',
      'Accompanied by a 2-meter matching luxury hair-tie / wrap scarf',
      'Breathable, flows with air, high luxury texture index',
      'Handcrafted in Lekki, Lagos'
    ],
    material: 'Raw Mulberry Silk',
    sizes: ['Free Size (S-XXL)', 'Petite Free Size'],
    colors: ['Onyx Gold', 'Champagne Cream', 'Emerald Empress', 'Petal Pink'],
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Boubous & Coordinates',
    tags: ['HOT', 'BEST SELLER'],
    collection: 'women',
    inStock: true,
    reviews: [
      {
        id: 'rev-01',
        author: 'Sade A.',
        rating: 5,
        text: 'The silk feels absolutely heavy and expensive. Got endless compliments at the wedding in Ikoyi! Delivery was fast too.',
        date: '2026-05-10',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop'
      },
      {
        id: 'rev-02',
        author: 'Chioma O.',
        rating: 5,
        text: 'Lagos Girly does it again! The movement on this Boubou is unmatched. 10/10.',
        date: '2026-05-18'
      }
    ]
  },
  {
    id: 'lg-002',
    name: 'Alara Organza Tiered Dress',
    price: 65000,
    rating: 4.8,
    reviewCount: 29,
    description: 'An architectural marvel inspired by high-end luxury Nigerian couture. Features dramatic organza ruffles stitched with delicate gold metallic borders. A romantic, expensive, and hyper-feminine piece.',
    details: [
      'Premium triple-shield sheer crystal organza',
      'Invisible back-zip fastening',
      'Fully lined with buttery soft breathable satin',
      'Tulle underlay for structured dramatic volume'
    ],
    material: 'Premium Crystal Organza',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Rose Gold Cream', 'Ethereal White', 'Rich Cocoa'],
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Luxury Dresses',
    tags: ['TRENDING'],
    collection: 'women',
    inStock: true,
    reviews: [
      {
        id: 'rev-03',
        author: 'Tobi F.',
        rating: 5,
        text: 'This organza is top tier. Doesn’t itch at all. High-quality satin lining is so premium. Stunner!',
        date: '2026-04-29'
      }
    ]
  },
  {
    id: 'lg-003',
    name: 'Eko Glam Satin Culotte Set',
    price: 72000,
    oldPrice: 85000,
    rating: 4.7,
    reviewCount: 31,
    description: 'A modern, high-contrast coordinate styled for Sunday brunch, high-stakes Ikoyi meetings, and late dinner in Victoria Island. High-waisted wide leg trousers paired with an effortlessly draped asymmetric neck blazer.',
    details: [
      'Lustrous, heavy-weight fluid Satin fabric',
      'Deep functional tailored side pockets',
      'Adjustable internal waist-cinching ties',
      'Perfect styling for Zara & PLT crossover luxury'
    ],
    material: 'Heavy fluid Satin',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Champagne Gold', 'Classic Ivory', 'Saffron sunset'],
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Premium Coordinates',
    tags: ['BEST SELLER', 'NEW ARRIVAL'],
    collection: 'women',
    inStock: true,
    reviews: []
  },
  {
    id: 'lg-004',
    name: 'Adire Indigo Handcrafted Kimono',
    price: 95000,
    rating: 5.0,
    reviewCount: 54,
    description: 'An elite heritage piece, combining traditional Abeokuta indigo wax resistance dyeing techniques with a modern luxury Zara-style flow silhouette. Hand-stamped and dyed over several weeks.',
    details: [
      'Premium ethically sourced cotton canvas-silk weave',
      'Authentic hand-dyed Indigo Adire',
      'Detachable sash belt with dynamic brushed brass eyelets',
      'Dry clean recommended to preserve artisanal indigo richness'
    ],
    material: 'Adire Cotton-Silk Weave',
    sizes: ['Free Size'],
    colors: ['Deep Indigo Blue', 'Rust Auburn Gold'],
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Kimonos & Overcoats',
    tags: ['HOT', 'NEW ARRIVAL'],
    collection: 'women',
    inStock: true,
    reviews: [
      {
        id: 'rev-04',
        author: 'Kemi L.',
        rating: 5,
        text: 'A wearable piece of luxury African art. Literally looks like a million dollars. Absolutely flawless styling.',
        date: '2026-05-02'
      }
    ]
  },
  {
    id: 'lg-005',
    name: 'Lagos Boss Girl Oversized Suede Tote',
    price: 48000,
    rating: 4.9,
    reviewCount: 61,
    description: 'Sophisticated design meets grand capacity. Sized for your MacBook, makeup essentials, spare heels, and agenda. Accented with brushed 18k gold-plated corner brackets and raw hand-waxed seam detailing.',
    details: [
      'Rich premium heavy-weight microsuede lining & exterior',
      'Removable structured baseboard to retain shape',
      'Inside sleek zippered double security pockets and card slots',
      'Magnetic central brass buckle snap'
    ],
    material: 'Vegas Microsuede & Brass',
    sizes: ['Oversized standard'],
    colors: ['Gilded Beige', 'Sahara Tan', 'Noir Caviar'],
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Tote Bags',
    tags: ['BEST SELLER', 'TRENDING'],
    collection: 'totes',
    inStock: true,
    reviews: []
  },
  {
    id: 'lg-006',
    name: 'The Boujee Canvas Weekender Tote',
    price: 52000,
    rating: 4.8,
    reviewCount: 37,
    description: 'Perfect for weekend trips to Ilashe Private Beach or luxurious getaways. Designed with robust ecru white organic canvas, wrapped in luxury vegan tan leather handles and front embossed signature brand seal.',
    details: [
      'Extra thick water-resistant flax organic canvas',
      'Italian style premium vegan leather trim wraps',
      'Tarnish-proof robust gold metallic zippers',
      'Dual handle plus a comfortable wide cross-body strap'
    ],
    material: 'Artisanal Organic Canvas',
    sizes: ['Chic Medium', 'Luxe Grande'],
    colors: ['Beige Canvas & Tan', 'Beige Canvas & Gold'],
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Tote Bags',
    tags: ['HOT', 'NEW ARRIVAL'],
    collection: 'totes',
    inStock: true,
    reviews: []
  },
  {
    id: 'lg-007',
    name: 'Gidi Chic Croc Mini Handbag',
    price: 43000,
    oldPrice: 55000,
    rating: 4.9,
    reviewCount: 88,
    description: 'Stunning structure reflecting international Lagos fashion trends. Crocodile scale texture embossed into sleek leather, structured with gold handle arch and dainty luxury chain. Perfect for high-end events.',
    details: [
      '100% premium crocodile-style structured calfskin leather',
      'Scratch-resistant polished hardware links',
      'Top handle plus 120cm removable elegant chain strap',
      'Sized for iPhone Pro Max, card holder, and lip gloss'
    ],
    material: 'Embossed Crocodile Leather',
    sizes: ['Mini Essential'],
    colors: ['Emerald Green', 'Gilded Gold', 'Blush Pink', 'Mocha'],
    images: [
      'https://images.unsplash.com/photo-1566150905458-1bf1fc15a7a5?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Girl Bags',
    tags: ['HOT', 'BEST SELLER', 'TRENDING'],
    collection: 'girlbands',
    inStock: true,
    reviews: [
      {
        id: 'rev-05',
        author: 'Amara N.',
        rating: 5,
        text: 'The absolute cutest accessory. It elevated my entire outfit instantly. Buying the gold color next!',
        date: '2026-05-14'
      }
    ]
  },
  {
    id: 'lg-008',
    name: 'Chic Diamante Ruched Clutch',
    price: 38000,
    rating: 4.6,
    reviewCount: 19,
    description: 'Add blinding glamour to your evening. Styled in soft calf leather, enveloped with a premium ruched layout and dotted with premium quality light-catching diamantes.',
    details: [
      'Super soft buttery textured premium leather',
      'Encased in hundreds of high-sparkle hand-placed crystal diamantes',
      'Magnetic automatic hinge lock mechanism',
      'Soft fabric interior preventing scratches'
    ],
    material: 'Luxury Soft Lambskin',
    sizes: ['Standard Clutch size'],
    colors: ['Glitz Silver', 'Champagne Gold', 'Noir Shimmer'],
    images: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566150905458-1bf1fc15a7a5?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Girl Bags',
    tags: ['NEW ARRIVAL'],
    collection: 'girlbands',
    inStock: true,
    reviews: []
  },
  {
    id: 'lg-009',
    name: 'Lekki Princess Adire Ruffle Dress',
    price: 35000,
    rating: 4.9,
    reviewCount: 22,
    description: 'Stunning premium dress for your little princess. Custom designed matching traditional wax-dye Adire ruffles overlay. Soft, highly breathable premium cotton with a rich layered luxury feel.',
    details: [
      '100% breathable organic combed cotton',
      'Hand-crafted gentle Adire pastel prints',
      'Super-soft back lining ensuring absolute skin comfort',
      'Premium zipper with integrated scratch guard'
    ],
    material: 'Linen & Combed Cotton Dye',
    sizes: ['2-3 YRS', '4-5 YRS', '6-7 YRS', '8-9 YRS'],
    colors: ['Eko Sky Blue', 'Aria Cotton Pink', 'Sunshine Lilac'],
    images: [
      'https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Kids Fashion',
    tags: ['HOT', 'NEW ARRIVAL'],
    collection: 'kids',
    inStock: true,
    reviews: [
      {
        id: 'rev-06',
        author: 'Yetunde O.',
        rating: 5,
        text: 'My daughter looked like a little queen for her grandma’s 70th in Ikoyi. Material is beautiful and soft!',
        date: '2026-05-20'
      }
    ]
  },
  {
    id: 'lg-010',
    name: 'Little Dapper Satin Draped Set',
    price: 37000,
    rating: 4.8,
    reviewCount: 15,
    description: 'Fabulous premium matching top and shorts for stylish children. Gentle fluid satin that feels amazing against the skin, designed in minimal high-contrast prints.',
    details: [
      'Ultra luxury premium gentle-flow soft silk-satin blend',
      'Elasticated comfortable waistband trousers',
      'Hand-sewn mother-of-pearl front buttons',
      'Highly photogenic, perfect for birthday portraits'
    ],
    material: 'Silk-Satin Blend',
    sizes: ['2-3 YRS', '4-5 YRS', '6-7 YRS', '8-10 YRS'],
    colors: ['Vintage Sand', 'Royal Sage Grid', 'Blush Gold'],
    images: [
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Kids Fashion',
    tags: ['TRENDING', 'BEST SELLER'],
    collection: 'kids',
    inStock: true,
    reviews: []
  },
  {
    id: 'lg-011',
    name: 'Eko Princess Organza Tiered Frock',
    price: 39000,
    rating: 4.9,
    reviewCount: 18,
    description: 'An expensive-looking, fairytale tiered gown for high-class events. Puffy organza butterfly sleeves match with multiple layers of crisp tiered organza frills.',
    details: [
      'Pre-washed irritation-free crisp organza',
      'Soft breathable pure cotton slip layer underneath',
      'Fairy mesh bow ties at the shoulder',
      'Exquisite luxury finish'
    ],
    material: 'Organza & Soft Organic Cotton',
    sizes: ['2-4 YRS', '5-7 YRS', '8-10 YRS'],
    colors: ['Powder Ivory', 'Sweet Peach Blush'],
    images: [
      'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Kids Fashion',
    tags: ['NEW ARRIVAL'],
    collection: 'kids',
    inStock: true,
    reviews: []
  },
  {
    id: 'lg-012',
    name: 'Ascot Luxury Gold Chain Belt',
    price: 15000,
    rating: 4.5,
    reviewCount: 12,
    description: 'Perfect accent piece to define the waist of any Lagos Girly silk Boubou or Kimono. Designed with hand-polished heavy metal links and high-impact gold shine.',
    details: [
      'Brushed anti-tarnish premium zinc gold-plating',
      'Adjustable clasp toggle to fit from XS to XL sizes',
      'Adds instant expensive structure to loose garments',
      'Length: 110cm maximum adjustable'
    ],
    material: 'Zinc Alloy & Gold Plate',
    sizes: ['One Size Adjustable'],
    colors: ['Gilded Yellow Gold'],
    images: [
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Accessories',
    tags: ['HOT'],
    collection: 'accessories',
    inStock: true,
    reviews: []
  }
];

export const INSTAGRAM_TIKTOK_FEEDS = [
  {
    id: 'feed-1',
    type: 'instagram',
    imageUrl: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.instagram.com/cgd.officiall',
    label: '@cgd.officiall Luxe'
  },
  {
    id: 'feed-2',
    type: 'tiktok',
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.tiktok.com/@chicgirldeluxe?_r=1&_t=ZS-96jbXLeYgO8',
    label: '@chicgirldeluxe Fit Check'
  },
  {
    id: 'feed-3',
    type: 'instagram',
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.instagram.com/cgd.officiall',
    label: '@cgd.officiall Glow'
  },
  {
    id: 'feed-4',
    type: 'tiktok',
    imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=400&auto=format&fit=crop',
    link: 'https://www.tiktok.com/@chicgirldeluxe?_r=1&_t=ZS-96jbXLeYgO8',
    label: '@chicgirldeluxe Sunset Glam'
  }
];

export const TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Kemi Adebayo',
    location: 'Ikoyi, Lagos',
    text: 'Lagos Girly has taken over my wardrobe. The fabrics are heavy, expensive, and customized perfectly. Total showstoppers whenever I go out in Lekki!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop'
  },
  {
    id: 'test-2',
    name: 'Somtochukwu Eke',
    location: 'Victoria Island, Lagos',
    text: 'The Crocodile Mini Bag is absolute perfection. Polish is divine, scratch-resistant, and I get endless questions. Incredible luxury quality!',
    rating: 5,
    avatar: ''
  },
  {
    id: 'test-3',
    name: 'Temitope Osinbajo',
    location: 'Ikeja Gra, Lagos',
    text: 'Top tier customer service! My order was packaged elegantly like a precious gift and delivered under 24 hours. The organic kids dress fits like magic.',
    rating: 5,
    avatar: ''
  }
];

export function syncLuxuryProducts(newProducts: Product[]) {
  LUXURY_PRODUCTS.length = 0;
  LUXURY_PRODUCTS.push(...newProducts);
}

