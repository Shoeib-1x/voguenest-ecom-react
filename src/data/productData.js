// ═══════════════════════════════════════════════════════════════════════════
// DATA: productData.js
// Raw seed data + shared constants.
// Consumed by ProductController to create ProductModel instances.
// ═══════════════════════════════════════════════════════════════════════════

import { ProductModel } from '../models/ProductModel.js';

// ── Raw product seed data ─────────────────────────────────────────────────

const RAW_PRODUCTS = [
  {
    id: 1,
    name: 'Oversized Linen Blazer',
    category: 'Women',
    price: 129,
    original: 179,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Beige', 'Black'],
    isNew: true,
    isSale: false,
    emoji: '🧥',
  },
  {
    id: 2,
    name: 'Slim Tapered Trousers',
    category: 'Men',
    price: 89,
    original: 89,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Navy', 'Charcoal'],
    isNew: true,
    isSale: false,
    emoji: '👖',
  },
  {
    id: 3,
    name: 'Silk Wrap Midi Dress',
    category: 'Women',
    price: 74,
    original: 110,
    sizes: ['XS', 'S', 'M'],
    colors: ['Ivory', 'Sage'],
    isNew: false,
    isSale: true,
    emoji: '👗',
  },
  {
    id: 4,
    name: 'Ribbed Cashmere Sweater',
    category: 'Women',
    price: 159,
    original: 159,
    sizes: ['S', 'M', 'L'],
    colors: ['Oatmeal', 'Black'],
    isNew: true,
    isSale: false,
    emoji: '🧶',
  },
  {
    id: 5,
    name: 'Relaxed Linen Shirt',
    category: 'Men',
    price: 69,
    original: 95,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Sand'],
    isNew: false,
    isSale: true,
    emoji: '👔',
  },
  {
    id: 6,
    name: 'Leather Crossbody Bag',
    category: 'Accessories',
    price: 199,
    original: 199,
    sizes: ['One Size'],
    colors: ['Tan', 'Black'],
    isNew: true,
    isSale: false,
    emoji: '👜',
  },
  {
    id: 7,
    name: 'Wide-Brim Wool Hat',
    category: 'Accessories',
    price: 54,
    original: 75,
    sizes: ['One Size'],
    colors: ['Camel', 'Black'],
    isNew: false,
    isSale: true,
    emoji: '🎩',
  },
  {
    id: 8,
    name: 'Straight-Leg Denim',
    category: 'Men',
    price: 110,
    original: 110,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Indigo', 'Black'],
    isNew: false,
    isSale: false,
    emoji: '👖',
  },
  {
    id: 9,
    name: 'Pleated Midi Skirt',
    category: 'Women',
    price: 95,
    original: 95,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Blush', 'Olive'],
    isNew: true,
    isSale: false,
    emoji: '👘',
  },
  {
    id: 10,
    name: 'Minimalist Silk Scarf',
    category: 'Accessories',
    price: 45,
    original: 65,
    sizes: ['One Size'],
    colors: ['Ivory', 'Rust'],
    isNew: false,
    isSale: true,
    emoji: '🧣',
  },
  {
    id: 11,
    name: 'Tailored Wool Coat',
    category: 'Women',
    price: 289,
    original: 289,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Camel', 'Charcoal'],
    isNew: true,
    isSale: false,
    emoji: '🧥',
  },
  {
    id: 12,
    name: 'Oxford Lace-Up Shoes',
    category: 'Men',
    price: 175,
    original: 220,
    sizes: ['40', '41', '42', '43', '44'],
    colors: ['Tan', 'Black'],
    isNew: false,
    isSale: true,
    emoji: '👞',
  },
];

// ── Export hydrated model instances ──────────────────────────────────────────

export const SEED_PRODUCTS = RAW_PRODUCTS.map(p => new ProductModel(p));

// ── Shared constants ──────────────────────────────────────────────────────────

export const CATEGORIES = ['All', 'Women', 'Men', 'Accessories'];

export const GRADIENTS = [
  'linear-gradient(140deg, #EDE3D6 0%, #D4C4A8 100%)',
  'linear-gradient(140deg, #D8DDE4 0%, #B0BCCC 100%)',
  'linear-gradient(140deg, #E4DDD4 0%, #C8B89A 100%)',
  'linear-gradient(140deg, #DDE4DC 0%, #B0C8B0 100%)',
  'linear-gradient(140deg, #E4D8D8 0%, #C8A0A0 100%)',
  'linear-gradient(140deg, #E4E0D4 0%, #C8C0A4 100%)',
];

export const SORT_OPTIONS = [
  { value: 'newest',     label: 'Newest' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc',   label: 'Name: A–Z' },
];
