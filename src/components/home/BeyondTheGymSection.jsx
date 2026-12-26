import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';

export default function BeyondTheGymSection() {
  return (
    <section className="py-10 sm:py-16 border-b border-neutral-100 bg-neutral-950 text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Text Content (7 cols) */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold tracking-widest uppercase text-rexez-red">
              <Flame className="w-3.5 h-3.5" />
              <span>Beyond the Gym &bull; Everyday Streetwear</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-white leading-tight">
              Stylish menswear that doesn't stay in the gym
            </h2>

            <div className="space-y-3 text-neutral-300 text-xs sm:text-sm leading-relaxed font-light">
              <p>
                Drop shoulders, clean drape, and deep muted earth tones — charcoal, washed black, off-white, and slate. Tailored silhouettes that photograph cleanly and look expensive without the imported markup.
              </p>
              <p>
                Crafted in Sialkot with heavy luxury fleece and reinforced stitching. Built to transition seamlessly from your heaviest training sessions to everyday urban life.
              </p>
            </div>

            <div className="pt-2 flex items-center space-x-3">
              <Link
                to="/collections/hoodies-jackets"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-black hover:bg-neutral-200 rounded text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Shop Streetwear Layers</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/collections/compression-shirts"
                className="inline-flex items-center space-x-2 px-6 py-3 border border-neutral-700 hover:border-white text-white rounded text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Compression Gear</span>
              </Link>
            </div>
          </div>

          {/* Lifestyle Visuals (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-2.5">
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800 shadow-xl relative">
                <img
                  src="https://cdn.shopify.com/s/files/1/0618/1906/0339/files/CrackedSilverX-GraphicBlackHoodie_1.png?v=1795259078"
                  alt="Rexez Streetwear Black Hoodie"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      'https://cdn.shopify.com/s/files/1/0618/1906/0339/files/HeatherGreyCrackedXHoodie_1.png?v=1795259079';
                  }}
                />
              </div>
              <div className="p-2.5 bg-neutral-900/90 rounded-lg border border-neutral-800 text-[11px] text-neutral-300">
                <span className="font-bold text-white block">Drop Shoulder Fit</span>
                Natural, structured streetwear drape.
              </div>
            </div>

            <div className="space-y-2.5 pt-4 sm:pt-6">
              <div className="p-2.5 bg-neutral-900/90 rounded-lg border border-neutral-800 text-[11px] text-neutral-300">
                <span className="font-bold text-white block">Muted Tones</span>
                Charcoal, washed black, off-white.
              </div>
              <div className="aspect-[3/4] rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800 shadow-xl relative">
                <img
                  src="https://cdn.shopify.com/s/files/1/0618/1906/0339/files/CharcoalVENOMLogoHoodie.png?v=1793609355"
                  alt="Rexez Venom Streetwear Hoodie"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      'https://cdn.shopify.com/s/files/1/0618/1906/0339/files/HeatherGreyCrackedXHoodie_1.png?v=1795259079';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
