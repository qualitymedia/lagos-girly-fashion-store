/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Page =
  | 'home'
  | 'shop'
  | 'women'
  | 'kids'
  | 'tote-bags'
  | 'girl-bags'
  | 'best-sellers'
  | 'new-arrivals'
  | 'about'
  | 'contact'
  | 'product-details'
  | 'cart'
  | 'wishlist'
  | 'checkout'
  | 'admin';

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  avatar?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewCount: number;
  description: string;
  details: string[];
  material: string;
  sizes: string[];
  colors: string[];
  images: string[];
  category: string;
  tags: ('HOT' | 'BEST SELLER' | 'TRENDING' | 'NEW ARRIVAL')[];
  collection: 'women' | 'kids' | 'totes' | 'girlbands' | 'accessories';
  inStock: boolean;
  reviews: Review[];
}

export interface CartItem {
  id: string; // unique cart item id (product.id + size + color)
  product: Product;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface Order {
  id: string;
  createdAt: string;
  customerDetails: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    notes?: string;
  };
  items: {
    id: string;
    productId: string;
    name: string;
    price: number;
    selectedSize: string;
    selectedColor: string;
    quantity: number;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentGateway: 'paystack' | 'flutterwave' | 'stripe';
  status: 'PENDING' | 'DISPATCHED' | 'DELIVERED';
}

export interface Inquiry {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  replied: boolean;
}

