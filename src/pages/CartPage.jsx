import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, Truck, ShieldCheck, ChevronRight, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { storeInfo } from '../data/storeData';
import { openWhatsAppChat } from '../utils/whatsapp';

export default function CartPage() {
  const {
    cart,
    itemCount,
    subtotal,
    discountCode,
    discountAmount,
    shipping,
    total,
    isFreeShipping,
    remainingForFreeShipping,
    freeShippingProgress,
    removeFromCart,
    updateQuantity,
    applyDiscount,
    removeDiscount
  } = useCart();

  const [inputCode, setInputCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const navigate = useNavigate();

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    if (!inputCode.trim()) return;

    const res = applyDiscount(inputCode);
    if (res.success) {
      setCouponSuccess(res.message);
      setInputCode('');
    } else {
      setCouponError(res.message);
    }
  };

  const handleWhatsAppCartOrder = () => {
    const itemsList = cart
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.title} (Size: ${item.size || 'Standard'}, Qty: ${item.quantity}) - Rs. ${(item.price * item.quantity).toLocaleString()}`
      )
      .join('\n');
    const message = `Hello! I want to order these items from Rexez:

${itemsList}

* Subtotal: Rs. ${subtotal.toLocaleString()}
${discountCode ? `* Discount: -Rs. ${discountAmount.toLocaleString()} (${discountCode})\n` : ''}* Shipping: ${shipping === 0 ? 'FREE' : `Rs. ${shipping}`}
* Total Amount: Rs. ${total.toLocaleString()}

Please confirm my order and availability.`;
    openWhatsAppChat(message);
  };

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Breadcrumb */}
      <div className="border-b border-neutral-200 bg-neutral-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center space-x-2 text-xs text-neutral-500 font-medium">
            <Link to="/" className="hover:text-black transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-neutral-900 font-bold">Your Shopping Cart</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-neutral-900 mb-8">
          Shopping Cart ({itemCount} {itemCount === 1 ? 'item' : 'items'})
        </h1>

        {cart.length === 0 ? (
          <div className="text-center py-24 bg-neutral-50 rounded-2xl border border-neutral-200 max-w-2xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mx-auto mb-4 text-neutral-400">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-bold uppercase tracking-wider text-neutral-900 mb-2">
              Your cart is currently empty
            </h2>
            <p className="text-xs text-neutral-500 max-w-sm mx-auto mb-8">
              Explore our compression tops, hoodies, drop-shoulder tees and sweatpants.
            </p>
            <Link
              to="/collections/all"
              className="px-8 py-3.5 bg-black hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors inline-block"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Items List (8 cols) */}
            <div className="lg:col-span-8 space-y-4">
              {/* Free shipping notice */}
              <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-xl">
                <div className="flex items-center justify-between text-xs font-semibold text-neutral-800 mb-2">
                  <span className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-black" />
                    {isFreeShipping ? (
                      <span className="text-emerald-700 font-bold">You qualify for FREE nationwide delivery!</span>
                    ) : (
                      <span>
                        Add <strong className="text-black">{storeInfo.currency} {remainingForFreeShipping.toLocaleString()}</strong> more to unlock FREE SHIPPING
                      </span>
                    )}
                  </span>
                  <span className="text-[11px] font-bold text-neutral-500">{Math.round(freeShippingProgress)}%</span>
                </div>
                <div className="w-full bg-neutral-200 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${isFreeShipping ? 'bg-emerald-600' : 'bg-black'}`}
                    style={{ width: `${freeShippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Items Table */}
              <div className="border border-neutral-200 rounded-xl overflow-hidden divide-y divide-neutral-200 bg-white">
                {cart.map((item) => (
                  <div key={item.id} className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center space-x-4">
                      <Link
                        to={`/products/${item.handle}`}
                        className="w-20 h-24 bg-neutral-100 rounded-lg overflow-hidden flex-shrink-0 border border-neutral-200"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://cdn.shopify.com/s/files/1/0618/1906/0339/files/HeatherGreyCrackedXHoodie_1.png?v=1795259079';
                          }}
                        />
                      </Link>
                      <div>
                        <Link
                          to={`/products/${item.handle}`}
                          className="text-sm font-bold uppercase tracking-tight text-neutral-900 hover:text-rexez-red transition-colors"
                        >
                          {item.title}
                        </Link>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-semibold text-neutral-600 bg-neutral-100 px-2 py-0.5 rounded">
                            Size: {item.size}
                          </span>
                          {item.color && item.color !== 'Default' && (
                            <span className="text-xs font-semibold text-neutral-600 bg-neutral-100 px-2 py-0.5 rounded">
                              {item.color}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-neutral-500 mt-1 sm:hidden">
                          {storeInfo.currency} {item.price.toLocaleString()} each
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto space-x-6">
                      {/* Qty controls */}
                      <div className="flex items-center border border-neutral-300 rounded bg-white">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 text-neutral-600 hover:bg-neutral-100 transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-bold text-neutral-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 text-neutral-600 hover:bg-neutral-100 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Total price for item */}
                      <span className="text-sm font-bold text-neutral-900 min-w-[90px] text-right">
                        {storeInfo.currency} {(item.price * item.quantity).toLocaleString()}
                      </span>

                      {/* Remove button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-neutral-400 hover:text-red-600 p-1.5 transition-colors"
                        title="Remove product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center pt-2">
                <Link
                  to="/collections/all"
                  className="text-xs font-bold uppercase tracking-wider text-neutral-600 hover:text-black flex items-center gap-1"
                >
                  &larr; Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary Box (4 cols) */}
            <div className="lg:col-span-4">
              <div className="bg-neutral-50 rounded-2xl border border-neutral-200 p-6 space-y-6 sticky top-28">
                <h2 className="text-sm font-bold uppercase tracking-wider text-black border-b border-neutral-200 pb-3">
                  Order Summary
                </h2>

                {/* Coupon Input */}
                <div>
                  {discountCode ? (
                    <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs">
                      <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                        <Tag className="w-3.5 h-3.5" />
                        <span>Code: {discountCode} (10% OFF)</span>
                      </div>
                      <button
                        onClick={removeDiscount}
                        className="text-xs font-bold text-neutral-400 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input
                        type="text"
                        value={inputCode}
                        onChange={(e) => setInputCode(e.target.value)}
                        placeholder="Discount code (e.g. REX10)"
                        className="flex-1 px-3 py-2 text-xs border border-neutral-300 rounded focus:border-black outline-none uppercase font-semibold bg-white"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-black text-white text-xs font-bold uppercase tracking-wider rounded hover:bg-neutral-800 transition-colors"
                      >
                        Apply
                      </button>
                    </form>
                  )}
                  {couponError && <p className="text-[11px] text-red-600 mt-1">{couponError}</p>}
                  {couponSuccess && <p className="text-[11px] text-emerald-600 mt-1">{couponSuccess}</p>}
                </div>

                {/* Costs */}
                <div className="space-y-2.5 text-xs text-neutral-600 border-t border-neutral-200 pt-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-neutral-900">
                      {storeInfo.currency} {subtotal.toLocaleString()}
                    </span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Discount ({discountCode})</span>
                      <span className="font-semibold">
                        -{storeInfo.currency} {discountAmount.toLocaleString()}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Delivery</span>
                    <span className="font-semibold text-neutral-900">
                      {shipping === 0 ? (
                        <span className="text-emerald-700 font-bold uppercase">Free</span>
                      ) : (
                        `${storeInfo.currency} ${shipping.toLocaleString()}`
                      )}
                    </span>
                  </div>

                  <div className="flex justify-between text-base font-black text-neutral-900 pt-3 border-t border-neutral-200">
                    <span>Total Amount</span>
                    <span>{storeInfo.currency} {total.toLocaleString()}</span>
                  </div>
                </div>

                {/* Checkout CTAs */}
                <div className="space-y-2.5">
                  <button
                    onClick={handleWhatsAppCartOrder}
                    className="w-full bg-[#25D366] hover:bg-[#20ba5a] active:bg-[#1caa4f] text-white py-3.5 px-6 rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md flex items-center justify-center space-x-2"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Order Entire Bag via WhatsApp</span>
                  </button>

                  <button
                    onClick={() => navigate('/checkout')}
                    className="w-full bg-black hover:bg-neutral-800 text-white py-3.5 px-6 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center justify-center space-x-2"
                  >
                    <span>Proceed to Standard Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-[11px] text-neutral-500 text-center space-y-1">
                  <p>Cash on Delivery available nationwide.</p>
                  <p>Orders dispatched directly from Sialkot.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
