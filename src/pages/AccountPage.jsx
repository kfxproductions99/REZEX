import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { User, Package, LogIn, UserPlus, CheckCircle2, ChevronRight, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { storeInfo } from '../data/storeData';

export default function AccountPage() {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'login';
  const [activeTab, setActiveTab] = useState(initialTab);
  const { orders } = useCart();

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('rexez_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleLogin = (e) => {
    e.preventDefault();
    const mockUser = {
      name: loginForm.email.split('@')[0],
      email: loginForm.email
    };
    setUser(mockUser);
    localStorage.setItem('rexez_user', JSON.stringify(mockUser));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const newUser = {
      name: registerForm.name,
      email: registerForm.email,
      phone: registerForm.phone
    };
    setUser(newUser);
    localStorage.setItem('rexez_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('rexez_user');
  };

  return (
    <div className="bg-neutral-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-xs text-neutral-500 font-medium mb-8">
          <Link to="/" className="hover:text-black transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-neutral-900 font-bold">My Account</span>
        </div>

        <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
          {/* Header */}
          <div className="p-6 sm:p-8 bg-neutral-950 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-rexez-red block mb-1">
                Rexez Member Portal
              </span>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                {user ? `Welcome, ${user.name}` : 'Account Access'}
              </h1>
            </div>
            {user && (
              <button
                onClick={handleLogout}
                className="px-4 py-2 border border-neutral-700 hover:border-white text-xs font-bold uppercase tracking-wider rounded text-neutral-300 hover:text-white transition-colors"
              >
                Log Out
              </button>
            )}
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-neutral-200 bg-neutral-50">
            <button
              onClick={() => setActiveTab('orders')}
              className={`flex-1 py-3.5 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
                activeTab === 'orders'
                  ? 'border-black text-black bg-white'
                  : 'border-transparent text-neutral-500 hover:text-neutral-900'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Orders &amp; Tracking ({orders.length})</span>
            </button>
            {!user && (
              <>
                <button
                  onClick={() => setActiveTab('login')}
                  className={`flex-1 py-3.5 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
                    activeTab === 'login'
                      ? 'border-black text-black bg-white'
                      : 'border-transparent text-neutral-500 hover:text-neutral-900'
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </button>
                <button
                  onClick={() => setActiveTab('register')}
                  className={`flex-1 py-3.5 px-4 text-xs font-bold uppercase tracking-wider border-b-2 transition-colors flex items-center justify-center gap-1.5 ${
                    activeTab === 'register'
                      ? 'border-black text-black bg-white'
                      : 'border-transparent text-neutral-500 hover:text-neutral-900'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Register</span>
                </button>
              </>
            )}
          </div>

          {/* Tab Content */}
          <div className="p-6 sm:p-8">
            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <div>
                <h2 className="text-base font-bold uppercase tracking-tight text-neutral-900 mb-6">
                  Order History &amp; Dispatch Status
                </h2>

                {orders.length === 0 ? (
                  <div className="text-center py-14 bg-neutral-50 rounded-xl border border-neutral-200">
                    <Package className="w-10 h-10 text-neutral-400 mx-auto mb-3" />
                    <p className="text-sm font-bold text-neutral-800 uppercase tracking-wider mb-1">
                      No Orders Placed Yet
                    </p>
                    <p className="text-xs text-neutral-500 max-w-xs mx-auto mb-6">
                      When you place an order with Cash on Delivery, your tracking details will appear right here.
                    </p>
                    <Link
                      to="/collections/all"
                      className="px-6 py-2.5 bg-black text-white text-xs font-bold uppercase tracking-wider rounded"
                    >
                      Browse Collections
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {orders.map((o) => (
                      <div key={o.orderId} className="p-5 border border-neutral-200 rounded-xl bg-white shadow-sm space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
                          <div>
                            <span className="text-xs font-bold uppercase text-neutral-900 block">
                              Order #{o.orderId}
                            </span>
                            <span className="text-[11px] text-neutral-500">{o.date}</span>
                          </div>
                          <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-800 text-[11px] font-bold rounded-full">
                            <Truck className="w-3.5 h-3.5 text-emerald-700" />
                            {o.status}
                          </span>
                        </div>

                        {/* Items */}
                        <div className="divide-y divide-neutral-100">
                          {o.items?.map((it, i) => (
                            <div key={i} className="py-2.5 flex items-center justify-between text-xs">
                              <div className="flex items-center space-x-3">
                                <img src={it.image} alt="" className="w-10 h-12 object-cover rounded border border-neutral-200" />
                                <div>
                                  <span className="font-semibold text-neutral-900 block">{it.title}</span>
                                  <span className="text-neutral-500">Size: {it.size} &bull; Qty: {it.quantity}</span>
                                </div>
                              </div>
                              <span className="font-bold text-neutral-900">
                                {storeInfo.currency} {(it.price * it.quantity).toLocaleString()}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-neutral-100 text-xs">
                          <span className="text-neutral-600">Total Due on Delivery ({o.paymentMethod}):</span>
                          <span className="text-base font-extrabold text-neutral-900">
                            {storeInfo.currency} {o.total?.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* LOGIN TAB */}
            {activeTab === 'login' && !user && (
              <div className="max-w-md mx-auto">
                <h2 className="text-lg font-bold uppercase tracking-tight text-neutral-900 mb-6 text-center">
                  Sign In to Rexez
                </h2>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-700 block mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={loginForm.email}
                      onChange={e => setLoginForm({ ...loginForm, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 rounded focus:border-black outline-none bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-700 block mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      value={loginForm.password}
                      onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 rounded focus:border-black outline-none bg-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-black hover:bg-neutral-800 text-white py-3.5 rounded text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
                  >
                    Sign In
                  </button>
                  <p className="text-center text-xs text-neutral-500 pt-2">
                    Don't have an account?{' '}
                    <button
                      type="button"
                      onClick={() => setActiveTab('register')}
                      className="font-bold text-black hover:underline"
                    >
                      Create one
                    </button>
                  </p>
                </form>
              </div>
            )}

            {/* REGISTER TAB */}
            {activeTab === 'register' && !user && (
              <div className="max-w-md mx-auto">
                <h2 className="text-lg font-bold uppercase tracking-tight text-neutral-900 mb-6 text-center">
                  Create an Account
                </h2>
                <form onSubmit={handleRegister} className="space-y-4">
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-700 block mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={registerForm.name}
                      onChange={e => setRegisterForm({ ...registerForm, name: e.target.value })}
                      placeholder="e.g. Daniyal Khan"
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 rounded focus:border-black outline-none bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-700 block mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={registerForm.email}
                      onChange={e => setRegisterForm({ ...registerForm, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 rounded focus:border-black outline-none bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-700 block mb-1">
                      Phone Number (WhatsApp)
                    </label>
                    <input
                      type="tel"
                      value={registerForm.phone}
                      onChange={e => setRegisterForm({ ...registerForm, phone: e.target.value })}
                      placeholder="03XX XXXXXXX"
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 rounded focus:border-black outline-none bg-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-700 block mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      value={registerForm.password}
                      onChange={e => setRegisterForm({ ...registerForm, password: e.target.value })}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-300 rounded focus:border-black outline-none bg-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-black hover:bg-neutral-800 text-white py-3.5 rounded text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
                  >
                    Create Account
                  </button>
                  <p className="text-center text-xs text-neutral-500 pt-2">
                    Already registered?{' '}
                    <button
                      type="button"
                      onClick={() => setActiveTab('login')}
                      className="font-bold text-black hover:underline"
                    >
                      Sign In
                    </button>
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
