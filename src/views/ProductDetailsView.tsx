/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Product, Page, Review } from '../types';
import { LUXURY_PRODUCTS } from '../data';
import ProductCard from '../components/ProductCard';
import { 
  Star, 
  Heart, 
  ShoppingBag, 
  Truck, 
  ShieldCheck, 
  RotateCcw, 
  Check, 
  Sparkles,
  ChevronRight,
  User,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductDetailsViewProps {
  product: Product;
  setCurrentPage: (page: Page) => void;
  setSelectedProduct: (product: Product | null) => void;
  onAddToCart: (product: Product, size: string, color: string, qty: number) => void;
  onAddToWishlist: (product: Product, e: React.MouseEvent) => void;
  wishlistedIds: string[];
}

export default function ProductDetailsView({
  product,
  setCurrentPage,
  setSelectedProduct,
  onAddToCart,
  onAddToWishlist,
  wishlistedIds
}: ProductDetailsViewProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [addedNotify, setAddedNotify] = useState(false);

  // Local reviews initialized with mock data that users can append live feedback to
  const [localReviews, setLocalReviews] = useState<Review[]>(product.reviews);

  const isLiked = wishlistedIds.includes(product.id);

  const relatedProducts = useMemo(() => {
    return LUXURY_PRODUCTS.filter(p => p.id !== product.id && p.collection === product.collection).slice(0, 3);
  }, [product]);

  const handleProductSelect = (p: Product) => {
    setSelectedProduct(p);
    setActiveImageIdx(0);
    setSelectedSize(p.sizes[0]);
    setSelectedColor(p.colors[0]);
    setQuantity(1);
    setLocalReviews(p.reviews);
    setReviewSuccess(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCartClick = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setAddedNotify(true);
    setTimeout(() => {
      setAddedNotify(false);
    }, 4000);
  };

  const handleBuyNowClick = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setCurrentPage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWriteReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewName.trim() && reviewText.trim()) {
      const newRev: Review = {
        id: `rev-${Date.now()}`,
        author: reviewName,
        rating: reviewRating,
        text: reviewText,
        date: new Date().toISOString().split('T')[0]
      };
      setLocalReviews([newRev, ...localReviews]);
      setReviewName('');
      setReviewText('');
      setReviewSuccess(true);
    }
  };

  return (
    <div className="pb-24 font-sans max-w-7xl mx-auto px-6 pt-6 select-none">
      
      {/* Symmetrical Breadcrumbs header navigation */}
      <nav className="flex items-center gap-1.5 text-[10px] tracking-wide text-neutral-400 uppercase font-sans mb-8">
        <button onClick={() => setCurrentPage('home')} className="hover:text-black">Home</button>
        <ChevronRight className="w-3 h-3 text-neutral-300" />
        <button onClick={() => setCurrentPage('shop')} className="hover:text-black">Shop</button>
        <ChevronRight className="w-3 h-3 text-neutral-300" />
        <span className="text-neutral-500 font-sans font-semibold normal-case truncate">{product.name}</span>
      </nav>

      {/* Primary Detail Blocks Layout (Split Gallery & Settings column) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start text-left">
        
        {/* Gallery section */}
        <div className="space-y-4">
          <div className="bg-[#FAF9F5] border border-cream rounded-3xl overflow-hidden aspect-[3/4] shadow-sm relative group">
            <motion.img
              key={activeImageIdx}
              initial={{ opacity: 0.8 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              src={product.images[activeImageIdx]}
              alt={product.name}
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
            {/* Quick status stamp */}
            <span className="absolute top-4 left-4 bg-neutral-950 text-[#C5A880] text-[9px] font-sans font-bold tracking-widest px-3 py-1 rounded-full border border-neutral-900 shadow uppercase leading-none">
              {product.material}
            </span>
          </div>

          {/* Thumbnail row */}
          <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none justify-start select-none">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIdx(idx)}
                className={`w-20 h-24 rounded-2xl overflow-hidden bg-neutral-100 border-2 transition-all cursor-pointer flex-shrink-0 ${
                  activeImageIdx === idx ? 'border-[#C5A880] scale-95 shadow-md' : 'border-transparent hover:border-neutral-200'
                }`}
              >
                <img src={img} alt="Product variant thumbnail" className="w-full h-full object-cover object-top" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Configurations column */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs text-gold uppercase tracking-[0.2em] font-bold font-sans">
              Exclusive {product.category} Boutique
            </span>
            <h1 className="text-2xl md:text-4xl font-serif font-black tracking-wide text-neutral-950 uppercase leading-none">
              {product.name}
            </h1>
            
            {/* Real ratings visual display */}
            <div className="flex items-center gap-2 font-sans pt-1">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-amber-500' : 'text-neutral-200'}`} />
                ))}
              </div>
              <span className="text-xs text-neutral-700 font-sans font-medium">{product.rating}</span>
              <span className="text-xs text-neutral-400 font-sans">•</span>
              <span className="text-xs text-neutral-400 font-sans font-medium">{localReviews.length} Custom Reviews</span>
            </div>
          </div>

          {/* Luxury Pricing */}
          <div className="py-4 border-t border-b border-[#faf9f5] flex items-baseline justify-between">
            <div>
              <div className="flex items-baseline gap-3">
                <span className="text-2xl md:text-3xl font-bold font-sans text-neutral-950">
                  ₦{product.price.toLocaleString()}
                </span>
                {product.oldPrice && (
                  <span className="text-sm text-neutral-400 line-through font-sans">
                    ₦{product.oldPrice.toLocaleString()}
                  </span>
                )}
              </div>
              <p className="text-xs text-neutral-400 font-sans mt-1">Approx. ${(product.price / 750).toFixed(0)} USD for international orders</p>
            </div>
            
            <div className="text-right">
              {product.inStock ? (
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-semibold bg-emerald-50 px-3 py-1 rounded-full select-none leading-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  Instantly Available
                </span>
              ) : (
                <span className="text-xs text-neutral-400 bg-neutral-100 px-3 py-1 rounded-full uppercase tracking-wider font-semibold leading-none">
                  Pre-order / Out of Stock
                </span>
              )}
            </div>
          </div>

          {/* Description details */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#C5A880]">The Design Blueprint</h4>
            <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">
              {product.description}
            </p>
          </div>

          {/* Variant selections */}
          <div className="space-y-4 pt-3">
            {/* Color swatches */}
            <div className="space-y-2 text-left">
              <span className="text-[10px] text-neutral-400 font-bold tracking-widest uppercase font-sans">Luxury Colorway</span>
              <div className="flex flex-wrap gap-2 select-none">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`text-xs px-3.5 py-1.5 rounded-full border font-sans font-medium transition-all cursor-pointer ${
                      selectedColor === c
                        ? 'bg-neutral-950 text-white border-neutral-950 shadow-md'
                        : 'bg-white text-neutral-600 border-neutral-100 hover:border-gold'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Size capsule layout */}
            <div className="space-y-2 text-left">
              <span className="text-[10px] text-neutral-400 font-bold tracking-widest uppercase font-sans">Fit Sizing selection</span>
              <div className="flex flex-wrap gap-2 select-none">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`text-xs px-3.5 py-1.5 rounded-xl border font-sans font-bold transition-all cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-[#C5A880] text-white border-[#C5A880] shadow-md'
                        : 'bg-white text-neutral-600 border-neutral-100 hover:border-neutral-300'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity select counter */}
            <div className="space-y-2 text-left w-32">
              <span className="text-[10px] text-neutral-400 font-bold tracking-widest uppercase font-sans">Quantity</span>
              <div className="flex items-center rounded-xl bg-[#FAF9F5] border border-neutral-100 p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-neutral-500 hover:bg-white select-none shrink-0"
                >
                  -
                </button>
                <span className="flex-grow text-center text-xs font-semibold text-neutral-950 font-sans">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-neutral-500 hover:bg-white select-none shrink-0"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Action Triggers with feedback banners */}
          <div className="pt-4 flex flex-col gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={handleAddToCartClick}
                className="bg-neutral-950 hover:bg-neutral-900 border border-neutral-950 text-white py-4 rounded-xl text-xs font-bold font-sans tracking-[0.15em] uppercase transition-colors shadow-lg cursor-pointer flex items-center justify-center gap-2"
                id="details-add-to-cart-btn"
              >
                <ShoppingBag className="w-4 h-4 text-[#C5A880]" />
                Add To Bag
              </button>

              <button
                onClick={handleBuyNowClick}
                className="bg-[#C5A880] hover:bg-neutral-950 text-white hover:text-white border border-[#C5A880] py-4 rounded-xl text-xs font-bold font-sans tracking-[0.15em] uppercase transition-all shadow-md cursor-pointer"
                id="details-buy-now-btn"
              >
                Order & Checkout
              </button>
            </div>

            <button
              onClick={(e) => onAddToWishlist(product, e)}
              className="w-full bg-white hover:bg-[#FAF9F5] border border-neutral-100 py-3.5 rounded-xl text-xs font-bold font-sans tracking-[0.12em] uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer text-neutral-700"
              id="details-wishlist-toggle"
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : 'text-neutral-500'}`} />
              {isLiked ? 'Favoured in Wishlist' : 'Add To Wishlist'}
            </button>

            {/* Notification triggers */}
            <AnimatePresence>
              {addedNotify && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="bg-neutral-900 text-white rounded-xl p-3 flex items-center gap-3 border border-neutral-800"
                >
                  <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center text-white text-[10px] shrink-0 font-bold">✓</div>
                  <div className="text-left">
                    <p className="text-xs font-bold tracking-wide">Aunty, item added successfully!</p>
                    <p className="text-[10px] text-neutral-400 font-sans mt-0.5">Sized {selectedSize} in {selectedColor} is safe in your shopping bag.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Core materials details & Shipping sheets */}
          <div className="pt-6 border-t border-[#faf9f5] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-neutral-600">
            <div className="flex gap-3 items-start">
              <Truck className="w-5 h-5 text-gold shrink-0 stroke-1" />
              <div>
                <h5 className="font-semibold text-neutral-900 font-sans">Lagos Dispatch & Shipping</h5>
                <p className="text-[11px] leading-relaxed font-sans mt-0.5 font-light">
                  Same day delivery across Lekki, Ikoyi & Ikeja. Countrywide courier delivers under 2-3 business days.
                </p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <ShieldCheck className="w-5 h-5 text-gold shrink-0 stroke-1" />
              <div>
                <h5 className="font-semibold text-neutral-900 font-sans">Guaranteed Quality</h5>
                <p className="text-[11px] leading-relaxed font-sans mt-0.5 font-light">
                  Every seam is hand-inspected in our Lekki studio for perfect stitch alignment before deployment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exquisite detail tabs (Blueprint metrics checklist) */}
      <section className="mt-16 bg-white border border-cream rounded-3xl p-6 md:p-8 text-left space-y-4">
        <h3 className="text-lg font-serif font-bold text-neutral-950 uppercase tracking-widest">Atelier Specifications</h3>
        <p className="text-xs text-neutral-500 font-sans max-w-xl font-light">
          We use high-index Italian finishes, raw luxury silks, and authentic hand-finished wax dye Indigo structures. Review key tailoring notes below:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans text-neutral-700">
          {product.details.map((detail, idx) => (
            <div key={idx} className="flex gap-2.5 items-center bg-[#FAF9F5] border border-[#faf9f5] p-3 rounded-xl font-sans font-medium">
              <span className="w-2 h-2 rounded-full bg-gold shrink-0" />
              <span className="font-sans">{detail}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Dynamic Feedback Review Section */}
      <section className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12 items-start text-left">
        {/* Left Column: Review Form */}
        <div className="lg:col-span-1 bg-[#FAF9F5] border border-cream p-6 rounded-3xl space-y-4 shadow-sm">
          <div className="space-y-1">
            <h4 className="text-base font-serif font-bold text-neutral-950 uppercase tracking-wide">Write A Review</h4>
            <p className="text-[11px] text-neutral-400 font-sans font-light">Tell the Lagos Girly tribe about your experience of the design structure.</p>
          </div>

          <form onSubmit={handleWriteReview} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest font-sans block">Your Name</label>
              <input
                type="text"
                required
                value={reviewName}
                onChange={(e) => setReviewName(e.target.value)}
                placeholder="Aunty, your name..."
                className="w-full bg-white border border-neutral-100 rounded-xl px-3.5 py-2.5 text-xs text-neutral-900 focus:outline-none focus:border-[#C5A880] transition-colors"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest font-sans block">Rating</label>
              <div className="flex gap-1 select-none pt-1">
                {[1, 2, 3, 4, 5].map((stars) => (
                  <button
                    key={stars}
                    type="button"
                    onClick={() => setReviewRating(stars)}
                    className="p-1 hover:scale-110 transition-transform shrink-0"
                    aria-label={`Rate ${stars} stars`}
                  >
                    <Star className={`w-5 h-5 ${stars <= reviewRating ? 'fill-amber-500 text-amber-500' : 'text-neutral-200'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest font-sans block">Review Comment</label>
              <textarea
                required
                rows={4}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Write your constructive feedback about fabric density, fitting, design layout or logistics..."
                className="w-full bg-white border border-neutral-100 rounded-xl px-3.5 py-2.5 text-xs text-neutral-900 focus:outline-none focus:border-[#C5A880] transition-colors font-sans"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-neutral-900 hover:bg-[#C5A880] text-white py-3 rounded-xl text-xs font-bold font-sans tracking-[0.1em] uppercase transition-colors cursor-pointer"
            >
              Post Feedback
            </button>

            {reviewSuccess && (
              <p className="text-emerald-600 text-[10px] flex items-center gap-1 font-sans font-semibold pt-1">
                ✓ Symmetrical review appended below successfully! Thank you.
              </p>
            )}
          </form>
        </div>

        {/* Right Column: Review Feed list */}
        <div className="lg:col-span-2 space-y-4">
          <div className="border-b border-cream pb-3 flex items-center justify-between">
            <h4 className="text-sm font-serif font-bold text-neutral-950 uppercase tracking-widest">
              Verified Tribe Feed ({localReviews.length})
            </h4>
          </div>

          {localReviews.length > 0 ? (
            <div className="space-y-4 max-h-[480px] overflow-y-auto pr-2">
              {localReviews.map((rev) => (
                <div key={rev.id} className="bg-white border border-cream p-4 rounded-2xl shadow-sm space-y-2 text-left">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#FAF9F5] flex items-center justify-center border border-neutral-100 shrink-0">
                        {rev.avatar ? (
                          <img src={rev.avatar} alt={rev.author} className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                        ) : (
                          <User className="w-4 h-4 text-gold" style={{ strokeWidth: '1.5' }} />
                        )}
                      </div>
                      <div className="text-left font-sans">
                        <p className="text-xs font-bold text-neutral-900 leading-none">{rev.author}</p>
                        <p className="text-[9px] text-neutral-400 mt-0.5 leading-none">{rev.date}</p>
                      </div>
                    </div>
                    {/* Stars visual */}
                    <div className="flex text-amber-500 shrink-0">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs font-sans text-neutral-600 leading-relaxed font-light">
                    {rev.text}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-cream text-neutral-400">
              <p className="text-xs font-sans font-medium">No customer reviews yet. Be the first to express your love!</p>
            </div>
          )}
        </div>
      </section>

      {/* Related Products horizontal tray */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 space-y-8">
          <div className="border-b border-cream pb-3 text-left">
            <h3 className="text-base md:text-xl font-serif font-black tracking-widest text-neutral-950 uppercase">
              You May Also Adore
            </h3>
            <p className="text-neutral-400 text-xs font-sans mt-0.5 font-light">Coordinate looks to complete your premium luxury statement.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <div key={p.id}>
                <ProductCard
                  product={p}
                  onSelect={handleProductSelect}
                  onAddToWishlist={onAddToWishlist}
                  isWishlisted={wishlistedIds.includes(p.id)}
                  onQuickAdd={(item, size, color, e) => {
                    onAddToCart(item, size, color, 1);
                    setAddedNotify(true);
                    setTimeout(() => setAddedNotify(false), 4000);
                  }}
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
