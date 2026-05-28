/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Product } from '../types';
import { Heart, Eye, ShoppingCart, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddToWishlist: (product: Product, e: React.MouseEvent) => void;
  isWishlisted: boolean;
  onQuickAdd: (product: Product, size: string, color: string, e: React.MouseEvent) => void;
}

export default function ProductCard({
  product,
  onSelect,
  onAddToWishlist,
  isWishlisted,
  onQuickAdd
}: ProductCardProps) {
  // Convert NGN to visual USD reference for international premium appeal (e.g., ₦1,000 ~ $1.30)
  const usdPrice = Math.round(product.price / 750);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -6 }}
      className="group bg-white rounded-3xl overflow-hidden border border-[#faf9f5] hover:border-[#c5a880]/25 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col font-sans"
    >
      {/* Product Image Stage */}
      <div 
        onClick={() => onSelect(product)}
        className="relative aspect-[3/4] bg-neutral-100 overflow-hidden cursor-pointer"
      >
        {/* Main interactive zoom image */}
        <motion.img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Elegant overlay matching PLT / Nova style */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Action tags on top corner */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className={`text-[9px] font-sans font-bold tracking-[0.1em] px-2.5 py-1 rounded-full text-white shadow-sm leading-none ${
                tag === 'HOT'
                  ? 'bg-rose-500'
                  : tag === 'BEST SELLER'
                  ? 'bg-amber-600'
                  : tag === 'TRENDING'
                  ? 'bg-amber-500'
                  : 'bg-[#C5A880]' // NEW ARRIVAL
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Floating Heart toggle */}
        <button
          onClick={(e) => onAddToWishlist(product, e)}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-neutral-800 hover:text-rose-500 flex items-center justify-center shadow-md transition-colors cursor-pointer"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-neutral-500'}`} />
        </button>

        {/* Quick view popup slide up */}
        <div className="absolute bottom-4 inset-x-4 flex justify-center gap-2 transform translate-y-12 group-hover:translate-y-0 transition-transform duration-300 z-10 select-none">
          <button
            onClick={() => onSelect(product)}
            className="bg-white/95 text-neutral-900 border border-neutral-100 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 text-xs font-semibold px-4 py-2.5 rounded-full flex items-center gap-1.5 shadow-lg transition-transform hover:scale-[1.03] grow justify-center font-sans tracking-wide cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 shrink-0" />
            Quick View
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 flex-grow flex flex-col justify-between">
        <div>
          {/* Material index line */}
          <p className="text-[10px] text-gold uppercase font-semibold font-sans tracking-widest">{product.material}</p>
          
          {/* Symmetrical Product Title */}
          <h4
            onClick={() => onSelect(product)}
            className="text-sm font-serif font-bold text-neutral-900 uppercase tracking-wide mt-1 group-hover:text-gold transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h4>

          {/* Sizing indicators (elegant horizontal caps) */}
          <div className="flex gap-1.5 mt-2 flex-wrap text-[9px] text-neutral-500 uppercase font-medium">
            <span>Sizes:</span>
            {product.sizes.map((s) => (
              <span key={s} className="bg-neutral-50 border border-neutral-100 px-1.5 py-0.5 rounded leading-none">
                {s.replace('(S-XXL)', '')}
              </span>
            ))}
          </div>
        </div>

        {/* Price & Add to cart trigger row */}
        <div className="mt-4 pt-3 border-t border-[#faf9f5] flex items-center justify-between">
          <div className="text-left font-sans">
            <div className="flex items-center gap-1.5 font-sans">
              <span className="text-sm font-bold text-neutral-900 font-sans">
                ₦{product.price.toLocaleString()}
              </span>
              {product.oldPrice && (
                <span className="text-xs text-neutral-400 line-through font-sans">
                  ₦{product.oldPrice.toLocaleString()}
                </span>
              )}
            </div>
            {/* Visual Dollor equivalent */}
            <p className="text-[10px] text-neutral-400 font-medium font-sans">Approx. ${usdPrice} USD</p>
          </div>

          <button
            onClick={(e) => onQuickAdd(product, product.sizes[0], product.colors[0], e)}
            className="bg-neutral-900 hover:bg-[#C5A880] text-white hover:text-white p-2.5 rounded-full transition-colors flex items-center justify-center shadow-md hover:shadow-lg cursor-pointer shrink-0"
            aria-label="Quick add to shopping bag"
          >
            <ShoppingCart className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
