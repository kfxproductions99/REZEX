import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function BrandIntroSection() {
  return (
    <section className="py-10 sm:py-16 bg-[#121212] text-white relative overflow-hidden">
      {/* Subtle background graphic */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-rexez-red/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5 text-rexez-red" />
            Rexez Fitwear Philosophy
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white leading-tight mb-4">
            Premium Gym wear &amp; Streetwear in Pakistan
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed mb-5">
            You finish your last set, throw on a jacket, and head straight out. That one habit is the reason Rexez exists: fabric first, hype later.
          </p>

          <div className="space-y-4 text-sm sm:text-base text-neutral-400 leading-relaxed border-l-2 border-rexez-red pl-6 my-8">
            <h3 className="text-white text-base font-bold uppercase tracking-wider">
              Why Rexez
            </h3>
            <p>
              We're a Sialkot-based streetwear clothing brand making gym wear for men who train hard and still want to look sharp walking out of the gym. Same city that has been stitching sportswear for the world for decades, just without the imported price tag stapled on top.
            </p>
            <p>
              Here's what we kept hearing before we started. Local activewear went thin after four washes. Sleeves so tight that pull-ups became a wrestling match. Prints cracking the first time a shirt got wrung out by hand. And the imported stuff? Triple the price by the time customs was done with it.
            </p>
            <p className="font-semibold text-white">
              So we built our own. Fabric first, hype later.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link
              to="/collections/all"
              className="inline-flex items-center space-x-2 px-7 py-3.5 bg-white text-black hover:bg-neutral-200 rounded text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>Explore Best Sellers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/collections/latest-collection"
              className="inline-flex items-center space-x-2 px-7 py-3.5 bg-transparent border border-neutral-700 hover:border-white text-white rounded text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <span>See New Arrivals</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
