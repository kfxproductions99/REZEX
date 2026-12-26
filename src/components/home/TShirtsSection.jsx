import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';
import { products } from '../../data/storeData';
import ProductCard from '../ProductCard';

export default function TShirtsSection() {
  const [filter, setFilter] = useState('all');

  const tshirtHandles = [
    'rex-abstract-tee',
    'smoke-flow-oversized-tee',
    'ghost-fade-oversized-shirt',
    'rexez-sunfaded-tee',
    'venom-oversized-tee-washed',
    'venom-oversized-tee'
  ];

  const matched = products.filter(p => tshirtHandles.includes(p.handle));
  const baseTshirts = matched.length >= 4 ? matched : products.filter(p => p.categorySlug === 't-shirts').slice(0, 8);

  const filtered = baseTshirts.filter(p => {
    if (filter === 'oversized') return p.title.toLowerCase().includes('oversized');
    if (filter === 'washed') return p.title.toLowerCase().includes('washed') || p.title.toLowerCase().includes('sunfaded');
    if (filter === 'graphic') return p.title.toLowerCase().includes('abstract') || p.title.toLowerCase().includes('venom') || p.title.toLowerCase().includes('ghost');
    return true;
  });

  return (
    <section className="py-14 sm:py-20 border-b border-neutral-100 bg-neutral-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-neutral-200">
          <div>
            <div className="flex items-center gap-1.5 mb-1.5">
              <Flame className="w-4 h-4 text-rexez-red" />
              <span className="text-[11px] font-bold tracking-widest uppercase text-rexez-red">
                Heavyweight Drop-Shoulder Tees
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-neutral-900">
              T-Shirts
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-xl">
              240+ GSM dense cotton, acid washes, sunfaded finishes, and durable chest prints that won't crack after the first wash.
            </p>
          </div>

          {/* Sub-filter tabs */}
          <div className="flex flex-wrap items-center gap-2 mt-4 md:mt-0">
            {[
              { id: 'all', label: 'All Tees' },
              { id: 'oversized', label: 'Oversized' },
              { id: 'washed', label: 'Washed / Sunfaded' },
              { id: 'graphic', label: 'Graphic Prints' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-full transition-all ${
                  filter === tab.id
                    ? 'bg-black text-white shadow-sm'
                    : 'bg-white text-neutral-700 border border-neutral-200 hover:border-black'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>

        {/* Bottom link */}
        <div className="mt-10 text-center">
          <Link
            to="/collections/t-shirts"
            className="inline-flex items-center justify-center space-x-2 px-8 py-3.5 bg-black hover:bg-neutral-800 text-white rounded text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
          >
            <span>View Complete T-Shirt Collection</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
