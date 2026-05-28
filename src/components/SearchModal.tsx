/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Product } from '../types';
import { LUXURY_PRODUCTS } from '../data';
import { Search, X, Sparkles, Shirt } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export default function SearchModal({
  isOpen,
  onClose,
  onSelectProduct
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  const filtered = query.trim() === '' 
    ? [] 
    : LUXURY_PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) || 
        p.category.toLowerCase().includes(query.toLowerCase()) || 
        p.material.toLowerCase().includes(query.toLowerCase())
      );

  const trendingSearches = ['Silk Boubou', 'Tote Bags', 'Kids Adire', 'Croc Mini Bag', 'Gold Belt'];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-neutral-950/80 backdrop-blur-md z-50 py-4"
          />

          {/* Search Panel */}
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed top-0 inset-x-0 bg-white shadow-2xl z-50 p-6 md:p-8 font-sans max-h-[85vh] overflow-y-auto"
          >
            <div className="max-w-3xl mx-auto">
              <div className="flex items-center justify-between pb-4 border-b border-[#faf9f5]">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-gold animate-pulse shrink-0" />
                  <h3 className="text-sm font-serif font-bold uppercase tracking-widest text-[#1a1a1a]">
                    Search Lagos Girly Catalog
                  </h3>
                </div>
                <button
                  onClick={onClose}
                  className="p-1 rounded-full text-neutral-400 hover:text-black hover:bg-neutral-50 transition-colors"
                  aria-label="Close search"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Main Text Input */}
              <div className="mt-6 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Aunty, what luxury coordinate are we searching for today?"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                  className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-2xl pl-12 pr-10 py-4 text-sm text-neutral-900 focus:outline-none focus:border-[#C5A880] transition-colors shadow-inner"
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-black font-semibold"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Suggestions / Results */}
              <div className="mt-8">
                {query.trim() === '' ? (
                  <div>
                    <p className="text-[11px] font-sans font-bold uppercase tracking-widest text-neutral-400">
                      Trending Searches
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3 select-none">
                      {trendingSearches.map((term) => (
                        <button
                          key={term}
                          onClick={() => setQuery(term)}
                          className="bg-[#FAF9F5] hover:bg-neutral-900 text-neutral-700 hover:text-white border border-neutral-100/50 hover:border-neutral-900 text-xs px-4 py-2 rounded-full transition-all cursor-pointer font-sans"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="text-[11px] font-sans font-bold uppercase tracking-widest text-neutral-400">
                      Search Results ({filtered.length})
                    </p>

                    {filtered.length > 0 ? (
                      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                        {filtered.map((product) => (
                          <div
                            key={product.id}
                            onClick={() => {
                              onSelectProduct(product);
                              onClose();
                            }}
                            className="bg-white border border-neutral-100 rounded-2xl p-3 flex items-center gap-3 hover:border-[#C5A880]/40 hover:shadow-md cursor-pointer transition-all group"
                          >
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-14 h-18 object-cover object-top rounded-lg shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="text-left">
                              <p className="text-[10px] text-gold uppercase tracking-wider font-semibold font-sans">
                                {product.category}
                              </p>
                              <p className="text-xs font-serif font-bold text-neutral-900 uppercase tracking-wide group-hover:text-gold mt-0.5 line-clamp-1">
                                {product.name}
                              </p>
                              <p className="text-xs font-bold text-neutral-900 mt-1 font-sans">
                                ₦{product.price.toLocaleString()}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <Shirt className="w-8 h-8 text-neutral-300 mx-auto stroke-1" />
                        <p className="text-sm text-neutral-500 mt-2 font-sans font-medium">
                          Ah, we couldn’t find any coordinates matching “{query}”.
                        </p>
                        <p className="text-xs text-neutral-400 mt-1">
                          Try searching for premium fabrics like “Silk” or styles like “Bags”.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
