import React, { useState, useMemo } from 'react';
import { useParams, Link, useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal, ChevronRight, Grid3X3, LayoutGrid } from 'lucide-react';
import { products, categories, storeInfo } from '../data/storeData';
import ProductCard from '../components/ProductCard';

export default function CollectionPage() {
  const { categorySlug } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';

  // Current category details
  const currentCategory = categories.find(c => c.slug === categorySlug);
  const isAll = categorySlug === 'all' || !categorySlug;
  const isLatest = categorySlug === 'latest-collection';

  const pageTitle = isLatest
    ? 'Latest Collection'
    : currentCategory
    ? currentCategory.name
    : isAll
    ? (searchQuery ? `Search Results for "${searchQuery}"` : 'All Products')
    : 'Collection';

  const pageDescription = isLatest
    ? 'Engineered for support, comfort, and performance, our compression shirts offer a secure fit for workouts, training, and activewear.'
    : currentCategory
    ? currentCategory.description
    : 'Explore the complete lineup of Rexez high-performance activewear and streetwear.';

  // Filter and sort states
  const [selectedSize, setSelectedSize] = useState('ALL');
  const [priceFilter, setPriceFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('featured');
  const [columns, setColumns] = useState(4); // 3 or 4

  // Filter items
  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Category filter
    if (isLatest) {
      const latestHandles = [
        'symbiote-hood-compression',
        'inferno-zipper-compression',
        'batman-full-compression',
        'batman-half-compression',
        'ragnarok-compression-shirt',
        'reaper-hood-compression'
      ];
      list = list.filter(p => latestHandles.includes(p.handle) || p.categorySlug === 'compression-shirts');
    } else if (!isAll && categorySlug) {
      list = list.filter(p => p.categorySlug === categorySlug);
    }

    // Query filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    // Size filter
    if (selectedSize !== 'ALL') {
      list = list.filter(p => p.sizes?.includes(selectedSize));
    }

    // Price filter
    if (priceFilter === 'under-3500') {
      list = list.filter(p => p.price < 3500);
    } else if (priceFilter === '3500-5000') {
      list = list.filter(p => p.price >= 3500 && p.price <= 5000);
    } else if (priceFilter === 'above-5000') {
      list = list.filter(p => p.price > 5000);
    }

    // Sorting
    if (sortBy === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'title-asc') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }

    return list;
  }, [categorySlug, isAll, isLatest, searchQuery, selectedSize, priceFilter, sortBy]);

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Breadcrumb */}
      <div className="border-b border-neutral-200 bg-neutral-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center space-x-2 text-xs text-neutral-500 font-medium">
            <Link to="/" className="hover:text-black transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-neutral-900 font-bold">{pageTitle}</span>
          </nav>
        </div>
      </div>

      {/* Collection Header Banner */}
      <div className="bg-neutral-950 text-white py-12 md:py-16 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <span className="text-[11px] font-bold tracking-widest uppercase text-rexez-red block mb-2">
            Rexez Collections
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mb-4">
            {pageTitle}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
            {pageDescription}
          </p>
          <div className="mt-4 text-xs font-bold text-neutral-400 uppercase tracking-widest">
            Showing {filteredProducts.length} Products
          </div>
        </div>
      </div>

      {/* Subcategory Pills bar */}
      <div className="border-b border-neutral-200 bg-neutral-50/60 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center space-x-2">
          <Link
            to="/collections/all"
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
              isAll && !isLatest ? 'bg-black text-white' : 'bg-white text-neutral-700 border border-neutral-300 hover:border-black'
            }`}
          >
            All ({products.length})
          </Link>
          <Link
            to="/collections/latest-collection"
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
              isLatest ? 'bg-black text-white' : 'bg-white text-neutral-700 border border-neutral-300 hover:border-black'
            }`}
          >
            Latest Drop
          </Link>
          {categories.map(c => (
            <Link
              key={c.slug}
              to={`/collections/${c.slug}`}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
                categorySlug === c.slug ? 'bg-black text-white' : 'bg-white text-neutral-700 border border-neutral-300 hover:border-black'
              }`}
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Filter and Sorting Controls Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-neutral-50 rounded-xl border border-neutral-200 text-xs">
          {/* Left filters: Size & Price */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center space-x-1.5 font-bold uppercase tracking-wider text-neutral-700">
              <Filter className="w-3.5 h-3.5 text-neutral-900" />
              <span>Filters:</span>
            </div>

            {/* Size filter */}
            <select
              value={selectedSize}
              onChange={e => setSelectedSize(e.target.value)}
              className="px-3 py-1.5 bg-white border border-neutral-300 rounded text-neutral-800 font-semibold focus:outline-none focus:border-black"
            >
              <option value="ALL">All Sizes</option>
              <option value="S">Size S</option>
              <option value="M">Size M</option>
              <option value="L">Size L</option>
              <option value="XL">Size XL</option>
              <option value="2XL">Size 2XL</option>
            </select>

            {/* Price filter */}
            <select
              value={priceFilter}
              onChange={e => setPriceFilter(e.target.value)}
              className="px-3 py-1.5 bg-white border border-neutral-300 rounded text-neutral-800 font-semibold focus:outline-none focus:border-black"
            >
              <option value="ALL">All Prices</option>
              <option value="under-3500">Under Rs. 3,500</option>
              <option value="3500-5000">Rs. 3,500 – Rs. 5,000</option>
              <option value="above-5000">Above Rs. 5,000</option>
            </select>

            {(selectedSize !== 'ALL' || priceFilter !== 'ALL') && (
              <button
                onClick={() => {
                  setSelectedSize('ALL');
                  setPriceFilter('ALL');
                }}
                className="text-xs font-bold text-rexez-red hover:underline uppercase"
              >
                Reset
              </button>
            )}
          </div>

          {/* Right: Sorting and Column switch */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="font-bold uppercase tracking-wider text-neutral-500">Sort By:</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="px-3 py-1.5 bg-white border border-neutral-300 rounded text-neutral-800 font-semibold focus:outline-none focus:border-black"
              >
                <option value="featured">Featured / Best Selling</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Customer Rated</option>
                <option value="title-asc">Alphabetical (A-Z)</option>
              </select>
            </div>

            {/* Desktop grid layout switch */}
            <div className="hidden md:flex items-center space-x-1 border-l border-neutral-300 pl-3">
              <button
                onClick={() => setColumns(3)}
                className={`p-1.5 rounded transition-colors ${columns === 3 ? 'bg-black text-white' : 'text-neutral-500 hover:text-black'}`}
                title="3 columns"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setColumns(4)}
                className={`p-1.5 rounded transition-colors ${columns === 4 ? 'bg-black text-white' : 'text-neutral-500 hover:text-black'}`}
                title="4 columns"
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-neutral-50 rounded-xl my-6">
            <h3 className="text-lg font-bold uppercase tracking-wider text-neutral-900 mb-2">
              No products found
            </h3>
            <p className="text-xs text-neutral-500 max-w-sm mx-auto mb-6">
              We couldn't find any items matching your active filter selections.
            </p>
            <button
              onClick={() => {
                setSelectedSize('ALL');
                setPriceFilter('ALL');
              }}
              className="px-6 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-wider rounded hover:bg-neutral-800 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div
            className={`grid grid-cols-2 gap-4 sm:gap-6 mt-8 ${
              columns === 3 ? 'md:grid-cols-3' : 'md:grid-cols-3 lg:grid-cols-4'
            }`}
          >
            {filteredProducts.map(prod => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
