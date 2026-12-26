import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../../data/storeData';
import { ArrowRight } from 'lucide-react';

export default function CategoryPills() {
  return (
    <section className="py-5 sm:py-7 border-b border-neutral-100 bg-neutral-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-3.5 sm:mb-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500">
            Shop By Category
          </h2>
          <Link
            to="/collections/all"
            className="text-xs font-semibold text-neutral-900 hover:text-rexez-red transition-colors flex items-center gap-1"
          >
            All Collections <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Categories Grid / Scroll */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-2xl mx-auto">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/collections/${cat.slug}`}
              className="group relative flex flex-col items-center bg-white border border-neutral-200/80 rounded-xl p-3 sm:p-5 hover:border-black hover:shadow-lg transition-all duration-200"
            >
              <div className="w-full aspect-[4/3] sm:aspect-square rounded-lg overflow-hidden bg-neutral-100 mb-2 relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      'https://cdn.shopify.com/s/files/1/0618/1906/0339/files/HeatherGreyCrackedXHoodie_1.png?v=1795259079';
                  }}
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors" />
              </div>
              <span className="text-xs sm:text-sm font-bold text-center text-neutral-900 group-hover:text-rexez-red transition-colors tracking-tight line-clamp-1">
                {cat.name}
              </span>
              <span className="text-[10px] text-neutral-400 mt-0.5">
                {cat.itemCount} Items
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
