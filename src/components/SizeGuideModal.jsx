import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Ruler, CheckCircle2 } from 'lucide-react';
import { storeInfo } from '../data/storeData';

export default function SizeGuideModal({ isOpen, onClose, initialTab = 'compression' }) {
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200">
          <div className="flex items-center space-x-2">
            <Ruler className="w-5 h-5 text-neutral-800" />
            <h2 className="text-lg font-bold uppercase tracking-wider text-neutral-900">
              Official Size Guide
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-neutral-100 text-neutral-500 hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-neutral-200 bg-neutral-50">
          <button
            onClick={() => setActiveTab('compression')}
            className={`flex-1 py-3 px-4 text-xs md:text-sm font-semibold tracking-wider uppercase transition-colors border-b-2 ${
              activeTab === 'compression'
                ? 'border-black text-black bg-white'
                : 'border-transparent text-neutral-500 hover:text-neutral-900'
            }`}
          >
            Compression Tops
          </button>
          <button
            onClick={() => setActiveTab('oversized')}
            className={`flex-1 py-3 px-4 text-xs md:text-sm font-semibold tracking-wider uppercase transition-colors border-b-2 ${
              activeTab === 'oversized'
                ? 'border-black text-black bg-white'
                : 'border-transparent text-neutral-500 hover:text-neutral-900'
            }`}
          >
            Hoodies &amp; Jackets
          </button>
        </div>

        {/* Content body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Important recommendation alert */}
          <div className="bg-neutral-100 p-4 rounded-lg border-l-4 border-black">
            <h4 className="text-xs font-bold uppercase tracking-wider text-black flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-rexez-red" />
              Rexez Sizing Golden Rule
            </h4>
            <p className="text-xs text-neutral-700 mt-1 leading-relaxed">
              {activeTab === 'compression' &&
                'Take your true size, never size up. Compression only performs when sitting flush and snug against your muscles.'}
              {activeTab === 'oversized' &&
                'Take your normal size. The drop shoulder already gives the intended boxy streetwear drape — sizing up will make it too loose.'}
            </p>
          </div>

          {/* Tables */}
          {activeTab === 'compression' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs md:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-neutral-300 text-neutral-500 font-semibold uppercase tracking-wider text-[11px]">
                    <th className="py-2.5">Size</th>
                    <th className="py-2.5">Chest (Inches)</th>
                    <th className="py-2.5">Length (Inches)</th>
                    <th className="py-2.5">Weight (KG)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 text-neutral-800">
                  <tr>
                    <td className="py-3 font-bold text-neutral-900">S (Small)</td>
                    <td className="py-3">36" - 38"</td>
                    <td className="py-3">26.5"</td>
                    <td className="py-3">55 - 65 kg</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-neutral-900">M (Medium)</td>
                    <td className="py-3">38" - 40"</td>
                    <td className="py-3">27.5"</td>
                    <td className="py-3">65 - 75 kg</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-neutral-900">L (Large)</td>
                    <td className="py-3">40" - 42"</td>
                    <td className="py-3">28.5"</td>
                    <td className="py-3">75 - 85 kg</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-neutral-900">XL</td>
                    <td className="py-3">42" - 45"</td>
                    <td className="py-3">29.5"</td>
                    <td className="py-3">85 - 95 kg</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-neutral-900">2XL</td>
                    <td className="py-3">45" - 48"</td>
                    <td className="py-3">30.5"</td>
                    <td className="py-3">95 - 110 kg</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'oversized' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs md:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-neutral-300 text-neutral-500 font-semibold uppercase tracking-wider text-[11px]">
                    <th className="py-2.5">Size</th>
                    <th className="py-2.5">Chest (Pit to Pit)</th>
                    <th className="py-2.5">Length</th>
                    <th className="py-2.5">Shoulder Drop</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 text-neutral-800">
                  <tr>
                    <td className="py-3 font-bold text-neutral-900">S</td>
                    <td className="py-3">21.5"</td>
                    <td className="py-3">28"</td>
                    <td className="py-3">21"</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-neutral-900">M</td>
                    <td className="py-3">22.5"</td>
                    <td className="py-3">29"</td>
                    <td className="py-3">22"</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-neutral-900">L</td>
                    <td className="py-3">23.5"</td>
                    <td className="py-3">30"</td>
                    <td className="py-3">23"</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-neutral-900">XL</td>
                    <td className="py-3">25"</td>
                    <td className="py-3">31"</td>
                    <td className="py-3">24"</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-bold text-neutral-900">2XL</td>
                    <td className="py-3">26.5"</td>
                    <td className="py-3">32"</td>
                    <td className="py-3">25"</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* WhatsApp Personal Advice Block */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                Still unsure about size? Just ask us.
              </h5>
              <p className="text-xs text-emerald-800 mt-0.5">
                Send your height, weight & chest measurement. We'll tell you your exact fit.
              </p>
            </div>
            <a
              href={`https://wa.me/923355707010?text=${encodeURIComponent("Hi Rexez Team, I need help picking my size.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-semibold uppercase tracking-wider transition-colors flex-shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp {storeInfo.whatsapp}
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-neutral-50 border-t border-neutral-200 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-black text-white rounded text-xs font-semibold uppercase tracking-wider hover:bg-neutral-800 transition-colors"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
}
