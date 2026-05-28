/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

const DB_FILE = path.join(process.cwd(), 'db_store.json');

// Embedding default products to initialize the database if file does not exist
const INITIAL_PRODUCTS = [
  {
    id: 'lg-001',
    name: 'Tiwa Silk Boubou & Scarf Set',
    price: 85000,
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
  }
];

const INITIAL_ORDERS = [
  {
    id: 'LGFS-208492',
    createdAt: '2026-05-28T10:15:30Z',
    customerDetails: {
      firstName: 'Funke',
      lastName: 'Adeleke',
      email: 'funke@yahoo.com',
      phone: '08122450099',
      address: 'Penthouse 4, Plot 23, Admiralty Road',
      city: 'Lekki Phase I',
      notes: 'Call 10 minutes before delivery.'
    },
    items: [
      {
        id: 'lg-001-Free Size (S-XXL)-Onyx Gold',
        productId: 'lg-001',
        name: 'Tiwa Silk Boubou & Scarf Set',
        price: 85000,
        selectedSize: 'Free Size (S-XXL)',
        selectedColor: 'Onyx Gold',
        quantity: 1
      },
      {
        id: 'lg-007-Mini Essential-Emerald Green',
        productId: 'lg-007',
        name: 'Gidi Chic Croc Mini Handbag',
        price: 43000,
        selectedSize: 'Mini Essential',
        selectedColor: 'Emerald Green',
        quantity: 1
      }
    ],
    subtotal: 128000,
    shipping: 5000,
    total: 133000,
    paymentGateway: 'paystack',
    status: 'PENDING'
  },
  {
    id: 'LGFS-183492',
    createdAt: '2026-05-27T15:44:12Z',
    customerDetails: {
      firstName: 'Halima',
      lastName: 'Ibrahim',
      email: 'halima@gmail.com',
      phone: '08033772211',
      address: '26 Kingsway Rd',
      city: 'Ikoyi',
      notes: 'Drop at security post if not available.'
    },
    items: [
      {
        id: 'lg-002-M-Rose Gold Cream',
        productId: 'lg-002',
        name: 'Alara Organza Tiered Dress',
        price: 65000,
        selectedSize: 'M',
        selectedColor: 'Rose Gold Cream',
        quantity: 2
      }
    ],
    subtotal: 130000,
    shipping: 5000,
    total: 135000,
    paymentGateway: 'flutterwave',
    status: 'DELIVERED'
  }
];

const INITIAL_INQUIRIES = [
  {
    id: 'inq-1',
    createdAt: '2026-05-28T09:30:00Z',
    name: 'Ronke Coker',
    email: 'ronke.coker@gmail.com',
    phone: '08092773355',
    message: 'Aunty, do you have custom sizes for the raw silk boubou? I am taller than standard free-size metrics.',
    replied: true
  },
  {
    id: 'inq-2',
    createdAt: '2026-05-28T12:05:00Z',
    name: 'Chinedu Okafor',
    email: 'chinedu.o@outlook.com',
    phone: '08182994433',
    message: 'Is sameday delivery still active to Ikeja GRA for orders placed before 2 PM?',
    replied: false
  }
];

interface Schema {
  products: any[];
  orders: any[];
  inquiries: any[];
}

// Read database file
function readDB(): Schema {
  try {
    if (!fs.existsSync(DB_FILE)) {
      const defaultDB = {
        products: INITIAL_PRODUCTS,
        orders: INITIAL_ORDERS,
        inquiries: INITIAL_INQUIRIES
      };
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultDB, null, 2));
      return defaultDB;
    }
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading DB, using defaults:', err);
    return {
      products: INITIAL_PRODUCTS,
      orders: INITIAL_ORDERS,
      inquiries: INITIAL_INQUIRIES
    };
  }
}

// Write to database file
function writeDB(data: Schema) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Error writing DB:', err);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // API Endpoints for Products (CRUD)
  app.get('/api/products', (req, res) => {
    const db = readDB();
    res.json({ success: true, products: db.products });
  });

  app.post('/api/products', (req, res) => {
    const db = readDB();
    const newProduct = {
      id: `lg-${Date.now()}`,
      rating: 5.0,
      reviewCount: 0,
      reviews: [],
      inStock: true,
      ...req.body
    };
    db.products.unshift(newProduct);
    writeDB(db);
    res.status(201).json({ success: true, product: newProduct });
  });

  app.put('/api/products/:id', (req, res) => {
    const db = readDB();
    const { id } = req.params;
    const index = db.products.findIndex((p) => p.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    db.products[index] = { ...db.products[index], ...req.body };
    writeDB(db);
    res.json({ success: true, product: db.products[index] });
  });

  app.delete('/api/products/:id', (req, res) => {
    const db = readDB();
    const { id } = req.params;
    const initialLen = db.products.length;
    db.products = db.products.filter((p) => p.id !== id);
    if (db.products.length === initialLen) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    writeDB(db);
    res.json({ success: true, message: 'Product deleted' });
  });

  // API Endpoints for Orders
  app.get('/api/orders', (req, res) => {
    const db = readDB();
    res.json({ success: true, orders: db.orders });
  });

  app.post('/api/orders', (req, res) => {
    const db = readDB();
    const newOrder = {
      id: `LGFS-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      status: 'PENDING',
      ...req.body
    };
    db.orders.unshift(newOrder);
    writeDB(db);
    res.status(201).json({ success: true, order: newOrder });
  });

  app.put('/api/orders/:id/status', (req, res) => {
    const db = readDB();
    const { id } = req.params;
    const { status } = req.body;
    const orderIndex = db.orders.findIndex((o) => o.id === id);
    if (orderIndex === -1) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    db.orders[orderIndex].status = status;
    writeDB(db);
    res.json({ success: true, order: db.orders[orderIndex] });
  });

  // API Endpoints for Inquiries
  app.get('/api/inquiries', (req, res) => {
    const db = readDB();
    res.json({ success: true, inquiries: db.inquiries });
  });

  app.post('/api/inquiries', (req, res) => {
    const db = readDB();
    const newInquiry = {
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString(),
      replied: false,
      ...req.body
    };
    db.inquiries.unshift(newInquiry);
    writeDB(db);
    res.status(201).json({ success: true, inquiry: newInquiry });
  });

  app.put('/api/inquiries/:id/reply', (req, res) => {
    const db = readDB();
    const { id } = req.params;
    const inquiryIndex = db.inquiries.findIndex((i) => i.id === id);
    if (inquiryIndex === -1) {
      return res.status(404).json({ success: false, message: 'Inquiry not found' });
    }
    db.inquiries[inquiryIndex].replied = !db.inquiries[inquiryIndex].replied;
    writeDB(db);
    res.json({ success: true, inquiry: db.inquiries[inquiryIndex] });
  });

  // API Endpoint for Admin Login (Mocked Credentials checking)
  app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;
    // Standard secure-match checks (Aunty standard login credentials)
    if (username === 'admin' && password === 'lagosgirlyVIP') {
      return res.json({ success: true, token: 'secret-luxe-token-884' });
    }
    res.status(401).json({ success: false, message: 'Invalid luxury admin coordinates' });
  });

  // Vite Integration & SPA asset fallback
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Lagos Girly Fullstack Server] running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
