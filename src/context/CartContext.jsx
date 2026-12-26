import React, { createContext, useContext, useState, useEffect } from 'react';
import { storeInfo } from '../data/storeData';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('rexez_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [discountCode, setDiscountCode] = useState(() => {
    return localStorage.getItem('rexez_discount_code') || '';
  });
  const [appliedDiscount, setAppliedDiscount] = useState(() => {
    return localStorage.getItem('rexez_discount_code') === 'REX10' ? 0.10 : 0;
  });
  const [toastMessage, setToastMessage] = useState(null);

  // Orders history
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('rexez_orders');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Save cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('rexez_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Error saving cart:', e);
    }
  }, [cart]);

  // Save orders to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('rexez_orders', JSON.stringify(orders));
    } catch (e) {
      console.error('Error saving orders:', e);
    }
  }, [orders]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const addToCart = (product, selectedSize = 'M', selectedColor = null, quantity = 1, openDrawer = true) => {
    const size = selectedSize || 'M';
    const color = selectedColor || (product.options?.find(o => o.name.toLowerCase() === 'color')?.values[0] || 'Default');
    const cartItemId = `${product.id}-${size}-${color}`;

    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.id === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        const newItem = {
          id: cartItemId,
          productId: product.id,
          title: product.title,
          handle: product.handle,
          price: product.price,
          compareAtPrice: product.compareAtPrice,
          image: product.images?.[0] || 'https://rexez.co/cdn/shop/files/rexez_logo_transparent_320px.png',
          size,
          color,
          quantity
        };
        return [...prev, newItem];
      }
    });

    showToast(`Added "${product.title}" (${size}) to cart`);
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const removeFromCart = (cartItemId) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
    showToast('Item removed from cart');
  };

  const updateQuantity = (cartItemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prev => prev.map(item => item.id === cartItemId ? { ...item, quantity } : item));
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyDiscount = (code) => {
    const trimmed = (code || '').trim().toUpperCase();
    if (trimmed === 'REX10') {
      setDiscountCode('REX10');
      setAppliedDiscount(0.10);
      localStorage.setItem('rexez_discount_code', 'REX10');
      showToast('Promo code REX10 applied! 10% discount added.');
      return { success: true, message: '10% discount applied!' };
    } else if (trimmed === 'WELCOME5') {
      setDiscountCode('WELCOME5');
      setAppliedDiscount(0.05);
      localStorage.setItem('rexez_discount_code', 'WELCOME5');
      showToast('Promo code WELCOME5 applied! 5% discount added.');
      return { success: true, message: '5% discount applied!' };
    } else {
      showToast('Invalid discount code. Try REX10 for 10% off.');
      return { success: false, message: 'Invalid coupon code' };
    }
  };

  const removeDiscount = () => {
    setDiscountCode('');
    setAppliedDiscount(0);
    localStorage.removeItem('rexez_discount_code');
    showToast('Discount code removed');
  };

  const placeOrder = (orderData) => {
    const orderId = `RX-${Date.now().toString().slice(-6)}`;
    const newOrder = {
      orderId,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      customer: orderData.customer,
      shippingAddress: orderData.shippingAddress,
      paymentMethod: orderData.paymentMethod || 'Cash on Delivery (COD)',
      items: [...cart],
      subtotal,
      discountAmount,
      shipping,
      total,
      status: 'Confirmed - Preparing for Dispatch from Sialkot'
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  // Calculations
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = Math.round(subtotal * appliedDiscount);
  const freeShippingThreshold = storeInfo.freeShippingThreshold || 5000;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const shipping = cart.length === 0 ? 0 : (isFreeShipping ? 0 : (storeInfo.shippingRate || 250));
  const total = Math.max(0, subtotal - discountAmount + shipping);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <CartContext.Provider
      value={{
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
        setIsCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyDiscount,
        removeDiscount,
        placeOrder,
        orders,
        toastMessage,
        showToast
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
