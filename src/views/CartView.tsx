/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CartItem, Page } from '../types';
import { ShoppingBag, ArrowRight, Trash2, Shield, Percent, Truck } from 'lucide-react';
import { motion } from 'motion/react';

interface CartViewProps {
  cartItems: CartItem[];
  setCurrentPage: (page: Page) => void;
  onUpdateQty: (itemId: string, qty: number) => void;
  onRemoveItem: (itemId: string) => void;
}

export default function CartView({
  cartItems,
  setCurrentPage,
  onUpdateQty,
  onRemoveItem
}: CartViewProps) {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  const subtotal = cartItems.reduce((acc, curr) => acc + (curr.product.price * curr.quantity), 0);
  const shippingCost = subtotal >= 150000 || subtotal === 0 ? 0 : 5000;
  const discountAmt = Math.round(subtotal * (discountPercent / 100));
  const finalTotal = subtotal - discountAmt + shippingCost;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');
    const code = promoCode.trim().toUpperCase();

    if (code === 'LAGOSGIRLY10') {
      setDiscountPercent(10);
      setPromoSuccess('Aunty, 10% discount has been unlocked successfully! 🎉');
      setPromoCode('');
    } else if (code === 'LEKKIVIP') {
      setDiscountPercent(15);
      setPromoSuccess('Lekki VIP 15% discount has been unlocked! ✨');
      setPromoCode('');
    } else if (code === '') {
      setPromoError('Please enter a valid luxury promo code.');
    } else {
      setPromoError('Ah, that luxury code seems to be expired or incorrect.');
    }
  };

  const handleCheckoutRedirect = () => {
    setCurrentPage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pb-24 font-sans max-w-7xl mx-auto px-6 pt-6 select-none">
      <div className="text-left mb-8 border-b border-cream pb-3">
        <h1 className="text-2xl md:text-4xl font-serif font-black tracking-wide text-neutral-950 uppercase leading-none">
          Your Shopping Bag
        </h1>
        <p className="text-xs text-neutral-400 font-sans mt-0.5">Review items currently reserved and awaiting checkout.</p>
      </div>

      {cartItems.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start text-left">
          {/* Left Column: Bag item list */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => {
              const itemTotal = item.product.price * item.quantity;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl p-5 border border-cream shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-5 items-stretch sm:items-center relative"
                >
                  {/* Item Image */}
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full sm:w-28 aspect-[3/4] object-cover object-top rounded-2xl cursor-pointer"
                    referrerPolicy="no-referrer"
                  />

                  {/* Content details */}
                  <div className="flex-grow space-y-1">
                    <p className="text-[10px] text-gold uppercase tracking-widest font-bold">
                      {item.product.material}
                    </p>
                    <h3 className="text-sm font-serif font-bold text-neutral-900 uppercase tracking-wide">
                      {item.product.name}
                    </h3>
                    <div className="flex gap-4 text-[10px] text-neutral-400 font-sans font-medium uppercase pt-0.5">
                      <span>Size: <strong className="text-neutral-800 font-bold">{item.selectedSize.replace('(S-XXL)', '')}</strong></span>
                      <span>Color: <strong className="text-neutral-800 font-bold">{item.selectedColor}</strong></span>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-bold text-neutral-900 font-sans pt-1">
                      <span>₦{item.product.price.toLocaleString()}</span>
                      <span className="text-neutral-300 font-normal">each</span>
                    </div>
                  </div>

                  {/* Quantity and Actions ROW */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 border-t sm:border-t-0 pt-4 sm:pt-0 border-cream shrink-0">
                    {/* Counter widget */}
                    <div className="flex items-center rounded-xl bg-[#FAF9F5] border border-neutral-100 p-1 w-28">
                      <button
                        onClick={() => onUpdateQty(item.id, Math.max(1, item.quantity - 1))}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-neutral-500 hover:bg-white select-none"
                      >
                        -
                      </button>
                      <span className="flex-grow text-center text-xs font-bold text-neutral-950 font-sans">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-neutral-500 hover:bg-white select-none"
                      >
                        +
                      </button>
                    </div>

                    {/* Total line item & remove button */}
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-neutral-900 font-sans">
                        ₦{itemTotal.toLocaleString()}
                      </span>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="p-2 rounded-lg text-neutral-400 hover:text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Micro warning about cart reservation */}
            <p className="text-[10px] text-neutral-400 leading-relaxed font-sans mt-3 text-center sm:text-left">
              * Please note: Adding high-end coordinates to your shopping bag does not lock inventory. Checkout swiftly before they fly out of stock.
            </p>
          </div>

          {/* Right Column: Calculations card Summary */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border border-cream p-6 shadow-sm text-left space-y-5">
              <h3 className="text-sm font-serif font-black tracking-widest text-[#1a1a1a] uppercase">Order Overview</h3>
              
              <div className="space-y-2.5 text-xs text-neutral-600 font-sans pb-4 border-b border-[#faf9f5]">
                <div className="flex justify-between font-sans">
                  <span>Bag Items Subtotal</span>
                  <span className="font-bold text-neutral-900 text-right">₦{subtotal.toLocaleString()}</span>
                </div>

                {discountPercent > 0 && (
                  <div className="flex justify-between font-sans text-emerald-600 font-semibold">
                    <span>Couture Promo Discount ({discountPercent}%)</span>
                    <span className="text-right">-₦{discountAmt.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between font-sans items-center">
                  <div className="flex items-center gap-1.5 font-sans">
                    <span>Lagos Courier Surcharge</span>
                    {subtotal >= 150000 ? (
                      <span className="bg-emerald-50 text-emerald-600 text-[9px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider leading-none">FREE</span>
                    ) : null}
                  </div>
                  <span className="font-bold text-neutral-900 text-right">
                    {shippingCost === 0 ? '₦0' : `₦${shippingCost.toLocaleString()}`}
                  </span>
                </div>
              </div>

              {/* Promo validation block form */}
              <form onSubmit={handleApplyPromo} className="space-y-2">
                <p className="text-[10px] font-sans font-bold uppercase tracking-widest text-neutral-400">Unlock Wardrobe Promos</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter LAGOSGIRLY10..."
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="flex-grow bg-[#FAF9F5] border border-neutral-100 rounded-lg px-3 py-2.5 text-xs text-neutral-900 focus:outline-none focus:border-[#C5A880] uppercase tracking-wider font-semibold"
                  />
                  <button
                    type="submit"
                    className="bg-neutral-900 hover:bg-[#C5A880] text-white px-4 py-2 text-xs font-bold uppercase rounded-lg transition-colors cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-rose-500 text-[10px] font-sans font-medium">{promoError}</p>}
                {promoSuccess && <p className="text-emerald-600 text-[10px] font-sans font-medium">{promoSuccess}</p>}
              </form>

              {/* Total Row */}
              <div className="pt-4 border-t border-[#faf9f5] flex items-baseline justify-between select-none">
                <span className="text-sm font-serif font-bold text-neutral-900 uppercase">Total Investment</span>
                <div className="text-right">
                  <p className="text-xl font-bold font-sans text-neutral-950">₦{finalTotal.toLocaleString()}</p>
                  <p className="text-[10px] text-neutral-400 font-sans">Approx. ${(finalTotal / 750).toFixed(0)} USD equivalents</p>
                </div>
              </div>

              {/* Checkout actions */}
              <button
                onClick={handleCheckoutRedirect}
                className="w-full bg-neutral-950 hover:bg-neutral-900 border border-neutral-950 text-white py-4 rounded-xl text-xs font-bold tracking-[0.15em] uppercase transition-colors shadow-lg cursor-pointer flex items-center justify-center gap-2 font-sans"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4 text-[#C5A880]" />
              </button>
            </div>

            {/* Courier policy badges */}
            <div className="bg-cream border border-neutral-200/50 rounded-2xl p-4 space-y-3.5 text-left text-xs font-sans text-neutral-600 shadow-inner">
              <div className="flex gap-2.5 items-start font-sans">
                <Truck className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed font-sans font-light">
                  Aunty! Shipping is free for orders over ₦150,000. All items inside Lagos are handled by direct dispatch and arrive on the same evening.
                </p>
              </div>
              <div className="flex gap-2.5 items-start font-sans">
                <Shield className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed font-sans font-light">
                  Direct dispatch boxes are wrapped securely and pre-sprayed with dry floral essence to guarantee immediate freshness upon unboxing.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Empty shopping bag screen layout */
        <div className="text-center py-20 bg-white border border-cream rounded-3xl space-y-4 max-w-2xl mx-auto shadow-sm">
          <ShoppingBag className="w-14 h-14 text-[#C5A880]/30 mx-auto stroke-1" />
          <div>
            <h3 className="text-xl font-serif font-bold text-neutral-950 uppercase tracking-wide">Your Wardrobe Bag is Empty</h3>
            <p className="text-xs text-neutral-400 mt-1 max-w-sm mx-auto font-sans leading-relaxed">
              Oh! You haven’t reserved any of our high-end fashion pieces or signature bags yet.
            </p>
          </div>
          <button
            onClick={() => setCurrentPage('shop')}
            className="bg-neutral-900 hover:bg-[#C5A880] text-white px-8 py-3.5 rounded-full text-xs font-bold tracking-[0.1em] uppercase transition-colors shadow-md cursor-pointer font-sans"
          >
            Explore our Showroom
          </button>
        </div>
      )}
    </div>
  );
}
