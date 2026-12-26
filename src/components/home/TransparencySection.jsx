import React from 'react';
import { Star, ShieldCheck, MessageCircle } from 'lucide-react';
import { storeInfo } from '../../data/storeData';

export default function TransparencySection() {
  return (
    <section className="py-8 sm:py-12 border-b border-neutral-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-[11px] font-bold tracking-widest uppercase text-rexez-red block mb-2">
            Transparency
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-neutral-900 mb-4">
            The honest bit
          </h2>

          <div className="inline-flex items-center gap-2 bg-neutral-100 px-4 py-2 rounded-full mb-6">
            <div className="flex items-center text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <span className="text-xs font-bold text-neutral-900">
              4.7/5 from 187 verified buyers
            </span>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-neutral-600 leading-relaxed text-left bg-neutral-50 p-4 sm:p-6 rounded-2xl border border-neutral-200/80">
            <p>
              187 buyers have rated us 4.7 out of 5. Most talk about fabric quality, fit, and how the gym wear holds its shape months after the first wash.
            </p>
            <p>
              A few have flagged a slow reply and one mislabelled size, and we'd rather you see those than a filtered wall of five stars. Both were fair. Both are why support now runs on WhatsApp and why size labels get checked at packing.
            </p>
            <p className="font-semibold text-neutral-900 pt-2 border-t border-neutral-200">
              Something goes wrong with your order, tell us. We'll fix it.
            </p>
          </div>

          <div className="mt-5">
            <a
              href={`https://wa.me/923355707010?text=${encodeURIComponent("Hi Rexez Support, I would like to talk to the team.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-black hover:bg-neutral-800 text-white rounded-full text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Direct WhatsApp Line: {storeInfo.whatsapp}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
