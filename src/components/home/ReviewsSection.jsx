import React, { useRef } from 'react';
import { Star, CheckCircle, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { reviews } from '../../data/storeData';

export default function ReviewsSection() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const offset = direction === 'left' ? -clientWidth * 0.75 : clientWidth * 0.75;
      scrollRef.current.scrollTo({ left: scrollLeft + offset, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-8 sm:py-12 border-b border-neutral-100 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Overall Rating */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6">
          <div>
            <span className="text-[11px] font-bold tracking-widest uppercase text-rexez-red block mb-1">
              Real Experiences
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-neutral-900 mb-3">
              Customers are saying
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span className="text-sm sm:text-base font-extrabold text-neutral-900">
                4.70 / 5.0
              </span>
              <span className="text-xs text-neutral-500 font-medium">
                (276 verified reviews)
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                <CheckCircle className="w-3 h-3 text-emerald-600" /> Verified Buyers
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2 mt-4 md:mt-0">
            <button
              onClick={() => scroll('left')}
              className="p-2.5 rounded-full border border-neutral-300 hover:border-black hover:bg-neutral-100 text-neutral-700 transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2.5 rounded-full border border-neutral-300 hover:border-black hover:bg-neutral-100 text-neutral-700 transition-colors"
              aria-label="Next review"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Reviews Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-none snap-x"
        >
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="w-[85vw] sm:w-[380px] md:w-[420px] flex-shrink-0 snap-start bg-neutral-50 border border-neutral-200/80 rounded-xl p-5 flex flex-col justify-between hover:shadow-lg hover:border-neutral-300 transition-all duration-200"
            >
              <div>
                {/* Rating & Verified badge */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded">
                    <CheckCircle className="w-3 h-3 text-emerald-600" /> Verified Purchase
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-sm sm:text-base font-bold text-neutral-900 mb-2">
                  "{rev.title}"
                </h3>

                {/* Comment */}
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
                  {rev.comment}
                </p>
              </div>

              {/* Author & Product Info */}
              <div className="pt-4 border-t border-neutral-200/70 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-neutral-900 block">{rev.name}</span>
                  <span className="text-[11px] text-neutral-500">{rev.city}, Pakistan</span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] font-semibold text-neutral-800 bg-white px-2 py-1 rounded border border-neutral-200 block line-clamp-1 max-w-[140px]">
                    {rev.product}
                  </span>
                  <span className="text-[10px] text-neutral-400 mt-0.5 block">{rev.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
