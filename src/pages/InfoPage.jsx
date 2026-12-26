import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck, Truck, RotateCcw, MessageCircle } from 'lucide-react';
import { storeInfo, faqs } from '../data/storeData';

export default function InfoPage() {
  const { slug } = useParams();

  const pages = {
    'about-us': {
      title: 'About Rexez Fitwear',
      subtitle: 'Sialkot Craftsmanship. Modern Streetwear Aesthetics.',
      content: (
        <div className="space-y-6 text-sm text-neutral-700 leading-relaxed">
          <p>
            Rexez is a premium Pakistani activewear and streetwear brand built for those who value style, comfort, and athletic performance. Our apparel combines modern street aesthetics with durable, high-quality materials, designed to take you seamlessly from intense training sessions to everyday urban life.
          </p>
          <h3 className="text-base font-bold uppercase tracking-wider text-black pt-4">Why Sialkot?</h3>
          <p>
            We are rooted in Sialkot, Pakistan — the global capital of sports manufacturing that has been stitching gear for the world’s top sportswear brands for decades. Instead of importing synthetic fast fashion, slapping a logo on it, and marking up the price 300%, we craft our garments right here from top-grade combed cotton and high-elasticity spandex knits.
          </p>
          <h3 className="text-base font-bold uppercase tracking-wider text-black pt-4">Our Design Philosophy</h3>
          <p>
            One wardrobe, two lives. You finish your final squat set, throw on a jacket, and head straight to an evening dinner or hangout with friends without needing to go home and change. That singular habit drives every drop shoulder, gusseted inseam, and muted colourway we release.
          </p>
        </div>
      )
    },
    'faqs': {
      title: 'Frequently Asked Questions',
      subtitle: 'Everything about fabrics, delivery, sizing and care.',
      content: (
        <div className="space-y-4">
          {faqs.map(f => (
            <div key={f.id} className="p-5 border border-neutral-200 rounded-xl bg-neutral-50">
              <h3 className="text-sm font-bold uppercase tracking-tight text-neutral-900 mb-2">{f.question}</h3>
              <p className="text-xs text-neutral-600 leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>
      )
    },
    'returns-exchanges': {
      title: 'Return and Exchange Policy',
      subtitle: '7-Day Hassle-Free Size Swaps.',
      content: (
        <div className="space-y-6 text-sm text-neutral-700 leading-relaxed">
          <p>
            We want every customer to get their exact intended fit. If your compression shirt or oversized hoodie does not fit comfortably, we offer a <strong>7-Day Size Exchange</strong>.
          </p>
          <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-2">
            <h4 className="font-bold text-black uppercase text-xs">Exchange Conditions:</h4>
            <ul className="list-disc pl-5 text-xs text-neutral-600 space-y-1">
              <li>Item must be unworn and unwashed.</li>
              <li>Original tags and packaging must remain attached.</li>
              <li>Request must be submitted within 7 days of delivery.</li>
            </ul>
          </div>
          <p>
            To initiate an exchange, simply message our team on WhatsApp at <strong>{storeInfo.whatsapp}</strong> with your Order Number and desired size.
          </p>
        </div>
      )
    },
    'shipping-policy': {
      title: 'Shipping Policy',
      subtitle: 'Nationwide Delivery with Cash on Delivery.',
      content: (
        <div className="space-y-6 text-sm text-neutral-700 leading-relaxed">
          <p>
            Rexez delivers nationwide across Pakistan including Karachi, Lahore, Islamabad, Rawalpindi, Sialkot, Faisalabad, Peshawar, Quetta, and all other cities and towns.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200">
              <h4 className="font-bold text-black uppercase text-xs mb-1">Dispatch Time</h4>
              <p className="text-xs text-neutral-600">Orders are packed and dispatched from our Sialkot warehouse within 24 to 48 hours.</p>
            </div>
            <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200">
              <h4 className="font-bold text-black uppercase text-xs mb-1">Transit Time</h4>
              <p className="text-xs text-neutral-600">Standard transit time is 3 to 5 business days depending on city location.</p>
            </div>
          </div>
          <p>
            <strong>Free Shipping:</strong> Automatically applied to all orders above Rs. 5,000/-. For orders below Rs. 5,000/-, a nominal flat shipping fee of Rs. 250 is charged.
          </p>
        </div>
      )
    },
    'privacy-policy': {
      title: 'Privacy Policy',
      subtitle: 'How we safeguard your information.',
      content: (
        <div className="space-y-6 text-sm text-neutral-700 leading-relaxed">
          <p>
            Rexez Fitwear respects your privacy. We only collect the minimal customer details necessary to fulfill and dispatch your orders (such as name, phone number, and delivery address).
          </p>
          <p>
            We do not sell, rent, or trade your personal information to third parties. All order communication and tracking updates are delivered securely.
          </p>
        </div>
      )
    },
    'terms': {
      title: 'Terms of Service',
      subtitle: 'Standard e-commerce terms & conditions.',
      content: (
        <div className="space-y-6 text-sm text-neutral-700 leading-relaxed">
          <p>
            By browsing our website and placing orders with Rexez Fitwear, you agree to our standard terms and conditions. All product prices are listed in Pakistani Rupees (PKR - Rs.) and include applicable taxes.
          </p>
          <p>
            We reserve the right to verify COD orders via phone or WhatsApp prior to dispatch to prevent fake orders and courier returns.
          </p>
        </div>
      )
    }
  };

  const page = pages[slug] || pages['about-us'];

  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs text-neutral-500 font-medium mb-8">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-neutral-900 font-bold">{page.title}</span>
        </div>

        <div className="border-b border-neutral-200 pb-6 mb-8">
          <span className="text-[11px] font-bold uppercase tracking-widest text-rexez-red block mb-1">
            Rexez Fitwear Information
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-neutral-900 mb-2">
            {page.title}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500">
            {page.subtitle}
          </p>
        </div>

        {/* Content Body */}
        <div className="prose prose-sm max-w-none mb-12">
          {page.content}
        </div>

        {/* WhatsApp Help Box */}
        <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
              Need immediate help from our team?
            </h4>
            <p className="text-xs text-emerald-800 mt-0.5">
              WhatsApp customer support is available Monday to Saturday, 10 AM to 8 PM.
            </p>
          </div>
          <a
            href="https://wa.me/923355707010"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-bold uppercase tracking-wider transition-colors flex-shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp {storeInfo.whatsapp}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
