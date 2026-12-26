import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products, storeInfo } from '../data/storeData';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } else {
      document.body.style.overflow = '';
      setQuery('');
      setResults([]);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) {
      setResults([]);
      return;
    }
    const filtered = products.filter(p => {
      return (
        p.title.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }).slice(0, 12);
    setResults(filtered);
  }, [query]);

  if (!isOpen) return null;

  const quickTerms = ['Compression', 'Hoodies', 'Symbiote', 'Batman', 'Spider', 'Inferno', 'Fleece', 'Zip-Up'];

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-start bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full bg-white border-b border-neutral-200 shadow-2xl">
        <div className="max-w-4xl mx-auto px-4 py-6 md:py-8">
          <div className="flex items-center justify-between pb-4 border-b border-neutral-200">
            <div className="flex items-center space-x-3 w-full pr-4">
              <Search className="w-6 h-6 text-neutral-400 flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search streetwear, compression shirts, hoodies, bottoms..."
                className="w-full text-lg md:text-xl font-medium outline-none bg-transparent placeholder-neutral-400 text-neutral-900"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="p-1 rounded-full text-neutral-400 hover:text-black transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-neutral-100 text-neutral-600 hover:text-black transition-colors"
              aria-label="Close search"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Quick search tags */}
          <div className="pt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Popular:</span>
            {quickTerms.map(term => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 hover:bg-black hover:text-white transition-all text-neutral-700"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Container */}
      <div className="flex-1 overflow-y-auto max-w-4xl w-full mx-auto p-4 md:p-6 bg-white shadow-2xl my-4 rounded-xl">
        {query.trim().length >= 2 ? (
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100 mb-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
                Products ({results.length})
              </h3>
              {results.length > 0 && (
                <Link
                  to={`/collections/all?q=${encodeURIComponent(query)}`}
                  onClick={onClose}
                  className="text-xs font-semibold text-rexez-red hover:underline flex items-center gap-1"
                >
                  View all in catalog <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>

            {results.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-neutral-500 text-base">No products found matching "{query}"</p>
                <p className="text-xs text-neutral-400 mt-2">Try searching for "compression", "hoodie", or "t-shirt"</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {results.map(prod => (
                  <Link
                    key={prod.id}
                    to={`/products/${prod.handle}`}
                    onClick={onClose}
                    className="group flex flex-col p-2 rounded-lg hover:bg-neutral-50 transition-all border border-transparent hover:border-neutral-200"
                  >
                    <div className="aspect-[4/5] bg-neutral-100 rounded overflow-hidden relative mb-2.5">
                      <img
                        src={prod.images[0]}
                        alt={prod.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://cdn.shopify.com/s/files/1/0618/1906/0339/files/HeatherGreyCrackedXHoodie_1.png?v=1795259079';
                        }}
                      />
                      {prod.compareAtPrice && (
                        <span className="absolute top-1.5 left-1.5 bg-rexez-red text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                          SALE
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-neutral-500 uppercase tracking-wider mb-0.5 font-medium">
                      {prod.categoryName}
                    </span>
                    <h4 className="text-xs md:text-sm font-semibold text-neutral-900 group-hover:text-rexez-red line-clamp-1 transition-colors">
                      {prod.title}
                    </h4>
                    <div className="mt-1 flex items-center space-x-1.5">
                      <span className="text-xs md:text-sm font-bold text-neutral-900">
                        {storeInfo.currency} {prod.price.toLocaleString()}
                      </span>
                      {prod.compareAtPrice && (
                        <span className="text-[11px] text-neutral-400 line-through">
                          {storeInfo.currency} {prod.compareAtPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="py-12 text-center text-neutral-400 text-sm">
            Type at least 2 characters to search across our complete inventory.
          </div>
        )}
      </div>
    </div>
  );
}
