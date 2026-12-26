import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, Check, Truck, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { storeInfo } from '../data/storeData';
import { openWhatsAppChat } from '../utils/whatsapp';

export default function CartDrawer() {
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
    freeShippingThreshold,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    applyDiscount,
    removeDiscount
  } = useCart();

  const [inputCode, setInputCode] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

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

  const handleCheckoutClick = () => {
    closeCart();
    navigate('/checkout');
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
    closeCart();
    openWhatsAppChat(message);
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col animate-drawer-right">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-neutral-900" />
              <h2 className="text-base font-bold uppercase tracking-wider text-neutral-900">
                Shopping Cart ({itemCount})
              </h2>
            </div>
            <button
              onClick={closeCart}
              className="p-1.5 rounded-full hover:bg-neutral-100 text-neutral-500 hover:text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="px-6 py-3.5 bg-neutral-50 border-b border-neutral-200">
            <div className="flex items-center justify-between text-xs font-semibold text-neutral-800 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-neutral-700" />
                {isFreeShipping ? (
                  <span className="text-emerald-700 font-bold">You have unlocked FREE SHIPPING!</span>
                ) : (
                  <span>
                    Add <strong className="text-black">{storeInfo.currency} {remainingForFreeShipping.toLocaleString()}</strong> more for FREE SHIPPING
                  </span>
                )}
              </span>
              <span className="text-[11px] text-neutral-500 font-bold">{Math.round(freeShippingProgress)}%</span>
            </div>
            <div className="w-full bg-neutral-200 h-1.5 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 rounded-full ${
                  isFreeShipping ? 'bg-emerald-600' : 'bg-black'
                }`}
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-neutral-100">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mb-4 text-neutral-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold uppercase tracking-wider text-neutral-900 mb-1">
                  Your cart is empty
                </h3>
                <p className="text-xs text-neutral-500 max-w-xs mb-6">
                  Looks like you haven't added any streetwear or gym activewear to your cart yet.
                </p>
                <button
                  onClick={closeCart}
                  className="px-6 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-wider rounded hover:bg-neutral-800 transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="py-4 flex gap-4">
                  <Link
                    to={`/products/${item.handle}`}
                    onClick={closeCart}
                    className="w-20 h-24 bg-neutral-100 rounded overflow-hidden flex-shrink-0 border border-neutral-200"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://cdn.shopify.com/s/files/1/0618/1906/0339/files/HeatherGreyCrackedXHoodie_1.png?v=1795259079';
                      }}
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <Link
                          to={`/products/${item.handle}`}
                          onClick={closeCart}
                          className="text-xs md:text-sm font-semibold text-neutral-900 hover:text-rexez-red line-clamp-1 transition-colors"
                        >
                          {item.title}
                        </Link>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-neutral-400 hover:text-rexez-red p-0.5 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Variant tags */}
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[11px] font-semibold text-neutral-600 bg-neutral-100 px-2 py-0.5 rounded">
                          Size: {item.size}
                        </span>
                        {item.color && item.color !== 'Default' && (
                          <span className="text-[11px] font-semibold text-neutral-600 bg-neutral-100 px-2 py-0.5 rounded">
                            {item.color}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-neutral-200 rounded">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-neutral-100 text-neutral-600 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-neutral-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-neutral-100 text-neutral-600 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Item Total Price */}
                      <div className="text-right">
                        <span className="text-xs md:text-sm font-bold text-neutral-900">
                          {storeInfo.currency} {(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer calculation & checkout */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-neutral-200 bg-neutral-50/50 space-y-4">
              {/* Promo Code Form */}
              <div>
                {discountCode ? (
                  <div className="flex items-center justify-between p-2.5 bg-emerald-50 border border-emerald-200 rounded text-xs">
                    <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                      <Tag className="w-3.5 h-3.5" />
                      <span>{discountCode} (10% OFF APPLIED)</span>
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
                      className="flex-1 px-3 py-2 text-xs border border-neutral-300 rounded focus:outline-none focus:border-black uppercase font-medium"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-neutral-900 hover:bg-black text-white text-xs font-bold uppercase tracking-wider rounded transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponError && <p className="text-[11px] text-red-600 mt-1">{couponError}</p>}
                {couponSuccess && <p className="text-[11px] text-emerald-600 mt-1">{couponSuccess}</p>}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-neutral-600">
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
                  <span>Delivery Charges</span>
                  <span className="font-semibold text-neutral-900">
                    {shipping === 0 ? (
                      <span className="text-emerald-700 font-bold uppercase">Free</span>
                    ) : (
                      `${storeInfo.currency} ${shipping.toLocaleString()}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-neutral-900 pt-2 border-t border-neutral-200">
                  <span>Total</span>
                  <span className="text-base text-black">
                    {storeInfo.currency} {total.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <button
                  onClick={handleWhatsAppCartOrder}
                  className="w-full bg-[#25D366] hover:bg-[#20ba5a] active:bg-[#1caa4f] text-white py-3 px-4 rounded text-xs font-black uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Order Entire Bag via WhatsApp</span>
                </button>

                <button
                  onClick={handleCheckoutClick}
                  className="w-full bg-black hover:bg-neutral-800 text-white py-3 px-4 rounded text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all shadow-md hover:shadow-lg"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <div className="flex justify-between text-[11px] text-neutral-500 pt-1">
                  <Link
                    to="/cart"
                    onClick={closeCart}
                    className="hover:underline font-semibold text-neutral-700"
                  >
                    View Full Cart Page
                  </Link>
                  <span>Taxes included. COD available.</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
