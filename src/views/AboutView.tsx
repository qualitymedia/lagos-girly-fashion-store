/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Page } from '../types';
import { Sparkles, Award, Heart, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function AboutView({ setCurrentPage }: AboutViewProps) {
  return (
    <div className="pb-24 max-w-7xl mx-auto px-6 pt-6 select-none font-sans text-left space-y-16">
      
      {/* Symmetrical Hero section */}
      <section className="relative rounded-3xl overflow-hidden h-96 bg-neutral-900 flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop"
            alt="Lagos luxury showroom team"
            className="w-full h-full object-cover object-center opacity-45"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-neutral-950/60" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-2xl space-y-3 text-white">
          <span className="text-xs text-gold uppercase tracking-[0.25em] font-bold font-sans">The Symmetrical Story</span>
          <h1 className="text-3xl md:text-5xl font-serif font-black tracking-wide uppercase leading-none text-white">
            Our Heritage Story
          </h1>
          <p className="text-xs md:text-sm text-neutral-300 font-sans leading-relaxed font-light">
            Merging dramatic Lekki couture with timeless Milanese and Parisian silhouettes for the highly confident modern woman.
          </p>
        </div>
      </section>

      {/* Editorial Split layout columns */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="text-[10px] text-gold uppercase tracking-widest font-bold font-sans">Empowerment Through Outfits</span>
            <h2 className="text-2xl md:text-4xl font-serif font-black tracking-wide text-neutral-900 uppercase leading-tight">
              Bridging Heritage & <br />Modern Runway Couture
            </h2>
          </div>

          <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">
            Founded in the heart of Lekki, Lagos, <strong>Lagos Girly Fashion Store</strong> was born out of a desire to create a definitive luxury label that celebrates the opulent, unapologetic confidence of the Nigerian woman. 
          </p>
          <p className="text-xs text-neutral-600 leading-relaxed font-sans font-light">
            Aunty, we believe that fashion isn’t simply designed to fill hangers—it is designed to command spaces. That is why each raw silk Boubou, organza ruffled dress, and genuine calfskin handbag is cut and stitched to flawless structural specifications. We combine traditional wax dye masters from Abeokuta with high-grade multi-filament satin fibers to produce items that feel heavy, luxury, and deeply comforting to touch.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-4 text-left">
            <div className="space-y-1.5 font-sans">
              <Award className="w-6 h-6 text-gold stroke-1" />
              <h4 className="text-xs font-serif font-black text-neutral-950 uppercase">Artisanal Masterwork</h4>
              <p className="text-[10px] text-neutral-500 leading-relaxed">Each seam is individually aligned and finished by hand for 100% precision metrics.</p>
            </div>
            <div className="space-y-1.5 font-sans">
              <Heart className="w-6 h-6 text-gold stroke-1" />
              <h4 className="text-xs font-serif font-black text-neutral-950 uppercase">Ethical Sourcing</h4>
              <p className="text-[10px] text-neutral-500 leading-relaxed font-sans">We support female textile dyers in Abeokuta and use eco-processed Mulberry threads.</p>
            </div>
          </div>
        </div>

        {/* Visual collage */}
        <div className="relative rounded-3xl overflow-hidden aspect-square bg-[#FAF9F5] border border-cream shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=700&auto=format&fit=crop"
            alt="Lagos Girly Studio Model"
            className="w-full h-full object-cover object-top"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-[#C5A880]/10" />
        </div>
      </section>

      {/* Symmetrical timeline pillars */}
      <section className="bg-white rounded-3xl border border-cream p-8 md:p-12 text-center space-y-10">
        <div className="max-w-xl mx-auto space-y-2">
          <span className="text-[10px] text-gold uppercase tracking-widest font-bold">Atelier Principles</span>
          <h3 className="text-2xl font-serif font-black tracking-wide text-neutral-950 uppercase leading-none">The Lagos Girly Promise</h3>
          <p className="text-xs text-neutral-400 font-sans font-light">What separates our luxury catalog from standard internet boutiques.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Heavy Premium Fabrics',
              desc: 'We never compromise. Our silks, satins, and organzas are double-layered for elegant structural weight and absolute skin comfort.'
            },
            {
              title: 'Lagos Fast Dispatch',
              desc: 'Aunty! Why wait weeks? We offer sameday dispatch across Lekki, Ikoyi & Ikeja so your weekend ensembles arrive in hours.'
            },
            {
              title: 'Authentic Local Heritage',
              desc: 'Proudly Nigerian. Every print is designed to pay tribute to Lagos aesthetics, infusing rich Aunty energy into global streetwear.'
            }
          ].map((prom, index) => (
            <div key={index} className="space-y-2 text-left bg-[#FAF9F5] border border-[#FAF9F5]/40 p-5 rounded-2xl relative">
              <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-neutral-900 border border-gold flex items-center justify-center font-bold text-[10px] text-[#C5A880]">
                0{index + 1}
              </span>
              <h4 className="text-sm font-serif font-black text-neutral-950 uppercase tracking-wide">{prom.title}</h4>
              <p className="text-xs text-neutral-500 leading-relaxed font-sans font-light">{prom.desc}</p>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-cream">
          <button
            onClick={() => {
              setCurrentPage('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-[#C5A880] hover:bg-neutral-900 text-white px-8 py-3.5 rounded-full text-xs font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer flex items-center justify-center gap-2 mx-auto"
          >
            Explore Showroom Catalog
            <ArrowRight className="w-4 h-4 text-white" />
          </button>
        </div>
      </section>
    </div>
  );
}
