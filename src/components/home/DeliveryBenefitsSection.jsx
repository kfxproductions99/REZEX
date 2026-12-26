import React from 'react';
import { Truck, RotateCcw, Zap } from 'lucide-react';

export default function DeliveryBenefitsSection() {
  const benefits = [
    {
      icon: Truck,
      title: "Free shipping",
      subtitle: "On orders above Rs. 5,000/- nationwide across Pakistan."
    },
    {
      icon: RotateCcw,
      title: "7-Day Returns & Exchange",
      subtitle: "Unworn with tags attached. Hassle-free size swaps."
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      subtitle: "1 to 2 days dispatch from Sialkot. 3–5 working days to your doorstep."
    }
  ];

  return (
    <section className="py-8 sm:py-10 border-b border-neutral-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div
                key={idx}
                className="flex items-start space-x-4 p-4 rounded-xl hover:bg-neutral-50 transition-colors"
              >
                <div className="p-3 bg-neutral-100 rounded-lg text-black flex-shrink-0">
                  <Icon className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-900 mb-1">
                    {b.title}
                  </h3>
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    {b.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
