import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { storeInfo } from '../data/storeData';
import { openWhatsAppOrder } from '../utils/whatsapp';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [showSizePicker, setShowSizePicker] = useState(false);
  const [showWhatsAppSizePicker, setShowWhatsAppSizePicker] = useState(false);

  const fallbackImg =
    'https://cdn.shopify.com/s/files/1/0618/1906/0339/files/HeatherGreyCrackedXHoodie_1.png?v=1795259079';
  const firstImage = product.images?.[0] || fallbackImg;
  const secondImage = product.images?.[1] || firstImage;
  const sizes =
    product.sizes && product.sizes.length > 0
      ? product.sizes
      : ['S', 'M', 'L', 'XL', '2XL'];

  const handleQuickAdd = (e, size) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product, size, null, 1, true);
    setTimeout(() => {
      setIsAdding(false);
      setShowSizePicker(false);
    }, 400);
  };

  const handleCardBuyNow = (e, size) => {
    e.preventDefault();
    e.stopPropagation();

    if (!size) {
      setShowWhatsAppSizePicker(true);
      return;
    }

    const productUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/products/${product.handle}`
        : `https://rexez.co/products/${product.handle}`;
    const color =
      product.options?.find((o) => o.name.toLowerCase() === 'color')
        ?.values?.[0] || 'Standard';

    openWhatsAppOrder({
      productName: product.title,
      price: product.price,
      size: size,
      color: color,
      quantity: 1,
      productLink: productUrl,
    });
    setShowWhatsAppSizePicker(false);
  };

  return (
    <div className="product-card group flex flex-col h-full bg-white relative">
      {/* Image Container with Hover Flip */}
      <div className="product-card-img-container relative rounded-sm overflow-hidden bg-neutral-100 mb-3">
        <Link
          to={`/products/${product.handle}`}
          className="block w-full h-full"
        >
          <img
            src={firstImage}
            alt={product.title}
            className="first-img absolute inset-0 w-full h-full object-cover object-center"
            loading="lazy"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = fallbackImg;
            }}
          />
          <img
            src={secondImage}
            alt={product.title}
            className="second-img absolute inset-0 w-full h-full object-cover object-center opacity-0"
            loading="lazy"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = fallbackImg;
            }}
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10 pointer-events-none">
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="bg-rexez-red text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm shadow-sm">
              Sale{' '}
              {product.discountPercentage
                ? `-${product.discountPercentage}%`
                : ''}
            </span>
          )}
          {product.isNew && (
            <span className="bg-black text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm shadow-sm">
              New Drop
            </span>
          )}
        </div>

        {/* Quick Add Button & Size selector on Hover */}
        <div className="absolute inset-x-2.5 bottom-2.5 z-20 transition-all duration-300 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transform sm:translate-y-2 sm:group-hover:translate-y-0">
          {!showSizePicker ? (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowSizePicker(true);
              }}
              className="w-full bg-black/90 hover:bg-black text-white py-2.5 px-3 rounded text-xs font-bold uppercase tracking-wider shadow-lg flex items-center justify-center space-x-1.5 transition-colors backdrop-blur-sm"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Quick Add</span>
            </button>
          ) : (
            <div
              className="bg-white/95 backdrop-blur-md p-2 rounded shadow-xl border border-neutral-200 animate-fade-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-neutral-100">
                <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  Select Size to Bag
                </span>
                <button
                  onClick={() => setShowSizePicker(false)}
                  className="text-[10px] font-bold text-neutral-400 hover:text-black uppercase"
                >
                  ✕
                </button>
              </div>
              <div className="grid grid-cols-5 gap-1">
                {sizes.map((s) => (
                  <button
                    key={s}
                    disabled={isAdding}
                    onClick={(e) => handleQuickAdd(e, s)}
                    className="py-1.5 text-center text-xs font-bold border border-neutral-200 hover:border-black hover:bg-black hover:text-white rounded transition-colors text-neutral-800"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 px-1">
        {/* Category tag */}
        <span className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider mb-1">
          {product.categoryName}
        </span>

        {/* Product Title */}
        <Link
          to={`/products/${product.handle}`}
          className="text-xs md:text-sm font-semibold text-neutral-900 hover:text-rexez-red transition-colors line-clamp-1 mb-1.5"
          title={product.title}
        >
          {product.title}
        </Link>

        {/* Rating */}
        <div className="flex items-center space-x-1 mb-2">
          <div className="flex items-center text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-amber-500 text-amber-500" />
            ))}
          </div>
          <span className="text-[11px] font-medium text-neutral-400">
            ({product.reviewCount || 12})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2 pt-1">
          <span className="text-xs md:text-sm font-bold text-neutral-900">
            {storeInfo.currency} {product.price.toLocaleString()}
          </span>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="text-[11px] md:text-xs text-neutral-400 line-through">
              {storeInfo.currency} {product.compareAtPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Dedicated WhatsApp Buy Now Button */}
        <div className="mt-3 pt-2 border-t border-neutral-100">
          {!showWhatsAppSizePicker ? (
            <button
              onClick={(e) => handleCardBuyNow(e, null)}
              className="w-full bg-[#25D366] hover:bg-[#20ba5a] active:bg-[#1caa4f] text-white py-2 px-3 rounded text-[11px] font-extrabold uppercase tracking-wider flex items-center justify-center space-x-1.5 transition-colors shadow-sm"
              title="Order this product directly on WhatsApp"
            >
              <svg
                className="w-3.5 h-3.5 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
              </svg>
              <span>Buy Now</span>
            </button>
          ) : (
            <div
              className="bg-emerald-50/70 p-2 rounded border border-emerald-300 animate-fade-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-1 mb-1 border-b border-emerald-200">
                <span className="text-[10px] font-bold text-emerald-900 uppercase">
                  Select Size:
                </span>
                <button
                  onClick={() => setShowWhatsAppSizePicker(false)}
                  className="text-[10px] text-neutral-500 hover:text-black font-bold"
                >
                  ✕
                </button>
              </div>
              <div className="grid grid-cols-5 gap-1">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={(e) => handleCardBuyNow(e, s)}
                    className="py-1 text-center text-[10px] font-bold border border-emerald-300 bg-white hover:bg-[#25D366] hover:text-white rounded transition-colors text-neutral-800"
                    title={`Order size ${s} on WhatsApp`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
