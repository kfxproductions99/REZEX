import React from 'react';
import kfxLogo from '../assets/kfx_logo.png';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-neutral-200 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
        {/* Single Large Prominent KFX Productions Logo */}
        <div className="mb-4 flex items-center justify-center">
          <img
            src={kfxLogo}
            alt="KFX Productions"
            className="h-16 sm:h-20 md:h-24 w-auto object-contain drop-shadow-sm transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Minimal Signature Text Underneath */}
        <p className="text-xs sm:text-sm md:text-base font-medium tracking-wide text-neutral-800">
          Website was made by KFX Productions
        </p>
      </div>
    </footer>
  );
}
