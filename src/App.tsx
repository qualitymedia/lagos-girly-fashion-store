/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Page, Product, CartItem } from './types';
import { LUXURY_PRODUCTS, syncLuxuryProducts } from './data';

// Component imports
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import SearchModal from './components/SearchModal';

// Views imports
import HomeView from './views/HomeView';
import ShopView from './views/ShopView';
import ProductDetailsView from './views/ProductDetailsView';
import CartView from './views/CartView';
import WishlistView from './views/WishlistView';
import CheckoutView from './views/CheckoutView';
import AboutView from './views/AboutView';
import ContactView from './views/ContactView';
import AdminView from './views/AdminView';

import { Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState<Product[]>(LUXURY_PRODUCTS);

  // Sync Products from server on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (data.success && data.products && data.products.length > 0) {
          syncLuxuryProducts(data.products);
          setProducts(data.products);
        }
      } catch (err) {
        console.warn('Backend server cold start or offline, using default local data:', err);
      }
    };
    fetchProducts();
  }, [currentPage]); // Re-fetch on pages transitions to ensure fresh admin edits are visible everywhere!

  // Load persistence cart & wishlist
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('lg_cart_v2');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistedIds, setWishlistedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lg_wishlist_v2');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Keep localStorage up to date
  useEffect(() => {
    localStorage.setItem('lg_cart_v2', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('lg_wishlist_v2', JSON.stringify(wishlistedIds));
  }, [wishlistedIds]);

  // Simulate Page Transitions with a luxurious, fast-loading skeleton loader
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, [currentPage]);

  // Derive wishlist objects
  const wishlistItems = useMemo(() => {
    return products.filter((p) => wishlistedIds.includes(p.id));
  }, [wishlistedIds, products]);

  // Handlers for cart and wishlists
  const handleAddToCart = (product: Product, size: string, color: string, qty: number) => {
    const itemId = `${product.id}-${size}-${color}`;
    setCartItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === itemId);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += qty;
        return updated;
      } else {
        return [...prev, { id: itemId, product, selectedSize: size, selectedColor: color, quantity: qty }];
      }
    });
  };

  const handleQuickAdd = (product: Product, size: string, color: string, e: React.MouseEvent) => {
    e.stopPropagation();
    handleAddToCart(product, size, color, 1);
  };

  const handleUpdateQty = (itemId: string, qty: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: qty } : item))
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleAddToWishlist = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    setWishlistedIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      } else {
        return [...prev, product.id];
      }
    });
  };

  const handleSelectProductFromSearch = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Main layout router
  const renderCurrentView = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomeView
            setCurrentPage={setCurrentPage}
            setSelectedProduct={setSelectedProduct}
            onAddToWishlist={handleAddToWishlist}
            wishlistedIds={wishlistedIds}
            onQuickAdd={handleQuickAdd}
          />
        );
      
      case 'shop':
        return (
          <ShopView
            setCurrentPage={setCurrentPage}
            setSelectedProduct={setSelectedProduct}
            onAddToWishlist={handleAddToWishlist}
            wishlistedIds={wishlistedIds}
            onQuickAdd={handleQuickAdd}
          />
        );

      case 'women':
        return (
          <ShopView
            initialCollection="women"
            setCurrentPage={setCurrentPage}
            setSelectedProduct={setSelectedProduct}
            onAddToWishlist={handleAddToWishlist}
            wishlistedIds={wishlistedIds}
            onQuickAdd={handleQuickAdd}
          />
        );

      case 'kids':
        return (
          <ShopView
            initialCollection="kids"
            setCurrentPage={setCurrentPage}
            setSelectedProduct={setSelectedProduct}
            onAddToWishlist={handleAddToWishlist}
            wishlistedIds={wishlistedIds}
            onQuickAdd={handleQuickAdd}
          />
        );

      case 'tote-bags':
        return (
          <ShopView
            initialCollection="totes"
            setCurrentPage={setCurrentPage}
            setSelectedProduct={setSelectedProduct}
            onAddToWishlist={handleAddToWishlist}
            wishlistedIds={wishlistedIds}
            onQuickAdd={handleQuickAdd}
          />
        );

      case 'girl-bags':
        return (
          <ShopView
            initialCollection="girlbands"
            setCurrentPage={setCurrentPage}
            setSelectedProduct={setSelectedProduct}
            onAddToWishlist={handleAddToWishlist}
            wishlistedIds={wishlistedIds}
            onQuickAdd={handleQuickAdd}
          />
        );

      case 'best-sellers':
        return (
          <ShopView
            initialTag="BEST SELLER"
            setCurrentPage={setCurrentPage}
            setSelectedProduct={setSelectedProduct}
            onAddToWishlist={handleAddToWishlist}
            wishlistedIds={wishlistedIds}
            onQuickAdd={handleQuickAdd}
          />
        );

      case 'new-arrivals':
        return (
          <ShopView
            initialTag="NEW ARRIVAL"
            setCurrentPage={setCurrentPage}
            setSelectedProduct={setSelectedProduct}
            onAddToWishlist={handleAddToWishlist}
            wishlistedIds={wishlistedIds}
            onQuickAdd={handleQuickAdd}
          />
        );

      case 'product-details':
        if (!selectedProduct) {
          return (
            <ShopView
              setCurrentPage={setCurrentPage}
              setSelectedProduct={setSelectedProduct}
              onAddToWishlist={handleAddToWishlist}
              wishlistedIds={wishlistedIds}
              onQuickAdd={handleQuickAdd}
            />
          );
        }
        return (
          <ProductDetailsView
            product={selectedProduct}
            setCurrentPage={setCurrentPage}
            setSelectedProduct={setSelectedProduct}
            onAddToCart={handleAddToCart}
            onAddToWishlist={handleAddToWishlist}
            wishlistedIds={wishlistedIds}
          />
        );

      case 'cart':
        return (
          <CartView
            cartItems={cartItems}
            setCurrentPage={setCurrentPage}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
          />
        );

      case 'wishlist':
        return (
          <WishlistView
            wishlistItems={wishlistItems}
            setCurrentPage={setCurrentPage}
            onRemoveFromWishlist={handleAddToWishlist}
            onAddToCart={handleAddToCart}
          />
        );

      case 'checkout':
        return (
          <CheckoutView
            cartItems={cartItems}
            setCurrentPage={setCurrentPage}
            onClearCart={handleClearCart}
          />
        );

      case 'about':
        return <AboutView setCurrentPage={setCurrentPage} />;

      case 'contact':
        return <ContactView />;

      case 'admin':
        return (
          <AdminView
            setCurrentPage={setCurrentPage}
            allProducts={products}
            setAllProducts={setProducts}
          />
        );

      default:
        return (
          <HomeView
            setCurrentPage={setCurrentPage}
            setSelectedProduct={setSelectedProduct}
            onAddToWishlist={handleAddToWishlist}
            wishlistedIds={wishlistedIds}
            onQuickAdd={handleQuickAdd}
          />
        );
    }
  };

  const totalCartQty = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div id="lagos-girly-root" className="min-h-screen flex flex-col justify-between bg-cream text-neutral-900 font-sans selection:bg-[#C5A880]/10 selection:text-neutral-900 antialiased">
      <div>
        {/* Core Global Header bar */}
        <Header
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          cartCount={totalCartQty}
          wishlistCount={wishlistItems.length}
          onOpenSearch={() => setSearchModalOpen(true)}
        />

        {/* Global Floating Contact Help widget */}
        <WhatsAppButton />

        {/* Search Engine Modal Overlay */}
        <SearchModal
          isOpen={searchModalOpen}
          onClose={() => setSearchModalOpen(false)}
          onSelectProduct={handleSelectProductFromSearch}
        />

        {/* View Transition Canvas Container */}
        <main className="flex-grow">
          <AnimatePresence mode="wait">
            {isLoading ? (
              /* High-end loading animation placeholder skeleton */
              <motion.div
                key="loading-skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center min-h-[60vh] text-center"
              >
                <div className="relative flex items-center justify-center w-16 h-16">
                  {/* Outer spinning gold orbits */}
                  <span className="absolute inline-flex h-full w-full rounded-full border border-gold/30 border-t-gold animate-spin" />
                  <Sparkles className="w-5 h-5 text-gold animate-pulse shrink-0" />
                </div>
                <p className="text-[10px] tracking-[0.2em] font-medium text-[#C5A880] uppercase mt-4 animate-pulse font-sans">
                  LUXURY LOADING ATELIER...
                </p>
              </motion.div>
            ) : (
              /* Staggered beautiful entry of real catalog data */
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              >
                {renderCurrentView()}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Symmetrical exquisite footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
