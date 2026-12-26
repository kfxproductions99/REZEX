import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, ShieldCheck } from 'lucide-react';

export default function HeroBanner() {
  return (
    <section className="relative bg-neutral-950 text-white overflow-hidden border-b border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left Text & CTAs (7 cols) */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest border border-white/15">
              <Zap className="w-3.5 h-3.5 text-rexez-red fill-current" />
              <span>Sialkot Engineered Streetwear &bull; 2026 Drop</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight">
              Built for Performance.<br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-400">
                Designed for the Streets.
              </span>
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-neutral-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Heavyweight hoodies, high-density drop-shoulder fleece, and muscle-lock compression shirts built in Sialkot. 3–5 days nationwide cash on delivery.
            </p>

            {/* Quick Action CTAs */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Link
                to="/collections/compression-shirts"
                className="px-6 py-3 bg-white text-black hover:bg-neutral-200 rounded-lg text-xs font-black uppercase tracking-wider transition-all duration-200 shadow-md flex items-center space-x-2"
              >
                <span>Shop Compression</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/collections/hoodies-jackets"
                className="px-6 py-3 bg-transparent hover:bg-white/10 text-white border border-neutral-700 hover:border-white rounded-lg text-xs font-black uppercase tracking-wider transition-all duration-200"
              >
                <span>Shop Hoodies</span>
              </Link>
            </div>

            {/* Mini Trust Highlights */}
            <div className="pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-[11px] text-neutral-400 font-semibold">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Cash on Delivery Nationwide
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-rexez-red" /> 7-Day Easy Size Exchange
              </span>
            </div>
          </div>

          {/* Right Dual Visual Feature (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4 max-w-md mx-auto lg:max-w-none">
            {/* Visual 1: Compression */}
            <Link
              to="/collections/compression-shirts"
              className="group relative rounded-xl overflow-hidden aspect-[3/4] bg-neutral-900 border border-neutral-800 shadow-xl"
            >
              <img
                src="https://cdn.shopify.com/s/files/1/0618/1906/0339/files/D7899264-0747-4AB2-9731-6BFEB9F661B5.png?v=1791541231&width=720"
                alt="Rexez Compression Performance"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="eager"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://cdn.shopify.com/s/files/1/0618/1906/0339/files/BATMANWASHEDHOODIE_1.png?v=1795259062';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-300">
                  Performance
                </span>
                <span className="text-xs font-black uppercase text-white group-hover:text-rexez-red transition-colors">
                  Compression
                </span>
              </div>
            </Link>

            {/* Visual 2: Heavyweight Hoodie */}
            <Link
              to="/collections/hoodies-jackets"
              className="group relative rounded-xl overflow-hidden aspect-[3/4] bg-neutral-900 border border-neutral-800 shadow-xl mt-4 sm:mt-6"
            >
              <img
                src="https://cdn.shopify.com/s/files/1/0618/1906/0339/files/HeatherGreyCrackedXHoodie_1.png?v=1795259079"
                alt="Rexez Heavyweight Pullover Hoodie"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="eager"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://cdn.shopify.com/s/files/1/0618/1906/0339/files/CrackedSilverX-GraphicBlackHoodie_1.png?v=1795259079';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-300">
                  Streetwear
                </span>
                <span className="text-xs font-black uppercase text-white group-hover:text-rexez-red transition-colors">
                  Heavyweight Hoodies
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
