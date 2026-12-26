import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, User, Menu, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { categories } from '../data/storeData';
import SearchModal from './SearchModal';
import MobileNav from './MobileNav';
import rexezLogo from '../assets/rexez_logo.png';

export default function Header() {
  const { itemCount, openCart } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile nav on route change
  useEffect(() => {
    setIsMobileNavOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Latest Collection', path: '/collections/latest-collection' },
    { name: 'Compression Shirts', path: '/collections/compression-shirts' },
    { name: 'Hoodies & Jackets', path: '/collections/hoodies-jackets' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-white transition-all duration-200 ${
          isScrolled ? 'shadow-md border-b border-neutral-200' : 'border-b border-neutral-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex items-center justify-between h-16 md:h-20">
            {/* Mobile Hamburger Menu & Search */}
            <div className="flex items-center lg:hidden z-10 space-x-0.5">
              <button
                onClick={() => setIsMobileNavOpen(true)}
                className="p-2 -ml-2 text-neutral-900 hover:text-black focus:outline-none"
                aria-label="Open mobile menu"
              >
                <Menu className="w-6 h-6" />
              </button>
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-neutral-900 hover:text-black focus:outline-none"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>

            {/* Brand Logo - Perfectly Centered on Mobile, Left-aligned on Desktop */}
            <div className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 flex items-center justify-center">
              <Link to="/" className="flex items-center justify-center py-1 group">
                <img
                  src={rexezLogo}
                  alt="Rexez Fitwear"
                  className="h-9 sm:h-11 md:h-12 w-auto max-w-[130px] sm:max-w-[160px] md:max-w-[180px] object-contain transition-transform group-hover:scale-105 duration-200"
                />
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8 ml-8">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`text-xs xl:text-[13px] font-semibold uppercase tracking-wider transition-colors duration-150 py-2 relative ${
                      isActive
                        ? 'text-black font-bold after:content-[""] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-black'
                        : 'text-neutral-700 hover:text-black'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Icons */}
            <div className="flex items-center space-x-2 sm:space-x-4 z-10">
              {/* Desktop Search Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="hidden lg:flex items-center space-x-1.5 text-neutral-700 hover:text-black transition-colors py-1.5 px-2.5 rounded-full hover:bg-neutral-100"
                aria-label="Search store"
              >
                <Search className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Search</span>
              </button>

              {/* User Account / Orders */}
              <Link
                to="/account"
                className="p-2 text-neutral-700 hover:text-black transition-colors rounded-full hover:bg-neutral-100"
                aria-label="Account and orders"
                title="Account"
              >
                <User className="w-5 h-5" />
              </Link>

              {/* Cart Drawer Trigger with Live Badge */}
              <button
                onClick={openCart}
                className="p-2 text-neutral-900 hover:text-rexez-red transition-colors relative flex items-center"
                aria-label="Shopping bag"
              >
                <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-black text-white text-[10px] font-bold w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center animate-bounce-short shadow-sm">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Search Overlay Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Mobile Navigation Drawer */}
      <MobileNav
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
        navLinks={navLinks}
        onOpenSearch={() => {
          setIsMobileNavOpen(false);
          setIsSearchOpen(true);
        }}
      />
    </>
  );
}
