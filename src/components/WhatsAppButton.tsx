/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show a gentle pop-up notification after 5 seconds to invite user chat
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppRedirect = () => {
    const phoneNumber = '2348133862772'; // International format for 08133862772
    const message = encodeURIComponent('Hello Lagos Girly Fashion Store! I am visiting your luxury catalog and would love some personal styling assistance.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-24 md:bottom-8 right-6 z-50 flex flex-col items-end font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="mb-3 bg-white border border-neutral-100 p-4 rounded-2xl shadow-xl max-w-sm flex items-start gap-3 relative mr-2"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 text-neutral-400 hover:text-neutral-600 font-sans text-xs w-4 h-4 flex items-center justify-center rounded-full bg-neutral-50"
            >
              ×
            </button>
            <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 animate-pulse shrink-0" />
            <div>
              <p className="text-xs font-semibold text-neutral-900 tracking-tight">Lagos Girly Personal Stylist</p>
              <p className="text-[11px] text-neutral-500 mt-0.5 leading-relaxed">
                Aunty! Chat with our head stylist directly via WhatsApp for VIP sizing & reservations. ✨
              </p>
              <button 
                onClick={handleWhatsAppRedirect}
                className="mt-2 text-[11px] text-gold font-medium hover:underline flex items-center gap-1"
              >
                Chat Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={handleWhatsAppRedirect}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center cursor-pointer relative group"
        aria-label="Contact styling support via WhatsApp"
        id="whatsapp-trigger-btn"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute right-14 bg-neutral-900 text-white text-[10px] tracking-wider uppercase font-semibold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
          WhatsApp order
        </span>
      </motion.button>
    </div>
  );
}
