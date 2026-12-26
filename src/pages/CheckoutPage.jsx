import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Truck, ArrowLeft, CheckCircle2, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { storeInfo } from '../data/storeData';
import rexezLogo from '../assets/rexez_logo.png';

export default function CheckoutPage() {
  const { cart, subtotal, discountCode, discountAmount, shipping, total, placeOrder } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    apartment: '',
    city: 'Karachi',
    postalCode: '',
    notes: '',
    paymentMethod: 'Cash on Delivery (COD)'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const pakistaniCities = [
    'Karachi',
    'Lahore',
    'Islamabad',
    'Rawalpindi',
    'Sialkot',
    'Faisalabad',
    'Peshawar',
    'Quetta',
    'Multan',
    'Gujranwala',
    'Hyderabad',
    'Abbottabad',
    'Bahawalpur',
    'Sargodha',
    'Gujrat',
    'Mardan',
    'Sukkur',
    'Mirpur (AJK)',
    'Other City'
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!form.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!form.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required for delivery confirmation';
    if (!form.address.trim()) newErrors.address = 'Delivery address is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const order = placeOrder({
        customer: {
          name: `${form.firstName} ${form.lastName}`,
          email: form.email,
          phone: form.phone
        },
        shippingAddress: {
          address: form.address,
          apartment: form.apartment,
          city: form.city,
          postalCode: form.postalCode,
          notes: form.notes
        },
        paymentMethod: form.paymentMethod
      });

      setIsSubmitting(false);
      navigate(`/order-confirmation/${order.orderId}`);
    }, 800);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-bold uppercase tracking-tight text-neutral-900 mb-3">
          Your Cart is Empty
        </h2>
        <p className="text-xs text-neutral-500 mb-6">
          Add items to your cart before proceeding to checkout.
        </p>
        <Link
          to="/collections/all"
          className="px-6 py-3 bg-black text-white text-xs font-bold uppercase tracking-wider rounded inline-block"
        >
          Explore Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-neutral-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Checkout Header */}
        <div className="flex items-center justify-between pb-8 mb-8 border-b border-neutral-200">
          <Link to="/" className="inline-block">
            <img src={rexezLogo} alt="Rexez Fitwear" className="h-8 w-auto object-contain" />
          </Link>
          <div className="flex items-center space-x-2 text-xs font-semibold text-neutral-600">
            <Lock className="w-3.5 h-3.5 text-black" />
            <span>Encrypted &amp; Secure Checkout</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Customer & Address Form (7 cols) */}
          <div className="lg:col-span-7 space-y-8 bg-white p-6 sm:p-8 rounded-2xl border border-neutral-200 shadow-sm">
            {/* Contact Information */}
            <div>
              <h2 className="text-base font-bold uppercase tracking-tight text-neutral-900 mb-4 pb-2 border-b border-neutral-100">
                1. Contact Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-700 block mb-1">
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="e.g. Daniyal"
                    className={`w-full px-3.5 py-2.5 text-xs border rounded focus:outline-none focus:border-black ${
                      errors.firstName ? 'border-red-500 bg-red-50/50' : 'border-neutral-300'
                    }`}
                  />
                  {errors.firstName && <p className="text-[10px] text-red-600 mt-1">{errors.firstName}</p>}
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-700 block mb-1">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="e.g. Khan"
                    className={`w-full px-3.5 py-2.5 text-xs border rounded focus:outline-none focus:border-black ${
                      errors.lastName ? 'border-red-500 bg-red-50/50' : 'border-neutral-300'
                    }`}
                  />
                  {errors.lastName && <p className="text-[10px] text-red-600 mt-1">{errors.lastName}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-700 block mb-1">
                    Phone Number (WhatsApp for Dispatch Updates) *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="03XX XXXXXXX"
                    className={`w-full px-3.5 py-2.5 text-xs border rounded focus:outline-none focus:border-black font-mono ${
                      errors.phone ? 'border-red-500 bg-red-50/50' : 'border-neutral-300'
                    }`}
                  />
                  {errors.phone && <p className="text-[10px] text-red-600 mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-700 block mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="yourname@gmail.com"
                    className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 rounded focus:outline-none focus:border-black"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div>
              <h2 className="text-base font-bold uppercase tracking-tight text-neutral-900 mb-4 pb-2 border-b border-neutral-100">
                2. Delivery Address
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-700 block mb-1">
                    Street Address / House / Plot # *
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="e.g. House 42, Street 8, Sector F-7/2"
                    className={`w-full px-3.5 py-2.5 text-xs border rounded focus:outline-none focus:border-black ${
                      errors.address ? 'border-red-500 bg-red-50/50' : 'border-neutral-300'
                    }`}
                  />
                  {errors.address && <p className="text-[10px] text-red-600 mt-1">{errors.address}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-700 block mb-1">
                      City *
                    </label>
                    <select
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 rounded focus:outline-none focus:border-black bg-white font-medium"
                    >
                      {pakistaniCities.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-700 block mb-1">
                      Apartment, Suite, Landmark (Optional)
                    </label>
                    <input
                      type="text"
                      name="apartment"
                      value={form.apartment}
                      onChange={handleChange}
                      placeholder="e.g. Near PSO Pump"
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 rounded focus:outline-none focus:border-black"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-700 block mb-1">
                    Special Delivery Instructions
                  </label>
                  <textarea
                    name="notes"
                    rows={2}
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="e.g. Please call before delivery"
                    className="w-full px-3.5 py-2 text-xs border border-neutral-300 rounded focus:outline-none focus:border-black"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div>
              <h2 className="text-base font-bold uppercase tracking-tight text-neutral-900 mb-4 pb-2 border-b border-neutral-100">
                3. Payment Method
              </h2>
              <div className="space-y-3">
                <label className="flex items-center justify-between p-4 border-2 border-black rounded-xl bg-neutral-50 cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Cash on Delivery (COD)"
                      checked={form.paymentMethod === 'Cash on Delivery (COD)'}
                      onChange={handleChange}
                      className="w-4 h-4 text-black focus:ring-black"
                    />
                    <div>
                      <span className="text-xs font-bold text-neutral-900 block">
                        Cash on Delivery (COD)
                      </span>
                      <span className="text-[11px] text-neutral-500">
                        Pay with cash upon delivery at your doorstep
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                    Recommended
                  </span>
                </label>

                <label className="flex items-center justify-between p-4 border border-neutral-200 rounded-xl hover:border-neutral-300 cursor-pointer">
                  <div className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Direct Bank Transfer / Raast"
                      checked={form.paymentMethod === 'Direct Bank Transfer / Raast'}
                      onChange={handleChange}
                      className="w-4 h-4 text-black focus:ring-black"
                    />
                    <div>
                      <span className="text-xs font-bold text-neutral-900 block">
                        Direct Bank Transfer / Raast / Nayapay / Sadapay
                      </span>
                      <span className="text-[11px] text-neutral-500">
                        Bank details provided on receipt screen
                      </span>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-black hover:bg-neutral-800 text-white py-4 px-6 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <span>Confirming Order...</span>
              ) : (
                <span>Place Order &bull; Total {storeInfo.currency} {total.toLocaleString()}</span>
              )}
            </button>
          </div>

          {/* RIGHT: Order Summary (5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-neutral-200 p-6 space-y-6 sticky top-28 shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
                <h3 className="text-sm font-bold uppercase tracking-wider text-black">
                  Order Summary ({cart.length})
                </h3>
                <Link to="/cart" className="text-xs text-neutral-500 hover:text-black">
                  Edit Cart
                </Link>
              </div>

              {/* Items List */}
              <div className="max-h-80 overflow-y-auto divide-y divide-neutral-100 pr-1">
                {cart.map(item => (
                  <div key={item.id} className="py-3 flex items-center space-x-3">
                    <div className="w-14 h-16 bg-neutral-100 rounded overflow-hidden flex-shrink-0 border border-neutral-200 relative">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://cdn.shopify.com/s/files/1/0618/1906/0339/files/HeatherGreyCrackedXHoodie_1.png?v=1795259079';
                        }}
                      />
                      <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-neutral-900 truncate">{item.title}</h4>
                      <p className="text-[10px] text-neutral-500">Size: {item.size} {item.color && item.color !== 'Default' ? `| ${item.color}` : ''}</p>
                    </div>
                    <span className="text-xs font-bold text-neutral-900">
                      {storeInfo.currency} {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              {/* Cost Calculations */}
              <div className="space-y-2 text-xs text-neutral-600 border-t border-neutral-200 pt-4">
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

                <div className="flex justify-between text-base font-black text-neutral-900 pt-3 border-t border-neutral-200">
                  <span>Total Amount</span>
                  <span>{storeInfo.currency} {total.toLocaleString()}</span>
                </div>
              </div>

              {/* Assurance */}
              <div className="p-3 bg-neutral-50 rounded-lg border border-neutral-200 text-[11px] text-neutral-600 space-y-1">
                <p className="flex items-center gap-1.5 font-bold text-neutral-900">
                  <Truck className="w-3.5 h-3.5 text-black" />
                  Dispatched directly from Sialkot, Pakistan
                </p>
                <p>Delivery time: 3 to 5 business days. Pay in cash when the courier hands you the parcel.</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
