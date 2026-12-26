import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { products } from '../../data/storeData';
import ProductCard from '../ProductCard';

export default function BottomsSection() {
  const bottomHandles = [
    'toji-oversized-sweatpants',
    'premium-fleece-sweatpants',
    'suede-straight-trousers'
  ];

  const matched = products.filter(p => bottomHandles.includes(p.handle));
  const displayProducts = matched.length >= 3
    ? [...matched, ...products.filter(p => p.categorySlug === 'trousers' && !bottomHandles.includes(p.handle)).slice(0, 1)]
    : products.filter(p => p.categorySlug === 'trousers').slice(0, 4);

  return (
    <section className="py-14 sm:py-20 border-b border-neutral-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-neutral-200">
          <div>
            <span className="text-[11px] font-bold tracking-widest uppercase text-rexez-red block mb-1">
              Engineered Fit
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-neutral-900">
              Bottoms
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1 max-w-xl">
              Explore our latest collection of premium bottoms, designed for everyday comfort, effortless style, and a modern streetwear look.
            </p>
          </div>

          <Link
            to="/collections/trousers"
            className="text-xs font-bold uppercase tracking-wider text-black hover:text-rexez-red transition-colors flex items-center gap-1 mt-4 sm:mt-0"
          >
            Shop All Trousers &amp; Sweatpants <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {displayProducts.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </div>
    </section>
  );
}
