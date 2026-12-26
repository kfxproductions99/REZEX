import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { products } from '../../data/storeData';
import ProductCard from '../ProductCard';

export default function LatestCollectionSection() {
  const scrollRef = useRef(null);

  // Exact handles from reference website
  const latestHandles = [
    'symbiote-hood-compression',
    'inferno-zipper-compression',
    'batman-full-compression',
    'batman-half-compression',
    'ragnarok-compression-shirt',
    'reaper-hood-compression'
  ];

  const collectionProducts = products.filter(p => latestHandles.includes(p.handle));
  // If fewer than 6, fill with compression shirts
  const displayProducts = collectionProducts.length >= 4
    ? collectionProducts
    : products.filter(p => p.categorySlug === 'compression-shirts').slice(0, 6);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const offset = direction === 'left' ? -clientWidth * 0.75 : clientWidth * 0.75;
      scrollRef.current.scrollTo({ left: scrollLeft + offset, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-8 sm:py-12 border-b border-neutral-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-[11px] font-bold tracking-widest uppercase text-rexez-red mb-2 block">
            High Performance Line
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-neutral-900 mb-3">
            Latest Collection
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
            Engineered for support, comfort, and performance, our compression shirts offer a secure fit for workouts, training, and activewear.
          </p>
        </div>

        {/* Carousel controls header */}
        <div className="flex items-center justify-between mb-4">
          <Link
            to="/collections/compression-shirts"
            className="text-xs font-bold uppercase tracking-wider text-black hover:text-rexez-red transition-colors flex items-center gap-1"
          >
            Explore Compression Range <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => scroll('left')}
              className="p-2 rounded-full border border-neutral-300 hover:border-black hover:bg-neutral-100 text-neutral-700 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 rounded-full border border-neutral-300 hover:border-black hover:bg-neutral-100 text-neutral-700 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Carousel on mobile / Grid on desktop */}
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
