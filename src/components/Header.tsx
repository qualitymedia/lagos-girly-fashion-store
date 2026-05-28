/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Page } from '../types';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  Menu, 
  X, 
  Sparkles,
  ShoppingBag as CartIcon,
  Home as HomeIcon,
  BookOpen as AboutIcon,
  PhoneCall as ContactIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenSearch: () => void;
}

export default function Header({
  currentPage,
  setCurrentPage,
  cartCount,
  wishlistCount,
  onOpenSearch
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationLinks: { label: string; page: Page; badge?: string }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Shop All', page: 'shop' },
    { label: 'Women Collection', page: 'women', badge: 'Luxe' },
    { label: 'Kids Collection', page: 'kids' },
    { label: 'Tote Bags', page: 'tote-bags' },
    { label: 'Girl Bags', page: 'girl-bags' },
    { label: 'Best Sellers', page: 'best-sellers', badge: 'Hot' },
    { label: 'New Arrivals', page: 'new-arrivals' },
    { label: 'About Us', page: 'about' },
    { label: 'Contact', page: 'contact' }
  ];

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top micro announcement bar */}
      <div className="bg-neutral-950 text-[#C5A880] py-2 px-4 text-center text-[10px] tracking-[0.2em] font-medium uppercase font-sans flex items-center justify-center gap-1.5 border-b border-neutral-900 leading-none">
        <Sparkles className="w-3 h-3 animate-pulse text-gold" />
        FREE WORLDWIDE COURIER & LAGOS SAME DAY DELIVERY ON ORDERS OVER ₦150,000 / $200
      </div>

      {/* Main Luxury Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-cream py-4 px-4 md:px-8 flex items-center justify-between transition-all duration-300">
        {/* Left Side: Hamburg Menu on Mobile, Direct Categories on Desktop */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 -ml-2 text-neutral-900 hover:text-gold transition-colors md:hidden"
            aria-label="Toggle Navigation Drawer"
            id="mobile-drawer-toggle"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Slogan details for luxury look on desktop */}
          <p className="hidden lg:block text-[9px] text-neutral-400 font-medium tracking-[0.15em] uppercase font-sans">
            Lekki • Ikoyi • London
          </p>
        </div>

        {/* Center: Luxe Feminine Symmetrical Branding Logo */}
        <div className="flex flex-col items-center select-none cursor-pointer group" onClick={() => handleNavClick('home')}>
          <h1 className="text-xl md:text-2xl font-serif font-black tracking-[0.14em] text-neutral-900 uppercase leading-none group-hover:text-gold transition-colors">
            LAGOS GIRLY
          </h1>
          <p className="text-[9px] tracking-[0.35em] text-[#C5A880] uppercase mt-1 font-sans font-semibold leading-none text-center">
            Fashion Store
          </p>
        </div>

        {/* Right Side Actions for Quick Checkout & Search */}
        <div className="flex items-center gap-1.5 md:gap-3">
          {/* Elegant Search Trigger */}
          <button
            onClick={onOpenSearch}
            className="p-2 text-neutral-700 hover:text-gold transition-colors shrink-0"
            aria-label="Search Collection"
            id="global-search-btn"
          >
            <Search className="w-4 h-4 md:w-5 h-5" />
          </button>

          {/* Wishlist Icon */}
          <button
            onClick={() => handleNavClick('wishlist')}
            className="p-2 text-neutral-700 hover:text-[#C5A880] transition-colors relative"
            aria-label="Wishlist items"
            id="header-wishlist-btn"
          >
            <Heart className={`w-4 h-4 md:w-5 h-5 ${currentPage === 'wishlist' ? 'fill-[#C5A880] text-[#C5A880]' : ''}`} />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#C5A880] text-white text-[8px] font-sans font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Icon Drawer Trigger */}
          <button
            onClick={() => handleNavClick('cart')}
            className="p-2 text-neutral-700 hover:text-gold transition-colors relative"
            aria-label="Bag items"
            id="header-cart-btn"
          >
            <ShoppingBag className={`w-4 h-4 md:w-5 h-5 ${currentPage === 'cart' ? 'fill-neutral-900 text-neutral-900' : ''}`} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-neutral-900 text-[#C5A880] text-[8px] font-sans font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Desktop Secondary Menu Bar for full 14 links aesthetic */}
      <nav className="hidden md:flex bg-white py-3 border-b border-cream justify-center gap-8 font-sans text-xs tracking-[0.18em] uppercase font-semibold text-neutral-700 select-none">
        {navigationLinks.slice(0, 8).map((link) => (
          <button
            key={link.page}
            onClick={() => handleNavClick(link.page)}
            className={`hover:text-[#C5A880] transition-colors relative pb-1 ${
              currentPage === link.page ? 'text-[#C5A880] font-sans font-extrabold border-b border-[#C5A880]' : ''
            }`}
          >
            {link.label}
            {link.badge && (
              <span className="absolute -top-3.5 -right-3.5 bg-neutral-100 text-neutral-900 text-[8px] px-1 border border-[#C5A880]/30 rounded-sm font-light scale-80 uppercase tracking-widest leading-none">
                {link.badge}
              </span>
            )}
          </button>
        ))}
        {/* Supporting Pages in sub dropdown style or inline link */}
        <button
          onClick={() => handleNavClick('about')}
          className={`hover:text-[#C5A880] transition-colors pb-1 ${currentPage === 'about' ? 'text-[#C5A880] font-bold border-b border-[#C5A880]' : ''}`}
        >
          About
        </button>
        <button
          onClick={() => handleNavClick('contact')}
          className={`hover:text-[#C5A880] transition-colors pb-1 ${currentPage === 'contact' ? 'text-[#C5A880] font-bold border-b border-[#C5A880]' : ''}`}
        >
          Contact
        </button>
      </nav>

      {/* Symmetrical Drawer navigation for mobile screens */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-50 class-backdrop"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-white z-50 p-6 shadow-2xl overflow-y-auto flex flex-col font-sans"
            >
              <div className="flex items-center justify-between pb-6 border-b border-cream">
                <div>
                  <h3 className="text-sm font-serif font-black tracking-widest text-neutral-900 uppercase">LAGOS GIRLY</h3>
                  <p className="text-[8px] tracking-[0.2em] text-[#C5A880] uppercase mt-0.5 leading-none">Luxury Store</p>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-full text-neutral-500 hover:text-black hover:bg-neutral-50"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-5 py-8">
                {navigationLinks.map((link) => (
                  <button
                    key={link.page}
                    onClick={() => handleNavClick(link.page)}
                    className="text-left py-1 text-sm font-medium tracking-[0.14em] uppercase hover:text-gold text-neutral-800 flex items-center justify-between"
                  >
                    <span className={currentPage === link.page ? 'text-[#C5A880] font-sans font-bold' : ''}>
                      {link.label}
                    </span>
                    {link.badge && (
                      <span className="bg-[#C5A880]/10 text-[#C5A880] text-[9px] px-2 py-0.5 rounded-full font-sans font-semibold">
                        {link.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Mobile Drawer Bottom details for high styling */}
              <div className="mt-auto pt-6 border-t border-cream space-y-3">
                <p className="text-[10px] text-neutral-400 tracking-widest uppercase text-center font-semibold">
                  CHIC GIRL DELUXE
                </p>
                <div className="text-center">
                  <p className="text-xs text-neutral-600 font-sans">Enquiries: 08133862772</p>
                  <p className="text-[10px] text-neutral-400 mt-1 font-sans">Instagram: @cgd.officiall</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* MOBILE PERSISTENT BOTTOM COHESIVE TABBAR
          Perfect responsive integration because users arrive directly via Instagram, TikTok and WhatsApp */}
      <div className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-cream shadow-[0_-4px_16px_rgba(0,0,0,0.03)] py-2 px-6 flex items-center justify-between z-40">
        <button
          onClick={() => handleNavClick('home')}
          className={`flex flex-col items-center gap-1 text-center font-sans ${currentPage === 'home' ? 'text-gold' : 'text-neutral-500 hover:text-neutral-900'}`}
        >
          <HomeIcon className="w-5 h-5" />
          <span className="text-[9px] tracking-wide font-sans mt-0.5 font-bold">Home</span>
        </button>
        <button
          onClick={() => handleNavClick('shop')}
          className={`flex flex-col items-center gap-1 text-center font-sans ${currentPage === 'shop' ? 'text-gold' : 'text-neutral-500 hover:text-neutral-900'}`}
        >
          <CartIcon className="w-5 h-5" />
          <span className="text-[9px] tracking-wide font-sans mt-0.5 font-bold">Shop</span>
        </button>
        <button
          onClick={() => handleNavClick('wishlist')}
          className={`flex flex-col items-center gap-1 text-center font-sans ${currentPage === 'wishlist' ? 'text-gold' : 'text-neutral-500 hover:text-neutral-900'}`}
        >
          <div className="relative">
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-gold text-white text-[7px] font-sans font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </div>
          <span className="text-[9px] tracking-wide font-sans mt-0.5 font-bold">Favorites</span>
        </button>
        <button
          onClick={() => handleNavClick('cart')}
          className={`flex flex-col items-center gap-1 text-center font-sans ${currentPage === 'cart' ? 'text-gold' : 'text-neutral-500 hover:text-neutral-900'}`}
        >
          <div className="relative">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-neutral-900 text-gold text-[7px] font-sans font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[9px] tracking-wide font-sans mt-0.5 font-bold">Bag</span>
        </button>
        <button
          onClick={() => handleNavClick('contact')}
          className={`flex flex-col items-center gap-1 text-center font-sans ${currentPage === 'contact' ? 'text-gold' : 'text-neutral-500 hover:text-neutral-900'}`}
        >
          <ContactIcon className="w-5 h-5" />
          <span className="text-[9px] tracking-wide font-sans mt-0.5 font-bold">Contact</span>
        </button>
      </div>
    </>
  );
}
