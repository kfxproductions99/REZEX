import React, { useState } from 'react';
import { Ruler, MessageCircle, AlertCircle, ArrowUpRight } from 'lucide-react';
import { storeInfo } from '../../data/storeData';
import SizeGuideModal from '../SizeGuideModal';

export default function SizeGuideSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section className="py-8 sm:py-12 border-b border-neutral-100 bg-neutral-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-neutral-200/90 p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Text Information (8 cols) */}
              <div className="lg:col-span-8 space-y-5">
                <span className="text-[11px] font-bold tracking-widest uppercase text-rexez-red block">
                  Sizing Guidance
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-neutral-900">
                  Not sure about size? Just ask.
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-medium">
                  This is where most online orders go wrong, so read this before you check out:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200/70">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-1">
                      Compression Tops
                    </h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      Take your true size, never size up. Compression only works effectively when sitting snug and contouring against your muscles.
                    </p>
                  </div>

                  <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200/70">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-1">
                      Hoodies &amp; Jackets
                    </h3>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      Take your normal size. The drop shoulder design already delivers the intended structured, relaxed drape without needing to size up.
                    </p>
                  </div>
                </div>

                <p className="text-xs text-neutral-500 pt-2">
                  Still unsure? Send your height, weight and chest measurement on WhatsApp at <strong className="text-neutral-900">{storeInfo.whatsapp}</strong>. Someone from the team will tell you exactly what to order — including when the honest answer is "wait for your size to restock."
                </p>
              </div>

              {/* Actions & WhatsApp Support Card (4 cols) */}
              <div className="lg:col-span-4 flex flex-col gap-3">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full flex items-center justify-between p-4 bg-black text-white hover:bg-neutral-800 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
                >
                  <span className="flex items-center gap-2">
                    <Ruler className="w-4 h-4" />
                    Open Measurement Charts
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href={`https://wa.me/923355707010?text=${encodeURIComponent("Hi Rexez Team, I need help with my sizing measurements.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between p-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-950 border border-emerald-200 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    Ask on WhatsApp
                  </span>
                  <span className="text-[11px] font-mono text-emerald-700">{storeInfo.whatsapp}</span>
                </a>

                <div className="p-3 bg-neutral-100/80 rounded-lg text-[11px] text-neutral-500 text-center">
                  Cash on Delivery nationwide &bull; 7-Day Easy Exchange Policy
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SizeGuideModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
