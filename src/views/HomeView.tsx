/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Product } from '../types';
import { LUXURY_PRODUCTS, INSTAGRAM_TIKTOK_FEEDS, TESTIMONIALS } from '../data';
import ProductCard from '../components/ProductCard';
import { Sparkles, ArrowRight, Instagram, ChevronLeft, ChevronRight, Play, Heart, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeViewProps {
  setCurrentPage: (page: Page) => void;
  setSelectedProduct: (product: Product | null) => void;
  onAddToWishlist: (product: Product, e: React.MouseEvent) => void;
  wishlistedIds: string[];
  onQuickAdd: (product: Product, size: string, color: string, e: React.MouseEvent) => void;
}

type Page =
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
  | 'checkout';

export default function HomeView({
  setCurrentPage,
  setSelectedProduct,
  onAddToWishlist,
  wishlistedIds,
  onQuickAdd
}: HomeViewProps) {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const bestSellersRef = useRef<HTMLDivElement>(null);

  const bestSellers = LUXURY_PRODUCTS.filter(p => p.tags.includes('BEST SELLER') || p.tags.includes('HOT'));
  const newArrivals = LUXURY_PRODUCTS.filter(p => p.tags.includes('NEW ARRIVAL')).slice(0, 4);

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const scrollSellers = (direction: 'left' | 'right') => {
    if (bestSellersRef.current) {
      const scrollAmt = 340;
      bestSellersRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmt : scrollAmt,
        behavior: 'smooth'
      });
    }
  };

  // Categories metadata
  const categories: { title: string; image: string; link: Page; count: string }[] = [
    {
      title: 'Women Collection',
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=500&auto=format&fit=crop',
      link: 'women',
      count: '9 Luxury Fits'
    },
    {
      title: 'Kids & Children',
      image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?q=80&w=500&auto=format&fit=crop',
      link: 'kids',
      count: '3 Precious Fits'
    },
    {
      title: 'Tote Bags',
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=500&auto=format&fit=crop',
      link: 'tote-bags',
      count: '2 Signature Totes'
    },
    {
      title: 'Girl Bags & Clutches',
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=500&auto=format&fit=crop',
      link: 'girl-bags',
      count: '2 Precious Clutches'
    }
  ];

  return (
    <div className="space-y-20 pb-16 font-sans select-none">
      
      {/* 1. HERO SECTION WITH IMAGE ZOOM & TEXT REVEALS */}
      <section className="relative h-[85vh] md:h-[90vh] bg-[#1a1a1a] overflow-hidden flex items-center justify-center">
        {/* Absolute Background zoomed image */}
        <div className="absolute inset-0">
          <motion.img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop"
            alt="Luxury Lagos Fashion Banner"
            initial={{ scale: 1.15, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 0.75 }}
            transition={{ duration: 12, ease: 'easeOut' }}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          {/* Symmetrical luxury gradient tint */}
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/70 via-neutral-950/40 to-neutral-500/15" />
        </div>

        {/* Hero Interactive Text Stage */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 text-left text-white space-y-6 flex flex-col justify-center h-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4 max-w-2xl"
          >
            {/* Sparkle Tag */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3.5 py-1.5 rounded-full text-[10px] tracking-[0.25em] uppercase font-bold text-gold">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              Pre-Fall Lagos Couture Collection
            </div>

            {/* Luxurious Main Serif Title */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-black tracking-tight leading-[1.1] uppercase">
              Luxury Fashion <br />
              <span className="text-[#C5A880] tracking-wider italic font-light">For Every</span> Lagos Girly
            </h1>

            {/* Humanized Subtext */}
            <p className="text-sm md:text-base text-neutral-300 font-sans leading-relaxed tracking-wide font-light max-w-lg">
              Trendy premium coordinates, signature leather bags, and refined accessories styled to elevate confident ladies and precious fashion-forward kids.
            </p>
          </motion.div>

          {/* CTA actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-wrap gap-4 pt-3"
          >
            <button
              onClick={() => handleNav('shop')}
              className="bg-[#C5A880] hover:bg-white text-neutral-950 px-8 py-4 rounded-full text-xs font-bold tracking-[0.15em] uppercase shadow-lg transition-colors cursor-pointer flex items-center gap-2"
              id="hero-shop-all-btn"
            >
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleNav('women')}
              className="bg-transparent hover:bg-white/10 text-white border-2 border-white px-8 py-4 rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-colors cursor-pointer"
              id="hero-explore-collection-btn"
            >
              Explore Collection
            </button>
          </motion.div>
        </div>

        {/* Floating social tag on sides */}
        <div className="hidden lg:block absolute bottom-8 left-8 text-white/50 text-[10px] tracking-widest uppercase font-sans">
          Instagram: <a href="https://www.instagram.com/cgd.officiall" target="_blank" rel="noreferrer" className="text-white hover:text-gold underline">@cgd.officiall</a>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES SECTION WITH EMPOWERING HOVERS */}
      <section className="max-w-7xl mx-auto px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-[11px] text-[#C5A880] uppercase tracking-[0.25em] font-semibold">Exquisite Edits</p>
          <h2 className="text-2xl md:text-4xl font-serif font-black tracking-wide text-neutral-900 uppercase">
            Curated Boutiques
          </h2>
          <div className="w-16 h-1 bg-[#C5A880] mx-auto mt-2 rounded" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => handleNav(cat.link)}
              className="group relative h-96 rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-300 border border-cream"
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Symmetrical dark luxury gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-neutral-900/35 to-transparent transition-opacity" />
              <div className="absolute inset-0 bg-[#C5A880]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="absolute bottom-6 left-6 text-left text-white space-y-1">
                <p className="text-[10px] text-[#C5A880] tracking-widest uppercase font-semibold">{cat.count}</p>
                <h3 className="text-lg font-serif font-bold uppercase tracking-wide leading-none">{cat.title}</h3>
                <span className="inline-flex items-center gap-1.5 text-xs text-neutral-300 font-sans pt-1 group-hover:text-gold transition-colors">
                  Take a look <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. BEST SELLERS SECTION WITH PRECISION SLIDER */}
      <section className="bg-white py-16 border-t border-b border-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div className="text-left">
              <span className="text-[11px] text-gold uppercase tracking-[0.25em] font-semibold">Hot & Highly Demanded</span>
              <h2 className="text-2xl md:text-4xl font-serif font-black tracking-wide text-neutral-900 uppercase">
                The Best Sellers
              </h2>
              <p className="text-xs text-neutral-500 font-sans mt-1">
                Aunty! These are the iconic bestselling silhouettes worn by Lagos content creators.
              </p>
            </div>
            
            {/* Slider triggers */}
            <div className="flex gap-2.5">
              <button
                onClick={() => scrollSellers('left')}
                className="w-10 h-10 rounded-full border border-neutral-200 hover:border-gold flex items-center justify-center text-neutral-700 hover:text-gold transition-all cursor-pointer bg-white"
                aria-label="Previous set"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollSellers('right')}
                className="w-10 h-10 rounded-full border border-neutral-200 hover:border-gold flex items-center justify-center text-neutral-700 hover:text-gold transition-all cursor-pointer bg-white"
                aria-label="Next set"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Slicing Horizontal Scroll */}
          <div
            ref={bestSellersRef}
            className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory rounded-2xl"
            style={{ scrollbarWidth: 'none' }}
          >
            {bestSellers.map((product) => (
              <div key={product.id} className="w-[300px] shrink-0 snap-start">
                <ProductCard
                  product={product}
                  onSelect={handleProductSelect}
                  onAddToWishlist={onAddToWishlist}
                  isWishlisted={wishlistedIds.includes(product.id)}
                  onQuickAdd={onQuickAdd}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. NEW ARRIVALS SECTION WITH MASONRY STYLE LAYOUT */}
      <section className="max-w-7xl mx-auto px-6 space-y-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] text-gold uppercase tracking-[0.25em] font-semibold">Fresh Drop</p>
          <h2 className="text-2xl md:text-4xl font-serif font-black tracking-wide text-neutral-900 uppercase">
            Modern New Arrivals
          </h2>
          <p className="text-xs text-neutral-500 font-sans mt-1">Our seasonal capsule drop designed to embody refined elegance and expensive details.</p>
        </div>

        {/* Masonry / Staggered premium styling grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product, idx) => (
            <div
              key={product.id}
              className={`${
                idx === 1 ? 'lg:translate-y-6' : idx === 3 ? 'lg:translate-y-6' : ''
              }`}
            >
              <ProductCard
                product={product}
                onSelect={handleProductSelect}
                onAddToWishlist={onAddToWishlist}
                isWishlisted={wishlistedIds.includes(product.id)}
                onQuickAdd={onQuickAdd}
              />
            </div>
          ))}
        </div>

        <div className="text-center pt-8">
          <button
            onClick={() => handleNav('new-arrivals')}
            className="inline-flex items-center gap-2 border-b-2 border-neutral-900 pb-1 text-xs font-bold uppercase tracking-widest text-neutral-900 hover:text-[#C5A880] hover:border-[#C5A880] transition-colors"
          >
            Discover All New Arrivals <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 5. TOTE BAGS & GIRL BAGS SHOWCASE SECTION */}
      <section className="bg-cream py-16 border-t border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Lifestyle Visual */}
          <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-neutral-100 shadow-xl border border-white">
            <img
              src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop"
              alt="Lagos luxury accessories display"
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-neutral-950/20" />
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg flex items-center gap-3">
              <div className="p-2 bg-neutral-900 rounded-lg text-white">
                <Sparkles className="w-5 h-5 text-gold animate-spin stroke-[1.5]" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-900">Italian Calf Leather</p>
                <p className="text-[10px] text-neutral-500 font-sans">Crafted with solid gold hardware details</p>
              </div>
            </div>
          </div>

          {/* Copy section */}
          <div className="space-y-6 text-left">
            <span className="text-[11px] text-[#C5A880] uppercase tracking-[0.25em] font-semibold">Elite Signature Leather Goods</span>
            <h2 className="text-3xl md:text-5xl font-serif font-black tracking-wide text-neutral-900 uppercase leading-none">
              Tote Bags & <br />Girl Accessories
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed font-sans font-light">
              Complete your opulent outfit. Every Lagos Girly handbag is conceptualized for high-impact visual style. Using premium grained calfskin, water-proof canvas liners, and rust-proof heavy gold accessories, these bags transition seamlessly from luxury beach yachts to Lekki private lounges.
            </p>
            <ul className="space-y-3.5 pt-4 text-xs font-sans text-neutral-700">
              <li className="flex items-center gap-3 font-sans">
                <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-gold border border-gold-light font-bold">✓</span>
                Double-folded handles crafted for heavy MacBook/makeup capacity
              </li>
              <li className="flex items-center gap-3 font-sans">
                <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-gold border border-gold-light font-bold">✓</span>
                Gilded hardware locks made with anti-tarnish nickel alloys
              </li>
              <li className="flex items-center gap-3 font-sans">
                <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-gold border border-gold-light font-bold">✓</span>
                Symmetrical pockets designed for seamless iPhone access
              </li>
            </ul>

            <div className="flex gap-4 pt-4">
              <button
                onClick={() => handleNav('tote-bags')}
                className="bg-neutral-900 hover:bg-[#C5A880] text-white px-6 py-3.5 rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-colors shadow-lg cursor-pointer flex items-center gap-1.5 font-sans"
              >
                Shop Totes
              </button>
              <button
                onClick={() => handleNav('girl-bags')}
                className="bg-white hover:bg-neutral-900 text-neutral-900 hover:text-white border border-neutral-200 px-6 py-3.5 rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-all shadow-sm cursor-pointer font-sans"
              >
                Mini Clutches
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LUXURY PROMO BANNER WITH CINEMATIC FEEL */}
      <section className="relative h-96 bg-[#111] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop"
            alt="Cinematic fashion backdrop"
            className="w-full h-full object-cover object-center opacity-65"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neutral-950/70" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center px-6 space-y-5 text-white">
          <p className="text-[10px] text-gold tracking-[0.3em] font-bold uppercase font-sans">The Slogan of Confidence</p>
          <h2 className="text-2xl md:text-5xl font-serif font-black tracking-wide uppercase leading-tight text-white">
            Discover Luxury Fashion <br />That Speaks Confidence
          </h2>
          <p className="text-xs md:text-sm text-neutral-300 font-sans max-w-md mx-auto font-light">
            You do not dress up just to be seen. You dress up to command respect, reflect power, and celebrate your internal queen. Handmade for royalty.
          </p>
          <div className="pt-2">
            <button
              onClick={() => handleNav('shop')}
              className="bg-[#C5A880] hover:bg-white text-neutral-950 px-8 py-3.5 rounded-full text-xs font-bold tracking-[0.15em] uppercase transition-colors shadow-lg cursor-pointer"
            >
              Exquisite Showcase
            </button>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION WITH SMOOTH SLIDES */}
      <section className="max-w-4xl mx-auto px-6 text-center space-y-8 select-none">
        <span className="text-[11px] text-gold uppercase tracking-[0.25em] font-semibold">The Lagos Girly Tribe</span>
        
        <div className="relative h-64 md:h-52 flex items-center justify-center overflow-hidden">
          {TESTIMONIALS.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{
                opacity: currentTestimonial === index ? 1 : 0,
                x: currentTestimonial === index ? 0 : 100,
                position: currentTestimonial === index ? 'relative' : 'absolute'
              }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <p className="text-sm md:text-lg italic text-neutral-700 leading-relaxed font-serif max-w-2xl mx-auto font-medium">
                “{test.text}”
              </p>
              
              <div className="flex items-center justify-center gap-3">
                {test.avatar ? (
                  <img
                    src={test.avatar}
                    alt={test.name}
                    className="w-10 h-10 rounded-full object-cover border border-gold"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-[#C5A880]/15 flex items-center justify-center font-bold font-sans text-xs text-gold">
                    {test.name.charAt(0)}
                  </div>
                )}
                <div className="text-left font-sans">
                  <p className="text-xs font-semibold text-neutral-900 tracking-tight">{test.name}</p>
                  <p className="text-[10px] text-neutral-400 font-sans">{test.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mini dot controls */}
        <div className="flex items-center justify-center gap-3 select-none">
          <button onClick={prevTestimonial} className="p-1.5 bg-white border border-neutral-100 rounded-full hover:text-gold text-neutral-400 shrink-0">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex gap-1.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentTestimonial(i)}
                className={`w-2 h-2 rounded-full transition-all ${currentTestimonial === i ? 'w-5 bg-[#C5A880]' : 'bg-neutral-200'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
          <button onClick={nextTestimonial} className="p-1.5 bg-white border border-neutral-100 rounded-full hover:text-gold text-neutral-400 shrink-0">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 8. INSTAGRAM & TIKTOK SOCIAL FEED SECTION */}
      <section className="bg-white py-16 border-t border-b border-cream">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-1">
            <p className="text-[11px] text-gold uppercase tracking-[0.25em] font-semibold">Social Buzz</p>
            <h2 className="text-2xl md:text-3xl font-serif font-black tracking-wide text-neutral-900 uppercase">
              Tag #LagosGirly Lookbook
            </h2>
            <p className="text-xs text-neutral-500 font-sans max-w-sm mx-auto mt-1">
              Follow our daily fashion checks, BTS studio, and exclusive client fittings on Instagram & TikTok.
            </p>
          </div>

          {/* Social embeds layout grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {INSTAGRAM_TIKTOK_FEEDS.map((post) => (
              <a
                key={post.id}
                href={post.link}
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-square rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all block border border-cream"
              >
                <img
                  src={post.imageUrl}
                  alt={post.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                
                {/* Overlay details */}
                <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white gap-2 text-center p-3 select-none">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                    {post.type === 'instagram' ? <Instagram className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 ml-0.5 fill-white text-white" />}
                  </div>
                  <span className="text-[10px] tracking-widest uppercase font-semibold font-sans">{post.type}</span>
                  <p className="text-xs font-serif italic mt-0.5">{post.label}</p>
                </div>
              </a>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center select-none pt-4">
            <a
              href="https://www.instagram.com/cgd.officiall"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#C5A880]/10 hover:bg-[#C5A880]/20 text-gold px-5 py-2.5 rounded-full text-xs font-semibold lowercase font-sans border border-[#C5A880]/20"
            >
              <Instagram className="w-4 h-4 shrink-0 text-gold" />
              instagram: @cgd.officiall
            </a>
            <a
              href="https://www.tiktok.com/@chicgirldeluxe?_r=1&_t=ZS-96jbXLeYgO8"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white px-5 py-2.5 rounded-full text-xs font-semibold lowercase font-sans"
            >
              tiktok: @chicgirldeluxe
            </a>
          </div>
        </div>
      </section>

      {/* 9. SHOP THE LOOK SECTION (Highly curated extra requested feature) */}
      <section className="max-w-7xl mx-auto px-6 space-y-8 select-none text-left">
        <div>
          <span className="text-[11px] text-[#C5A880] uppercase tracking-[0.25em] font-semibold">Editorial Stylist Picks</span>
          <h2 className="text-2xl md:text-4xl font-serif font-black tracking-wide text-neutral-900 uppercase">
            Shop The Lagos Edit
          </h2>
          <p className="text-xs text-neutral-500 font-sans mt-1">
            Tap directly on our pre-matched pieces to instantly order the cohesive social look.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-cream grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Main Visual styled */}
          <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-50 border border-neutral-100">
            <img
              src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop"
              alt="Lagos rich aunt look"
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
            {/* Visual plot markers */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2">
              <span className="absolute inline-flex h-4 w-4 rounded-full bg-[#C5A880] opacity-75 animate-ping"></span>
              <button 
                onClick={() => handleProductSelect(LUXURY_PRODUCTS[0])}
                className="relative bg-[#C5A880] text-neutral-950 font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-lg text-xs"
                aria-label="Interactive model tag Tiwa Silk"
              >
                1
              </button>
            </div>
            
            <div className="absolute bottom-1/4 right-1/3">
              <span className="absolute inline-flex h-4 w-4 rounded-full bg-neutral-900 opacity-75 animate-ping"></span>
              <button 
                onClick={() => handleProductSelect(LUXURY_PRODUCTS[11])}
                className="relative bg-neutral-900 text-white font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-lg text-xs"
                aria-label="Interactive model tag Ascot chain"
              >
                2
              </button>
            </div>
          </div>

          {/* Details Column 1 */}
          <div className="space-y-4">
            <p className="text-xs font-bold tracking-widest uppercase text-neutral-400">Featured Piece 01</p>
            <div className="border border-neutral-100 rounded-2xl p-4 space-y-3 bg-[#FAF9F5]">
              <p className="text-xs text-[#C5A880] font-sans font-bold">1. Tiwa Silk Boubou & Scarf</p>
              <p className="text-xs text-neutral-600 font-sans leading-relaxed">
                The ultimate premium mulberry silk coordinate styled for elite social outings. 
              </p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-bold text-neutral-950 font-sans">₦85,000</span>
                <button
                  onClick={() => handleProductSelect(LUXURY_PRODUCTS[0])}
                  className="text-[11px] underline text-[#C5A880] font-bold uppercase tracking-widest cursor-pointer"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>

          {/* Details Column 2 */}
          <div className="space-y-4">
            <p className="text-xs font-bold tracking-widest uppercase text-neutral-400">Featured Piece 02</p>
            <div className="border border-neutral-100 rounded-2xl p-4 space-y-3 bg-[#FAF9F5]">
              <p className="text-xs text-[#C5A880] font-sans font-bold">2. Ascot Luxury Gold Chain Belt</p>
              <p className="text-xs text-neutral-600 font-sans leading-relaxed">
                The absolute accessory to define dress structures. Plated in high shine Yellow Gold.
              </p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-bold text-neutral-950 font-sans">₦15,000</span>
                <button
                  onClick={() => handleProductSelect(LUXURY_PRODUCTS[11])}
                  className="text-[11px] underline text-[#C5A880] font-bold uppercase tracking-widest cursor-pointer"
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
