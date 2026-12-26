import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Flame } from 'lucide-react';

export default function FinalCtaSection() {
  return (
    <section className="py-10 sm:py-16 bg-[#161616] text-white text-center relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <span className="text-xs font-bold uppercase tracking-widest text-rexez-red block mb-2">
          Rexez Fitwear
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-white mb-3">
          Your kit is one click away
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-neutral-300 max-w-2xl mx-auto leading-relaxed mb-6 font-light">
          Pick a top, pick a bottom, and stop planning your day around a change of clothes. Browse the full range across tops, bottoms and layers, or jump straight to the best sellers if you want the pieces most people order first.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/collections/all"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-black hover:bg-neutral-200 rounded-lg text-xs font-bold uppercase tracking-wider transition-all shadow-lg hover:shadow-xl"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Shop Now</span>
          </Link>

          <Link
            to="/collections/latest-collection"
            className="inline-flex items-center space-x-2 px-5 py-3 bg-transparent border border-neutral-700 hover:border-white text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Flame className="w-4 h-4 text-rexez-red" />
            <span>Best Sellers</span>
          </Link>

          <Link
            to="/collections/compression-shirts"
            className="inline-flex items-center space-x-2 px-5 py-3 bg-neutral-800/80 hover:bg-neutral-750 text-neutral-200 hover:text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <span>New Arrivals</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
