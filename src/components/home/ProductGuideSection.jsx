import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { productGuide } from '../../data/storeData';

export default function ProductGuideSection() {
  return (
    <section className="py-8 sm:py-12 border-b border-neutral-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-6">
          <span className="text-[11px] font-bold tracking-widest uppercase text-rexez-red block mb-1">
            Shopping Categories / Product Guide
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-neutral-900">
            Start with what you actually need
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-2">
            No guessing games. Match your immediate routine to the engineered cut built specifically for it.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {productGuide.map((item) => (
            <Link
              key={item.number}
              to={`/collections/${item.categorySlug}`}
              className="group p-6 rounded-xl border border-neutral-200/90 bg-neutral-50/50 hover:bg-white hover:border-black hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <span className="text-2xl font-mono font-bold text-neutral-300 group-hover:text-rexez-red transition-colors block mb-2">
                  {item.number}
                </span>
                <h3 className="text-base font-bold text-neutral-900 group-hover:text-black uppercase tracking-tight mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {item.recommendation}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-neutral-200/60 flex items-center justify-between text-xs font-bold text-neutral-900 group-hover:text-rexez-red transition-colors uppercase tracking-wider">
                <span>Shop {item.title.split(' ')[0]}</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
