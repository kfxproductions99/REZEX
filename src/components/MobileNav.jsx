import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Search, User, MessageCircle, ChevronRight, Phone } from 'lucide-react';
import { storeInfo } from '../data/storeData';
import rexezLogo from '../assets/rexez_logo.png';

export default function MobileNav({ isOpen, onClose, navLinks, onOpenSearch }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden animate-fade-in">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Slide-out Menu */}
      <div className="absolute inset-y-0 left-0 w-4/5 max-w-sm bg-white shadow-2xl flex flex-col animate-drawer-left">
        {/* Top Header */}
        <div className="flex items-center justify-between p-4 border-b border-neutral-200">
          <Link to="/" onClick={onClose} className="flex items-center">
            <img src={rexezLogo} alt="Rexez Fitwear" className="h-9 w-auto object-contain" />
          </Link>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-neutral-100 text-neutral-600 hover:text-black"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Search trigger */}
        <div className="p-4 border-b border-neutral-100">
          <button
            onClick={onOpenSearch}
            className="w-full flex items-center justify-between px-3.5 py-2.5 bg-neutral-100 rounded-lg text-neutral-500 text-xs font-medium"
          >
            <span className="flex items-center gap-2">
              <Search className="w-4 h-4 text-neutral-400" />
              Search our catalog...
            </span>
            <span className="text-[10px] uppercase font-bold bg-white px-2 py-0.5 rounded shadow-sm">
              Search
            </span>
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto py-2">
          <div className="px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
            Shop Collections
          </div>
          <nav className="divide-y divide-neutral-100">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={onClose}
                className="flex items-center justify-between px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-neutral-800 hover:bg-neutral-50 hover:text-rexez-red transition-colors"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-neutral-400" />
              </Link>
            ))}
            <Link
              to="/collections/all"
              onClick={onClose}
              className="flex items-center justify-between px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-neutral-800 hover:bg-neutral-50 hover:text-rexez-red transition-colors"
            >
              <span>View All Products</span>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </Link>
          </nav>

          <div className="px-4 pt-6 pb-2 text-[11px] font-bold uppercase tracking-wider text-neutral-400">
            Account & Support
          </div>
          <div className="px-4 space-y-2">
            <Link
              to="/account"
              onClick={onClose}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-neutral-800 hover:bg-neutral-100"
            >
              <User className="w-4 h-4 text-neutral-500" />
              <span>Account & Orders</span>
            </Link>
            <a
              href="https://wa.me/923355707010"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Support ({storeInfo.whatsapp})</span>
            </a>
          </div>
        </div>

        {/* Footer info */}
        <div className="p-4 bg-neutral-50 border-t border-neutral-200 text-xs text-neutral-500">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium">Region:</span>
            <span className="font-bold text-neutral-800">🇵🇰 Pakistan (PKR - Rs.)</span>
          </div>
          <div className="text-[11px] text-neutral-400">
            Fast nationwide delivery from Sialkot.
          </div>
        </div>
      </div>
    </div>
  );
}
