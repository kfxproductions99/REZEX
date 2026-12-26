import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Star,
  ShoppingBag,
  Zap,
  Ruler,
  Truck,
  RotateCcw,
  ShieldCheck,
  ChevronRight,
  Plus,
  Minus,
  MessageCircle,
  Share2,
  CheckCircle2,
  ArrowRight,
  AlertCircle
} from 'lucide-react';
import { products, storeInfo, reviews as globalReviews } from '../data/storeData';
import { useCart } from '../context/CartContext';
import { openWhatsAppOrder } from '../utils/whatsapp';
import ProductCard from '../components/ProductCard';
import SizeGuideModal from '../components/SizeGuideModal';

export default function ProductDetailPage() {
  const { handle } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // Find product by handle
  const product = products.find(p => p.handle === handle) || products[0];

  // State
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [sizeError, setSizeError] = useState('');
  const [colorError, setColorError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('features');
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [copiedLink, setCopiedLink] = useState(false);

  // Reviews state for this product
  const [localReviews, setLocalReviews] = useState(() => {
    return [
      {
        id: 101,
        author: "Shahmeer R.",
        rating: 5,
        city: "Karachi",
        date: "2 days ago",
        verified: true,
        title: "Legit best purchase of this season",
        text: "Fabric weight and stitching are 10/10. Snug fit on the arms and chest, doesn't ride up when doing pullups or bench."
      },
      {
        id: 102,
        author: "Ahmad K.",
        rating: 5,
        city: "Lahore",
        date: "1 week ago",
        verified: true,
        title: "Streetwear look is unmatched",
        text: "Pair this with dark sweatpants and white sneakers. Cleanest silhouette you can get in Pakistan without paying 3x import duties."
      }
    ];
  });
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({ name: '', city: 'Karachi', rating: 5, title: '', comment: '' });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Initialize variant defaults when product changes
  useEffect(() => {
    setSelectedImage(0);
    setQuantity(1);
    setSizeError('');
    setColorError('');
    window.scrollTo(0, 0);

    // Default size is not selected so customer is explicitly asked to choose
    setSelectedSize('');

    const colorOpt = product.options?.find(o => o.name.toLowerCase() === 'color');
    if (colorOpt && colorOpt.values.length > 0) {
      setSelectedColor(colorOpt.values[0]);
    } else {
      setSelectedColor('Standard');
    }
  }, [handle, product]);

  const fallbackImg =
    'https://cdn.shopify.com/s/files/1/0618/1906/0339/files/HeatherGreyCrackedXHoodie_1.png?v=1795259079';
  const images = product.images && product.images.length > 0 ? product.images : [
    fallbackImg
  ];

  const sizes = product.sizes && product.sizes.length > 0 ? product.sizes : ['S', 'M', 'L', 'XL', '2XL'];
  const colorOption = product.options?.find(o => o.name.toLowerCase() === 'color');

  // Related products from same category
  const relatedProducts = products
    .filter(p => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError('Please select a size first');
      return;
    }
    setSizeError('');
    addToCart(product, selectedSize, selectedColor || 'Standard', quantity, true);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      setSizeError('Please select a size first');
      return;
    }
    setSizeError('');

    if (colorOption && colorOption.values?.length > 1 && !selectedColor) {
      setColorError('Please select a color first');
      return;
    }
    setColorError('');

    openWhatsAppOrder({
      productName: product.title,
      price: product.price,
      size: selectedSize,
      color: selectedColor || 'Standard',
      quantity: quantity,
      productLink: window.location.href
    });
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;
    const rev = {
      id: Date.now(),
      author: newReview.name,
      rating: Number(newReview.rating),
      city: newReview.city || 'Pakistan',
      date: 'Just now',
      verified: true,
      title: newReview.title || 'Verified review',
      text: newReview.comment
    };
    setLocalReviews([rev, ...localReviews]);
    setReviewSubmitted(true);
    setShowReviewForm(false);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumb Navigation */}
      <div className="border-b border-neutral-200 bg-neutral-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center space-x-2 text-xs text-neutral-500 font-medium">
            <Link to="/" className="hover:text-black transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to={`/collections/${product.categorySlug}`} className="hover:text-black transition-colors">
              {product.categoryName}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-neutral-900 font-bold truncate max-w-[200px] sm:max-w-none">
              {product.title}
            </span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* LEFT: Product Image Gallery (7 cols) */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto max-h-[560px] scrollbar-none flex-shrink-0">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-16 h-20 md:w-20 md:h-24 rounded border-2 overflow-hidden flex-shrink-0 transition-all ${
                      selectedImage === idx ? 'border-black shadow-md' : 'border-neutral-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = fallbackImg;
                      }}
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Main Image with Zoom */}
            <div
              className="flex-1 aspect-[4/5] bg-neutral-100 rounded-lg overflow-hidden relative cursor-zoom-in border border-neutral-200"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={images[selectedImage]}
                alt={product.title}
                className={`w-full h-full object-cover transition-transform duration-200 ${
                  isZoomed ? 'scale-150' : 'scale-100'
                }`}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = fallbackImg;
                }}
                style={
                  isZoomed
                    ? {
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`
                      }
                    : undefined
                }
              />

              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <div className="absolute top-4 left-4 bg-rexez-red text-white text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow">
                  Sale -{product.discountPercentage}%
                </div>
              )}

              <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-sm text-white text-[11px] px-2.5 py-1 rounded pointer-events-none">
                Hover to Zoom
              </div>
            </div>
          </div>

          {/* RIGHT: Product Details & Purchase Controls (5 cols) */}
          <div className="lg:col-span-5 flex flex-col">
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-1.5">
              {product.categoryName} &bull; Sialkot Built
            </span>

            <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-neutral-900 mb-2">
              {product.title}
            </h1>

            {/* Rating summary */}
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span className="text-xs font-bold text-neutral-800">
                {product.rating} / 5.0
              </span>
              <span className="text-xs text-neutral-400">
                ({product.reviewCount} customer reviews)
              </span>
            </div>

            {/* Price block */}
            <div className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 mb-6 flex items-center justify-between">
              <div>
                <span className="text-xs text-neutral-500 block mb-0.5">Price</span>
                <div className="flex items-baseline space-x-2.5">
                  <span className="text-2xl font-black text-neutral-900">
                    {storeInfo.currency} {product.price.toLocaleString()}
                  </span>
                  {product.compareAtPrice && product.compareAtPrice > product.price && (
                    <span className="text-sm font-semibold text-neutral-400 line-through">
                      {storeInfo.currency} {product.compareAtPrice.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" /> In Stock
                </span>
                <span className="text-[10px] text-neutral-500 block mt-1">Tax included &bull; COD</span>
              </div>
            </div>

            {/* Color Selector if available */}
            {colorOption && colorOption.values.length > 0 && (
              <div className="mb-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                    Color: <strong className="text-neutral-700">{selectedColor || 'Select Color'}</strong>
                  </span>
                </div>
                {colorError && (
                  <div className="mb-2 p-2 bg-red-50 border border-red-300 rounded text-xs font-bold text-red-600 flex items-center gap-1.5 animate-pulse">
                    <AlertCircle className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
                    <span>{colorError}</span>
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {colorOption.values.map(color => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => {
                        setSelectedColor(color);
                        setColorError('');
                      }}
                      className={`px-3 py-1.5 text-xs font-semibold rounded border transition-all ${
                        selectedColor === color
                          ? 'border-black bg-black text-white shadow-sm'
                          : 'border-neutral-300 bg-white text-neutral-800 hover:border-black'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                  Size: <strong className={selectedSize ? "text-neutral-900" : "text-amber-600"}>{selectedSize || 'Choose your size'}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="text-xs font-semibold text-rexez-red hover:underline flex items-center gap-1"
                >
                  <Ruler className="w-3.5 h-3.5" /> Sizing Guide
                </button>
              </div>

              {/* Clear validation message when size hasn't been chosen */}
              {sizeError && (
                <div className="mb-2.5 p-3 bg-red-50 border-2 border-red-400 rounded-lg text-xs font-black text-red-700 flex items-center gap-2 animate-bounce shadow-sm">
                  <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                  <span>{sizeError}</span>
                </div>
              )}

              <div className="grid grid-cols-5 gap-2">
                {sizes.map(size => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError('');
                    }}
                    className={`py-3 text-center text-xs font-bold uppercase rounded border transition-all ${
                      selectedSize === size
                        ? 'border-black bg-black text-white shadow-md'
                        : sizeError
                        ? 'border-red-300 bg-red-50/50 text-neutral-900 hover:border-black'
                        : 'border-neutral-200 bg-white text-neutral-800 hover:border-black'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector & Action Buttons */}
            <div className="space-y-3 mb-8">
              <div className="flex items-center space-x-3">
                <div className="flex items-center border border-neutral-300 rounded bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-neutral-600 hover:bg-neutral-100 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold text-neutral-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 text-neutral-600 hover:bg-neutral-100 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-black hover:bg-neutral-800 text-white py-3.5 px-6 rounded text-xs font-bold uppercase tracking-wider transition-colors shadow-md flex items-center justify-center space-x-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>
              </div>

              {/* Instant WhatsApp Buy Now Direct Button */}
              <button
                onClick={handleBuyNow}
                className="w-full bg-[#25D366] hover:bg-[#20ba5a] active:bg-[#1caa4f] text-white py-4 px-6 rounded-lg text-xs md:text-sm font-black uppercase tracking-wider transition-all shadow-lg flex items-center justify-center space-x-2.5 transform hover:-translate-y-0.5"
              >
                <svg
                  className="w-5 h-5 fill-current"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <span>Buy Now &bull; Order on WhatsApp</span>
              </button>
            </div>

            {/* Trust highlights */}
            <div className="grid grid-cols-2 gap-3 py-4 border-y border-neutral-200 text-xs text-neutral-600 mb-6">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-black flex-shrink-0" />
                <span>3–5 Days Nationwide COD</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-black flex-shrink-0" />
                <span>7-Day Size Exchange</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-black flex-shrink-0" />
                <span>100% Sialkot Craftsmanship</span>
              </div>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 text-neutral-600 hover:text-black transition-colors"
              >
                <Share2 className="w-4 h-4 flex-shrink-0" />
                <span>{copiedLink ? 'Link Copied!' : 'Share Product'}</span>
              </button>
            </div>

            {/* WhatsApp Sizing Prompt */}
            <a
              href={`https://wa.me/923355707010?text=${encodeURIComponent(`Hi Rexez, I have a question about ${product.title}${selectedSize ? ` (Size: ${selectedSize})` : ''}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-lg text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Ask about fit on WhatsApp: {storeInfo.whatsapp}</span>
            </a>
          </div>
        </div>

        {/* Product Information Tabs & Accordion */}
        <div className="mt-16 pt-10 border-t border-neutral-200">
          <div className="flex border-b border-neutral-200 mb-6 overflow-x-auto">
            {[
              { id: 'features', label: 'Features & Fabric' },
              { id: 'shipping', label: 'Delivery & Exchanges' },
              { id: 'reviews', label: `Reviews (${localReviews.length})` }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 px-6 text-xs sm:text-sm font-bold uppercase tracking-wider border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'border-black text-black'
                    : 'border-transparent text-neutral-400 hover:text-neutral-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'features' && (
            <div className="max-w-4xl space-y-4 text-xs sm:text-sm text-neutral-700 leading-relaxed animate-fade-in">
              <div
                dangerouslySetInnerHTML={{ __html: product.description }}
                className="prose prose-sm max-w-none text-neutral-700 space-y-3"
              />
              <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200 mt-6">
                <h4 className="font-bold uppercase tracking-wider text-neutral-900 mb-2">Care Instructions</h4>
                <p className="text-xs text-neutral-600">
                  Machine wash cold with like colours inside-out. Do not bleach. Tumble dry low or hang dry in shade. Do not iron directly over silicone print.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="max-w-4xl space-y-4 text-xs sm:text-sm text-neutral-700 leading-relaxed animate-fade-in">
              <h4 className="font-bold uppercase tracking-wider text-neutral-900">Nationwide Shipping</h4>
              <p>
                We ship all orders directly from our manufacturing hub in Sialkot, Pakistan. Orders are dispatched within 24 to 48 hours and arrive at your doorstep within 3 to 5 business days.
              </p>
              <h4 className="font-bold uppercase tracking-wider text-neutral-900 pt-3">Cash on Delivery (COD)</h4>
              <p>
                Cash on delivery is available for all cities, towns, and regions in Pakistan. Free shipping applies automatically to all carts totaling Rs. 5,000 or more.
              </p>
              <h4 className="font-bold uppercase tracking-wider text-neutral-900 pt-3">7-Day Size Exchange</h4>
              <p>
                If the size is not ideal, message our WhatsApp support within 7 days of receiving your parcel. As long as the garment is unworn, unwashed, and tags remain attached, we will swap the size promptly.
              </p>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="max-w-4xl animate-fade-in">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-neutral-200">
                <div>
                  <h4 className="text-base font-bold uppercase tracking-tight text-neutral-900">
                    Customer Feedback
                  </h4>
                  <p className="text-xs text-neutral-500">Based on verified buyer purchases</p>
                </div>
                <button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="px-4 py-2 bg-black text-white text-xs font-bold uppercase tracking-wider rounded hover:bg-neutral-800 transition-colors"
                >
                  {showReviewForm ? 'Cancel' : 'Write a Review'}
                </button>
              </div>

              {/* Review Submission Form */}
              {showReviewForm && (
                <form onSubmit={handleReviewSubmit} className="mb-8 p-6 bg-neutral-50 rounded-xl border border-neutral-200 space-y-4 animate-fade-in">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-black">Write Your Review</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-600 block mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={newReview.name}
                        onChange={e => setNewReview({ ...newReview, name: e.target.value })}
                        placeholder="e.g. Bilal Khan"
                        className="w-full px-3 py-2 text-xs border border-neutral-300 rounded focus:border-black outline-none bg-white"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-600 block mb-1">City</label>
                      <input
                        type="text"
                        value={newReview.city}
                        onChange={e => setNewReview({ ...newReview, city: e.target.value })}
                        placeholder="e.g. Karachi, Lahore, Islamabad"
                        className="w-full px-3 py-2 text-xs border border-neutral-300 rounded focus:border-black outline-none bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-600 block mb-1">Rating</label>
                    <select
                      value={newReview.rating}
                      onChange={e => setNewReview({ ...newReview, rating: e.target.value })}
                      className="px-3 py-2 text-xs border border-neutral-300 rounded focus:border-black outline-none bg-white font-semibold"
                    >
                      <option value="5">★★★★★ (5 Stars - Excellent)</option>
                      <option value="4">★★★★☆ (4 Stars - Good)</option>
                      <option value="3">★★★☆☆ (3 Stars - Average)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-600 block mb-1">Review Headline</label>
                    <input
                      type="text"
                      value={newReview.title}
                      onChange={e => setNewReview({ ...newReview, title: e.target.value })}
                      placeholder="e.g. Great compression, perfectly snug"
                      className="w-full px-3 py-2 text-xs border border-neutral-300 rounded focus:border-black outline-none bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-600 block mb-1">Detailed Review</label>
                    <textarea
                      required
                      rows={3}
                      value={newReview.comment}
                      onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
                      placeholder="Describe the fabric feel, fit, sizing, and your training experience..."
                      className="w-full px-3 py-2 text-xs border border-neutral-300 rounded focus:border-black outline-none bg-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-wider rounded hover:bg-neutral-800 transition-colors"
                  >
                    Submit Review
                  </button>
                </form>
              )}

              {reviewSubmitted && (
                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded text-xs text-emerald-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Thank you for your feedback! Your review has been added.</span>
                </div>
              )}

              {/* Review List */}
              <div className="space-y-4">
                {localReviews.map(r => (
                  <div key={r.id} className="p-4 bg-neutral-50 rounded-lg border border-neutral-200/80">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center text-amber-500">
                        {[...Array(r.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        ))}
                      </div>
                      <span className="text-[10px] text-neutral-400">{r.date}</span>
                    </div>
                    <h6 className="text-xs font-bold text-neutral-900 mb-1">{r.title}</h6>
                    <p className="text-xs text-neutral-600 leading-relaxed mb-2">{r.text}</p>
                    <div className="text-[11px] text-neutral-500 font-semibold">
                      {r.author} &bull; <span className="text-emerald-700">Verified Buyer ({r.city})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related Products Carousel */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-10 border-t border-neutral-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-[11px] font-bold tracking-widest uppercase text-rexez-red block mb-1">
                  You Might Also Like
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-neutral-900">
                  Related Products
                </h3>
              </div>
              <Link
                to={`/collections/${product.categorySlug}`}
                className="text-xs font-bold uppercase tracking-wider text-black hover:text-rexez-red transition-colors flex items-center gap-1"
              >
                View Collection <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map(rel => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}
      </div>

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        initialTab={
          product.categorySlug === 'compression-shirts'
            ? 'compression'
            : product.categorySlug === 'trousers' || product.categorySlug === 'shorts'
            ? 'bottoms'
            : 'oversized'
        }
      />
    </div>
  );
}
