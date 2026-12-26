import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck } from 'lucide-react';
import { products } from '../../data/storeData';
import ProductCard from '../ProductCard';

export default function HoodiesSection() {
  const scrollRef = useRef(null);

  const hoodieHandles = [
    'batman-washed-hoodie',
    'leopard-zip-up-hoodie',
    'project-phantom-07-hoodie',
    'spider-washed-hoodie',
    'rexez-pullover-hoodie',
    'project-spectre-x-09-hoodie',
    'forest-veil-hoodie',
    'premium-fleece-hoodie'
  ];

  const matched = products.filter(p => hoodieHandles.includes(p.handle));
  const displayProducts = matched.length >= 4
    ? matched
    : products.filter(p => p.categorySlug === 'hoodies-jackets').slice(0, 8);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const offset = direction === 'left' ? -clientWidth * 0.75 : clientWidth * 0.75;
      scrollRef.current.scrollTo({ left: scrollLeft + offset, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-8 sm:py-12 border-b border-neutral-100 bg-neutral-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 pb-3 border-b border-neutral-200">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-bold tracking-widest uppercase text-rexez-red">
                Heavyweight Sialkot Fleece
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                <ShieldCheck className="w-3 h-3" /> In Stock &amp; Ready to Ship
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-neutral-900">
              Hoodies &amp; Jackets
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-xl">
              Engineered weights matched to Pakistani winters. Premium washed finishes, drop shoulder boxy cuts, and reinforced cuffs that hold shape.
            </p>
          </div>

          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <Link
              to="/collections/hoodies-jackets"
              className="text-xs font-bold uppercase tracking-wider text-black hover:text-rexez-red transition-colors flex items-center gap-1"
            >
              View All ({displayProducts.length}) <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => scroll('left')}
                className="p-2 rounded-full border border-neutral-300 hover:border-black hover:bg-white text-neutral-700 transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scroll('right')}
                className="p-2 rounded-full border border-neutral-300 hover:border-black hover:bg-white text-neutral-700 transition-colors"
                aria-label="Next"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel / Grid */}
        <div
          ref={scrollRef}
          className="flex sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto pb-4 sm:pb-0 scrollbar-none snap-x"
        >
          {displayProducts.map((prod) => (
            <div
              key={prod.id}
              className="min-w-[70vw] sm:min-w-0 flex-shrink-0 snap-start"
            >
              <ProductCard product={prod} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
