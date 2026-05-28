/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Product, Page } from '../types';
import { Heart, ArrowRight, Trash2, ShoppingCart, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface WishlistViewProps {
  wishlistItems: Product[];
  setCurrentPage: (page: Page) => void;
  onRemoveFromWishlist: (product: Product, e: React.MouseEvent) => void;
  onAddToCart: (product: Product, size: string, color: string, qty: number) => void;
}

export default function WishlistView({
  wishlistItems,
  setCurrentPage,
  onRemoveFromWishlist,
  onAddToCart
}: WishlistViewProps) {
  
  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, product.sizes[0], product.colors[0], 1);
  };

  return (
    <div className="pb-24 font-sans max-w-7xl mx-auto px-6 pt-6 select-none">
      <div className="text-left mb-8 border-b border-cream pb-3">
        <h1 className="text-2xl md:text-4xl font-serif font-black tracking-wide text-neutral-950 uppercase leading-none">
          Your Wishlist Favorites
        </h1>
        <p className="text-xs text-neutral-400 font-sans mt-0.5">Bookmarks of our trendiest high-end coordinates and signature bags.</p>
      </div>

      {wishlistItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {wishlistItems.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl overflow-hidden border border-cream shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
            >
              {/* Product Visual */}
              <div className="relative aspect-[3/4] bg-neutral-100 overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
                
                {/* Remove button top right */}
                <button
                  onClick={(e) => onRemoveFromWishlist(product, e)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow hover:text-rose-500 transition-colors cursor-pointer"
                  title="Remove from favorites"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Product details and Quick Bag add */}
              <div className="p-4 space-y-3.5">
                <div>
                  <p className="text-[10px] text-gold uppercase font-bold tracking-widest">{product.material}</p>
                  <h4 className="text-sm font-serif font-bold text-neutral-900 uppercase tracking-wide mt-1 truncate">
                    {product.name}
                  </h4>
                  <p className="text-xs font-bold font-sans text-neutral-950 mt-1">₦{product.price.toLocaleString()}</p>
                </div>

                <button
                  onClick={(e) => handleQuickAdd(product, e)}
                  className="w-full bg-neutral-950 hover:bg-[#C5A880] text-white py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  Bag Item
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty wishlist screen */
        <div className="text-center py-20 bg-white border border-cream rounded-3xl space-y-4 max-w-2xl mx-auto shadow-sm">
          <Heart className="w-14 h-14 text-rose-200 mx-auto stroke-1" />
          <div>
            <h3 className="text-xl font-serif font-bold text-neutral-950 uppercase tracking-wide">Wishlist is Empty</h3>
            <p className="text-xs text-neutral-400 mt-1 max-w-sm mx-auto font-sans leading-relaxed">
              Bookmark items inside our showroom using the heart symbol to reserve your luxury wardrobe list.
            </p>
          </div>
          <button
            onClick={() => setCurrentPage('shop')}
            className="bg-neutral-900 hover:bg-[#C5A880] text-white px-8 py-3.5 rounded-full text-xs font-bold tracking-[0.1em] uppercase transition-colors shadow-md cursor-pointer font-sans"
          >
            Go To showroom
          </button>
        </div>
      )}
    </div>
  );
}
