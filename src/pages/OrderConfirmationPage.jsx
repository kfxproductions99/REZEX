import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2, PackageCheck, Printer, MessageCircle, ArrowRight, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { storeInfo } from '../data/storeData';

export default function OrderConfirmationPage() {
  const { orderId } = useParams();
  const { orders } = useCart();

  const order = orders.find(o => o.orderId === orderId) || orders[0] || {
    orderId: orderId || 'RX-991204',
    date: 'Today',
    customer: { name: 'Valued Customer', phone: '03XX XXXXXXX' },
    shippingAddress: { address: 'Delivery Address', city: 'Karachi' },
    paymentMethod: 'Cash on Delivery (COD)',
    items: [],
    subtotal: 3999,
    discountAmount: 0,
    shipping: 0,
    total: 3999,
    status: 'Confirmed - Preparing for Dispatch from Sialkot'
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-neutral-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Card */}
        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6 sm:p-10 mb-8">
          <div className="text-center pb-8 border-b border-neutral-200">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-700 block mb-1">
              Order Confirmed &bull; Cash on Delivery
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-neutral-900 mb-2">
              Thank You for Your Order!
            </h1>
            <p className="text-xs sm:text-sm text-neutral-500 max-w-md mx-auto">
              Your order has been recorded in our system. We are preparing your parcel for dispatch from our Sialkot warehouse.
            </p>
            <div className="mt-4 inline-block px-4 py-2 bg-neutral-100 rounded-lg text-xs font-mono font-bold text-neutral-800">
              Order Reference: {order.orderId}
            </div>
          </div>

          {/* Dispatch Notice */}
          <div className="my-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3">
            <Truck className="w-5 h-5 text-emerald-700 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-emerald-900 leading-relaxed">
              <strong className="block font-bold">Estimated Delivery: 3 to 5 Working Days</strong>
              Our team will send a WhatsApp confirmation with courier tracking details as soon as the package is handed over to the courier in Sialkot.
            </div>
          </div>

          {/* Delivery & Customer Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-neutral-200 text-xs">
            <div>
              <h3 className="font-bold uppercase tracking-wider text-neutral-400 mb-2">
                Customer Details
              </h3>
              <p className="font-bold text-neutral-900 text-sm">{order.customer?.name}</p>
              <p className="text-neutral-600">{order.customer?.phone}</p>
              {order.customer?.email && <p className="text-neutral-600">{order.customer.email}</p>}
            </div>

            <div>
              <h3 className="font-bold uppercase tracking-wider text-neutral-400 mb-2">
                Shipping Destination
              </h3>
              <p className="text-neutral-800">{order.shippingAddress?.address}</p>
              {order.shippingAddress?.apartment && <p className="text-neutral-600">{order.shippingAddress.apartment}</p>}
              <p className="font-bold text-neutral-900">{order.shippingAddress?.city}, Pakistan</p>
              <p className="text-neutral-600 mt-1">Payment: <strong>{order.paymentMethod}</strong></p>
            </div>
          </div>

          {/* Items Table */}
          <div className="py-6 border-b border-neutral-200">
            <h3 className="font-bold uppercase tracking-wider text-neutral-400 text-xs mb-4">
              Items Ordered
            </h3>
            <div className="divide-y divide-neutral-100">
              {order.items?.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-12 h-14 object-cover rounded border border-neutral-200"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://cdn.shopify.com/s/files/1/0618/1906/0339/files/HeatherGreyCrackedXHoodie_1.png?v=1795259079';
                      }}
                    />
                    <div>
                      <h4 className="text-xs font-bold text-neutral-900">{item.title}</h4>
                      <p className="text-[11px] text-neutral-500">Size: {item.size} &bull; Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-neutral-900">
                    {storeInfo.currency} {(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="space-y-1.5 pt-4 text-xs text-neutral-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{storeInfo.currency} {order.subtotal?.toLocaleString()}</span>
              </div>
              {order.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount</span>
                  <span>-{storeInfo.currency} {order.discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{order.shipping === 0 ? 'FREE' : `${storeInfo.currency} ${order.shipping}`}</span>
              </div>
              <div className="flex justify-between text-sm font-black text-neutral-900 pt-2 border-t border-neutral-200">
                <span>Total Amount Due on Delivery</span>
                <span>{storeInfo.currency} {order.total?.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              onClick={handlePrint}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-3 border border-neutral-300 rounded-lg text-xs font-bold uppercase tracking-wider text-neutral-700 hover:bg-neutral-50 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print Receipt</span>
            </button>

            <div className="flex items-center space-x-3 w-full sm:w-auto">
              <a
                href={`https://wa.me/923355707010?text=${encodeURIComponent(`Hi Rexez, I just placed order ${order.orderId}. Can you confirm my dispatch?`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Track on WhatsApp</span>
              </a>

              <Link
                to="/collections/all"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 px-6 py-3 bg-black hover:bg-neutral-800 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
