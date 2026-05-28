/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { Product, Page } from '../types';
import { LUXURY_PRODUCTS } from '../data';
import ProductCard from '../components/ProductCard';
import { 
  Grid, 
  List, 
  Filter, 
  Search, 
  ChevronDown, 
  X, 
  SlidersHorizontal, 
  ShoppingBag, 
  Heart,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ShopViewProps {
  initialCollection?: 'women' | 'kids' | 'totes' | 'girlbands' | 'accessories';
  initialTag?: 'HOT' | 'BEST SELLER' | 'TRENDING' | 'NEW ARRIVAL';
  setCurrentPage: (page: Page) => void;
  setSelectedProduct: (product: Product | null) => void;
  onAddToWishlist: (product: Product, e: React.MouseEvent) => void;
  wishlistedIds: string[];
  onQuickAdd: (product: Product, size: string, color: string, e: React.MouseEvent) => void;
}

export default function ShopView({
  initialCollection,
  initialTag,
  setCurrentPage,
  setSelectedProduct,
  onAddToWishlist,
  wishlistedIds,
  onQuickAdd
}: ShopViewProps) {
  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollection, setSelectedCollection] = useState<string>(initialCollection || 'all');
  const [selectedTag, setSelectedTag] = useState<string>(initialTag || 'all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('all');
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(120000);
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [isListView, setIsListView] = useState<boolean>(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  // Sync state if initial props change (e.g., clicking in header navigation switches category)
  useEffect(() => {
    setSelectedCollection(initialCollection || 'all');
    setSelectedTag(initialTag || 'all');
    setSearchQuery('');
    setMobileFiltersOpen(false);
  }, [initialCollection, initialTag]);

  // Unique attribute lists extracted for side filtering
  const sizesList = useMemo(() => {
    const list = new Set<string>();
    LUXURY_PRODUCTS.forEach(p => p.sizes.forEach(s => list.add(s.replace('(S-XXL)', '').trim())));
    return Array.from(list);
  }, []);

  const materialsList = useMemo(() => {
    const list = new Set<string>();
    LUXURY_PRODUCTS.forEach(p => list.add(p.material.split('&')[0].trim()));
    return Array.from(list);
  }, []);

  const colorsList = useMemo(() => {
    const list = new Set<string>();
    LUXURY_PRODUCTS.forEach(p => p.colors.forEach(c => list.add(c.trim())));
    return Array.from(list);
  }, []);

  // Filter & Sort Logic computed
  const filteredProducts = useMemo(() => {
    let result = [...LUXURY_PRODUCTS];

    // Search Query index match
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    // Collection Filter
    if (selectedCollection !== 'all') {
      result = result.filter(p => p.collection === selectedCollection);
    }

    // Tag Filter
    if (selectedTag !== 'all') {
      result = result.filter(p => p.tags.includes(selectedTag as any));
    }

    // Size Filter
    if (selectedSize !== 'all') {
      result = result.filter(p => p.sizes.some(s => s.includes(selectedSize)));
    }

    // Material Filter
    if (selectedMaterial !== 'all') {
      result = result.filter(p => p.material.toLowerCase().includes(selectedMaterial.toLowerCase()));
    }

    // Color Filter
    if (selectedColor !== 'all') {
      result = result.filter(p => p.colors.some(c => c.trim() === selectedColor));
    }

    // Price Filter
    result = result.filter(p => p.price <= maxPrice);

    // In Stock Filter
    if (onlyInStock) {
      result = result.filter(p => p.inStock);
    }

    // Sort matching
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'newest') {
      result.sort((a, b) => (b.tags.includes('NEW ARRIVAL') ? 1 : 0) - (a.tags.includes('NEW ARRIVAL') ? 1 : 0));
    }

    return result;
  }, [
    searchQuery,
    selectedCollection,
    selectedTag,
    selectedSize,
    selectedMaterial,
    selectedColor,
    maxPrice,
    onlyInStock,
    sortBy
  ]);

  const pageHeaderDetails = useMemo(() => {
    if (selectedCollection === 'women') {
      return {
        title: 'Women Boutique Couture',
        subtext: 'Chic satin sets, rich organza ruffles, and heavy mulberry silk Boubous styled to turn heads in Lagos.',
        banner: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop'
      };
    } else if (selectedCollection === 'kids') {
      return {
        title: 'Little Princess & Prince Collection',
        subtext: 'Fairytale layered organza frocks and satin sets woven from combed cotton keeping kids photogenic and comfy.',
        banner: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=1200&auto=format&fit=crop'
      };
    } else if (selectedCollection === 'totes') {
      return {
        title: 'Luxe Tote Bags',
        subtext: 'High-capacity microsuede and organic canvas totes sized for executive diaries and beach yacht essential goods.',
        banner: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop'
      };
    } else if (selectedCollection === 'girlbands') {
      return {
        title: 'Girl Statement Clutches',
        subtext: 'Embossed Crocodile scale leather hand pouches and sparkling diamante ruched bags crafted with heavy gold hardware.',
        banner: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1200&auto=format&fit=crop'
      };
    } else if (selectedTag === 'BEST SELLER') {
      return {
        title: 'Best Selling Masterpieces',
        subtext: 'The iconic, most celebrated styles that are constantly flying off our shelves in Lekki Phase I.',
        banner: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1200&auto=format&fit=crop'
      };
    } else if (selectedTag === 'NEW ARRIVAL') {
      return {
        title: 'Seasonal New Arrivals',
        subtext: 'Freshly stamped premium fabrics and modern shapes designed for the trend-driven Lagos Girly.',
        banner: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop'
      };
    }

    return {
      title: 'The Lagos Girly Showroom',
      subtext: 'Explore our complete catalog of high-end dresses, coordinated sets, custom bags, and bespoke gold accessories.',
      banner: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop'
    };
  }, [selectedCollection, selectedTag]);

  const handleProductClick = (p: Product) => {
    setSelectedProduct(p);
    setCurrentPage('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearAllFilters = () => {
    setSearchQuery('');
    setSelectedCollection('all');
    setSelectedTag('all');
    setSelectedSize('all');
    setSelectedMaterial('all');
    setSelectedColor('all');
    setMaxPrice(120000);
    setOnlyInStock(false);
  };

  return (
    <div className="pb-20 font-sans">
      
      {/* Dynamic Symmetrical Showcase Banner */}
      <section className="relative h-64 md:h-80 bg-neutral-900 flex items-center justify-center overflow-hidden mb-12">
        <div className="absolute inset-0">
          <img
            src={pageHeaderDetails.banner}
            alt="Showroom department visual"
            className="w-full h-full object-cover object-center opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neutral-950/65" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl space-y-2.5">
          <div className="inline-flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full text-[9px] font-sans tracking-[0.2em] font-bold text-gold uppercase mt-2.5">
            <Sparkles className="w-3 h-3 text-gold" style={{ animationDuration: '3s' }} />
            Premium Curated Room
          </div>
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-serif font-black tracking-wide text-white uppercase leading-none">
            {pageHeaderDetails.title}
          </h1>
          <p className="text-xs text-neutral-300 font-sans max-w-xl mx-auto font-light leading-relaxed">
            {pageHeaderDetails.subtext}
          </p>
        </div>
      </section>

      {/* Control Utility bar */}
      <section className="max-w-7xl mx-auto px-6 mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 py-4 bg-white border border-cream rounded-3xl shadow-sm">
        {/* Search tool */}
        <div className="relative flex-grow max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 shrink-0" />
          <input
            type="text"
            placeholder="Search our high-end wardrobe items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#FAF9F5] border border-neutral-100 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-neutral-900 focus:outline-none focus:border-[#C5A880] transition-colors font-sans focus:ring-1 focus:ring-gold/30"
          />
        </div>

        {/* Filter controls and Sorting actions */}
        <div className="flex items-center justify-end gap-3 flex-wrap">
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="md:hidden flex items-center gap-2 bg-[#FAF9F5] border border-neutral-100 px-4 py-2.5 rounded-full text-xs font-semibold text-neutral-700 hover:text-gold cursor-pointer"
            aria-label="Filter panel"
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>

          <div className="hidden md:flex items-center gap-2 text-xs text-neutral-500 font-sans">
            <SlidersHorizontal className="w-4 h-4 text-neutral-400 shrink-0" />
            <span>Sort By:</span>
          </div>

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#FAF9F5] border border-neutral-100/65 focus:border-[#C5A880] text-xs font-semibold rounded-full px-4 py-2.5 pr-8 focus:outline-none appearance-none cursor-pointer text-neutral-800 font-sans"
            >
              <option value="featured">Best Matches</option>
              <option value="price-asc">Price (Low to High)</option>
              <option value="price-desc">Price (High to Low)</option>
              <option value="rating">Top Rated Elite</option>
              <option value="newest">Fresh Drops Front</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-400 pointer-events-none" />
          </div>

          {/* Grid Layout Toggles */}
          <div className="hidden md:flex items-center rounded-full bg-[#FAF9F5] p-1 border border-neutral-100 shrink-0">
            <button
              onClick={() => setIsListView(false)}
              className={`p-1.5 rounded-full transition-colors ${!isListView ? 'bg-white text-neutral-950 shadow-sm' : 'text-neutral-400 hover:text-black'}`}
              aria-label="Grid layout view"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsListView(true)}
              className={`p-1.5 rounded-full transition-colors ${isListView ? 'bg-white text-neutral-950 shadow-sm' : 'text-neutral-400 hover:text-black'}`}
              aria-label="List layout view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Filter Column + Product Grid Assembly */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar filters (Desktop layout) */}
        <aside className="hidden lg:block space-y-6 text-left pr-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#faf9f5]">
            <h3 className="text-xs font-serif font-black tracking-widest uppercase text-neutral-950">Active Filters</h3>
            <button
              onClick={handleClearAllFilters}
              className="text-[10px] text-neutral-400 hover:text-rose-500 underline font-semibold transition-colors uppercase tracking-wider"
            >
              Clear All
            </button>
          </div>

          {/* Dynamic Collection filter checks */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#C5A880]">Category Boutiques</h4>
            <div className="flex flex-col gap-2 font-sans text-xs">
              {[
                { label: 'Show All Room', value: 'all' },
                { label: 'Women Fashion Fits', value: 'women' },
                { label: 'Kids & Children', value: 'kids' },
                { label: 'Luxe Tote Bags', value: 'totes' },
                { label: 'Girl Clutches', value: 'girlbands' },
                { label: 'Bespoke Accessories', value: 'accessories' }
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() => setSelectedCollection(item.value)}
                  className={`text-left hover:text-[#C5A880] transition-colors py-0.5 font-sans font-medium flex items-center justify-between ${
                    selectedCollection === item.value ? 'text-[#C5A880] font-sans font-bold' : 'text-neutral-600'
                  }`}
                >
                  <span>{item.label}</span>
                  {selectedCollection === item.value && <span>•</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter Slider */}
          <div className="space-y-3 pt-3 border-t border-[#faf9f5]">
            <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#C5A880]">Price Cap</h4>
              <span className="text-xs font-semibold text-neutral-800 font-sans">₦{maxPrice.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="10000"
              max="120000"
              step="5000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#C5A880] bg-neutral-200 h-1 rounded"
              aria-label="Filter maximum price tag"
            />
            <div className="flex justify-between text-[10px] text-neutral-400">
              <span>₦10,000</span>
              <span>₦120,000</span>
            </div>
          </div>

          {/* Size Filter Pills */}
          <div className="space-y-3 pt-3 border-t border-[#faf9f5]">
            <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#C5A880]">Sizing Index</h4>
            <div className="flex flex-wrap gap-1.5 select-none font-sans">
              <button
                onClick={() => setSelectedSize('all')}
                className={`text-[10px] uppercase font-bold px-2.5 py-1.5 rounded-full border transition-all ${
                  selectedSize === 'all'
                    ? 'bg-neutral-950 border-neutral-950 text-white'
                    : 'bg-white border-neutral-100 text-neutral-600 hover:border-gold'
                }`}
              >
                All Sizes
              </button>
              {sizesList.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`text-[10px] uppercase font-bold px-3 py-1.5 rounded-full border transition-all ${
                    selectedSize === sz
                      ? 'bg-neutral-950 border-neutral-950 text-white shadow-sm'
                      : 'bg-white border-neutral-100 text-neutral-600 hover:border-[#C5A880]/50'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Premium Material selection */}
          <div className="space-y-3 pt-3 border-t border-[#faf9f5]">
            <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#C5A880]">Luxe Material</h4>
            <div className="flex flex-col gap-2 text-xs">
              <button
                onClick={() => setSelectedMaterial('all')}
                className={`text-left transition-colors font-medium font-sans ${selectedMaterial === 'all' ? 'text-gold font-bold' : 'text-neutral-600 hover:text-black'}`}
              >
                All Premium Fabrics
              </button>
              {materialsList.map((m) => (
                <button
                  key={m}
                  onClick={() => setSelectedMaterial(m)}
                  className={`text-left transition-all font-sans font-medium flex items-center justify-between ${
                    selectedMaterial === m ? 'text-gold font-bold' : 'text-neutral-600 hover:text-black'
                  }`}
                >
                  <span>{m}</span>
                  {selectedMaterial === m && <span>•</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Color filter */}
          <div className="space-y-3 pt-3 border-t border-[#faf9f5]">
            <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#C5A880]">Color Swatches</h4>
            <div className="flex flex-wrap gap-1.5 select-none">
              <button
                onClick={() => setSelectedColor('all')}
                className={`text-[9px] px-2.5 py-1 rounded-full border border-neutral-100 text-xs font-semibold ${selectedColor === 'all' ? 'bg-[#C5A880] text-white border-[#C5A880]' : 'bg-white hover:border-black text-neutral-500'}`}
              >
                All
              </button>
              {colorsList.map((col) => (
                <button
                  key={col}
                  onClick={() => setSelectedColor(col)}
                  className={`text-[9px] px-2.5 py-1 rounded-full border transition-all uppercase font-medium ${
                    selectedColor === col ? 'bg-neutral-900 text-white border-neutral-900' : 'bg-neutral-50 border-neutral-200 hover:border-[#C5A880] text-neutral-600'
                  }`}
                >
                  {col}
                </button>
              ))}
            </div>
          </div>

          {/* Availability check */}
          <label className="flex items-center gap-2.5 cursor-pointer pt-3 border-t border-[#faf9f5] select-none font-sans text-xs font-semibold text-neutral-800">
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => setOnlyInStock(e.target.checked)}
              className="accent-[#C5A880]"
            />
            <span>Show Only In-Stock Instantly</span>
          </label>
        </aside>

        {/* Product Grid section */}
        <div className="lg:col-span-3 space-y-6">
          
          <div className="flex items-center justify-between pb-4 border-b border-[#faf9f5]">
            <p className="text-xs text-neutral-400 font-sans font-medium">
              Aunty, we found <strong className="text-neutral-900 font-bold">{filteredProducts.length}</strong> luxurious matches of design elegance
            </p>
          </div>

          {filteredProducts.length > 0 ? (
            <div
              className={`grid gap-6 ${
                isListView 
                  ? 'grid-cols-1' 
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {filteredProducts.map((product) => (
                <div key={product.id}>
                  {isListView ? (
                    // ListView item card
                    <div className="bg-white rounded-3xl p-5 border border-cream shadow-sm hover:shadow-lg transition-all flex flex-col md:flex-row gap-5 items-stretch md:items-center text-left">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        onClick={() => handleProductClick(product)}
                        className="w-full md:w-36 aspect-[3/4] md:aspect-square object-cover object-top rounded-2xl cursor-pointer"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-grow space-y-1.5 flex flex-col justify-center">
                        <p className="text-[10px] text-gold uppercase tracking-widest font-bold">{product.material}</p>
                        <h3
                          onClick={() => handleProductClick(product)}
                          className="text-lg font-serif font-bold text-neutral-900 uppercase cursor-pointer hover:text-gold"
                        >
                          {product.name}
                        </h3>
                        <p className="text-xs text-neutral-500 leading-relaxed font-sans font-light max-w-xl">
                          {product.description}
                        </p>
                        <p className="text-xs font-bold text-neutral-900 font-sans mt-2">
                          ₦{product.price.toLocaleString()}
                        </p>
                      </div>
                      <div className="flex md:flex-col gap-2 shrink-0 justify-end md:justify-center">
                        <button
                          onClick={() => handleProductClick(product)}
                          className="bg-neutral-900 text-white text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-gold transition-colors font-sans cursor-pointer"
                        >
                          Details
                        </button>
                        <button
                          onClick={(e) => onAddToWishlist(product, e)}
                          className="p-2.5 rounded-full border border-neutral-200 hover:text-rose-500 hover:border-rose-200 text-neutral-500 transition-all cursor-pointer bg-white"
                          title="Heart item"
                        >
                          <Heart className={`w-4 h-4 ${wishlistedIds.includes(product.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    // Standard visual card
                    <ProductCard
                      product={product}
                      onSelect={handleProductClick}
                      onAddToWishlist={onAddToWishlist}
                      isWishlisted={wishlistedIds.includes(product.id)}
                      onQuickAdd={onQuickAdd}
                    />
                  )}
                </div>
              ))}
            </div>
          ) : (
            // Empty view layout
            <div className="text-center py-20 bg-white border border-cream rounded-3xl space-y-4">
              <ShoppingBag className="w-12 h-12 text-[#C5A880]/30 mx-auto stroke-1" />
              <div>
                <h3 className="text-lg font-serif font-bold text-neutral-950 uppercase tracking-wide">No Coordinates Found</h3>
                <p className="text-xs text-neutral-400 mt-1 max-w-sm mx-auto font-sans leading-relaxed">
                  We don’t have fashion items matching those specific criteria right now. Try clearing some active filter toggles.
                </p>
              </div>
              <button
                onClick={handleClearAllFilters}
                className="bg-neutral-900 hover:bg-[#C5A880] text-white px-6 py-2.5 rounded-full text-xs font-bold tracking-[0.1em] uppercase transition-colors shadow-md cursor-pointer font-sans"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Symmetrical Slide-Over Filters for Mobile screens */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black z-50 text-left"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed inset-y-0 right-0 w-4/5 max-w-sm bg-white z-50 p-6 shadow-2xl overflow-y-auto flex flex-col font-sans text-left"
            >
              <div className="flex items-center justify-between pb-4 border-b border-cream mb-6">
                <h3 className="text-sm font-serif font-black tracking-widest text-neutral-950 uppercase">FILTER BY</h3>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1 rounded-full text-neutral-500 hover:text-black hover:bg-neutral-50"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Duplicate Sidebar filters styled for mobile */}
              <div className="space-y-6 flex-grow">
                {/* Collection Filter */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#C5A880]">Category Boutiques</h4>
                  <div className="flex flex-col gap-1.5 text-xs">
                    {[
                      { label: 'Show All Room', value: 'all' },
                      { label: 'Women Fashion Fits', value: 'women' },
                      { label: 'Kids & Children', value: 'kids' },
                      { label: 'Luxe Tote Bags', value: 'totes' },
                      { label: 'Girl Clutches', value: 'girlbands' }
                    ].map((item) => (
                      <button
                        key={item.value}
                        onClick={() => {
                          setSelectedCollection(item.value);
                          setMobileFiltersOpen(false);
                        }}
                        className={`text-left py-1 capitalize ${selectedCollection === item.value ? 'text-gold font-bold' : 'text-neutral-600'}`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sizing index */}
                <div className="space-y-3 pt-3 border-t border-cream">
                  <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#C5A880]">Sizing Index</h4>
                  <div className="flex flex-wrap gap-1">
                    <button
                      onClick={() => {
                        setSelectedSize('all');
                        setMobileFiltersOpen(false);
                      }}
                      className={`text-[9px] px-2 py-1 rounded-md border ${selectedSize === 'all' ? 'bg-neutral-900 border-neutral-900 text-white' : 'bg-white border-neutral-200'}`}
                    >
                      All
                    </button>
                    {sizesList.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => {
                          setSelectedSize(sz);
                          setMobileFiltersOpen(false);
                        }}
                        className={`text-[9px] px-2.5 py-1 rounded-md border capitalize ${selectedSize === sz ? 'bg-neutral-900 border-neutral-900 text-white' : 'bg-white border-neutral-200'}`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price tag cap */}
                <div className="space-y-3 pt-3 border-t border-cream">
                  <div className="flex justify-between text-xs">
                    <span className="text-[10px] uppercase tracking-wider text-gold font-bold font-sans">Price Cap</span>
                    <strong className="font-sans">₦{maxPrice.toLocaleString()}</strong>
                  </div>
                  <input
                    type="range"
                    min="10000"
                    max="120000"
                    step="5000"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-gold bg-neutral-100 h-1.5 rounded-lg"
                    aria-label="Mobile filter max price"
                  />
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-cream">
                <button
                  onClick={handleClearAllFilters}
                  className="w-full bg-neutral-100 hover:bg-neutral-200 text-neutral-900 py-3 rounded-full text-xs font-bold uppercase tracking-widest font-sans"
                >
                  Reset Defaults
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
