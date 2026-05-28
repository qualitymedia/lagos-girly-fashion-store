/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Page } from '../types';
import { Mail, Instagram, ArrowRight, Sparkles, Check } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleNav = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1a1a1a] text-neutral-300 pt-16 pb-28 md:pb-12 px-6 md:px-12 font-sans overflow-hidden border-t-4 border-[#C5A880]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 font-sans">
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex flex-col">
            <h2 className="text-xl md:text-2xl font-serif font-black tracking-[0.15em] text-white uppercase leading-none cursor-pointer" onClick={() => handleNav('home')}>
              LAGOS GIRLY
            </h2>
            <p className="text-[9px] tracking-[0.4em] text-[#C5A880] uppercase mt-1 font-semibold leading-none">
              Fashion Store
            </p>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed font-sans mt-3">
            Trendy premium fashion, signature leather bags, and bespoke accessories designed for the highly confident modern woman and stylish kids. Inspired by Lagos energy and global runway trends.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://www.instagram.com/cgd.officiall"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full border border-neutral-800 flex items-center justify-center text-[#C5A880] hover:bg-[#C5A880] hover:text-white transition-colors"
              aria-label="Instagram Page"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.tiktok.com/@chicgirldeluxe?_r=1&_t=ZS-96jbXLeYgO8"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full border border-neutral-800 flex items-center justify-center text-[#C5A880] hover:bg-[#C5A880] hover:text-white transition-colors font-sans text-xs font-bold leading-none"
              aria-label="TikTok Page"
            >
              music
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xs font-semibold text-white tracking-[0.2em] uppercase mb-5 shrink-0">Shop Departments</h3>
          <ul className="space-y-3 text-xs text-neutral-400 font-sans">
            <li>
              <button onClick={() => handleNav('women')} className="hover:text-white hover:underline transition-all">
                Women Collection
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('kids')} className="hover:text-white hover:underline transition-all">
                Kids Collection
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('tote-bags')} className="hover:text-white hover:underline transition-all">
                Tote Bags
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('girl-bags')} className="hover:text-white hover:underline transition-all">
                Girl Bags
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('best-sellers')} className="hover:text-white hover:underline transition-all">
                Best Sellers Showcase
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('new-arrivals')} className="hover:text-white hover:underline transition-all">
                New Arrivals Grid
              </button>
            </li>
          </ul>
        </div>

        {/* About & Support Links */}
        <div>
          <h3 className="text-xs font-semibold text-white tracking-[0.2em] uppercase mb-5 shrink-0">The Boutique</h3>
          <ul className="space-y-3 text-xs text-[#a3a3a3] font-sans">
            <li>
              <button onClick={() => handleNav('about')} className="hover:text-white hover:underline">
                Our Heritage Story
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('contact')} className="hover:text-white hover:underline">
                Contact & Directions
              </button>
            </li>
            <li>
              <a href="https://wa.me/2348133862772" target="_blank" rel="noreferrer" className="hover:text-white hover:underline block">
                WhatsApp Orders: 08133862772
              </a>
            </li>
            <li className="text-xs text-neutral-500 pt-3 leading-relaxed">
              Boutique Hours:<br />
              Mon - Sat: 9:00 AM - 7:00 PM<br />
              Sun: 12:00 PM - 6:00 PM WAT
            </li>
          </ul>
        </div>

        {/* Newsletter Form */}
        <div>
          <h3 className="text-xs font-semibold text-white tracking-[0.2em] uppercase mb-4 shrink-0">VIP Access Newsletter</h3>
          <p className="text-xs text-neutral-400 leading-relaxed mb-4 font-sans">
            Join the elite circle. Get early notifications for drop dates, live exhibitions, and custom preorder sales.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
            <div className="relative">
              <input
                type="email"
                placeholder="Aunty, your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-3 text-xs text-white focus:outline-none focus:border-[#C5A880] transition-colors pr-10 font-sans"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 hover:bg-[#C5A880] text-neutral-300 hover:text-white p-1 rounded transition-all cursor-pointer"
                aria-label="Submit subscriber email"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            {subscribed && (
              <p className="text-[#C5A880] text-[10px] mt-1 flex items-center gap-1 font-sans font-medium">
                <Check className="w-3.5 h-3.5 shrink-0 text-gold" />
                Welcome! Check and open your inbox for 10% off your first luxury order.
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Symmetrical Middle section with Map pin and Store design notes */}
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-neutral-900 grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-xs text-neutral-500">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <p className="font-sans">
            Flagship Atelier: 14 Admiralty Way, Lekki Phase I & 26 Kingsway Road, Ikoyi, Lagos, Nigeria.
          </p>
        </div>
        <div className="flex items-center gap-4 justify-start md:justify-end">
          <div className="text-[10px] text-neutral-600 uppercase font-bold tracking-widest font-sans">
            Ready Integrated Support:
          </div>
          {/* Real world payment gateways branding style */}
          <div className="flex gap-2">
            <span className="bg-neutral-900 border border-neutral-800 text-[9px] px-2 py-1 rounded text-[#C5A880] font-bold tracking-wider font-sans">
              PAYSTACK
            </span>
            <span className="bg-neutral-900 border border-neutral-800 text-[9px] px-2 py-1 rounded text-[#C5A880] font-bold tracking-wider font-sans">
              FLUTTERWAVE
            </span>
            <span className="bg-neutral-900 border border-neutral-800 text-[9px] px-2 py-1 rounded text-[#C5A880] font-bold tracking-wider font-sans">
              STRIPE
            </span>
          </div>
        </div>
      </div>

      {/* Sub footer copyrighted details */}
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-neutral-900/40 flex flex-col sm:flex-row justify-between items-center gap-4 text-center text-[10px] text-neutral-600 tracking-wider">
        <p className="font-sans">
          &copy; {new Date().getFullYear()} Lagos Girly Fashion Store. Crafted as a high-end luxury digital showcase in Lagos. All Rights Reserved.
        </p>

        <button
          onClick={() => handleNav('admin')}
          className="text-[9px] text-[#C5A880]/60 hover:text-white uppercase font-sans tracking-[0.2em] font-bold border border-[#C5A880]/20 hover:border-white px-2.5 py-1 rounded transition-colors cursor-pointer"
        >
          🔑 Atelier Console
        </button>
      </div>
    </footer>
  );
}
