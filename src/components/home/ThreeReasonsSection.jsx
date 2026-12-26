import React from 'react';
import { reasons } from '../../data/storeData';

export default function ThreeReasonsSection() {
  return (
    <section className="py-10 sm:py-16 border-b border-neutral-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-8">
          <span className="text-[11px] font-bold tracking-widest uppercase text-rexez-red block mb-1.5">
            The Rexez Standard
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-neutral-900">
            Three reasons people come back
          </h2>
        </div>

        {/* 3 Large Distinct Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8">
          {reasons.map((r) => (
            <div
              key={r.number}
              className="relative p-5 sm:p-6 bg-neutral-50 rounded-xl border border-neutral-200/80 hover:border-black hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Large Number Label */}
                <div className="text-4xl sm:text-5xl font-black text-neutral-200 group-hover:text-black transition-colors mb-4 font-mono">
                  {r.number}
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-neutral-900 mb-3 group-hover:text-rexez-red transition-colors">
                  {r.title}
                </h3>

                {/* Text */}
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {r.text}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-200/70 text-[11px] font-bold uppercase tracking-wider text-neutral-400 group-hover:text-neutral-900 transition-colors">
                Verified Rexez Manufacturing
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
