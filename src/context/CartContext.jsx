import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const localData = localStorage.getItem('aura_cart');
    return localData ? JSON.parse(localData) : [];
  });

  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  useEffect(() => {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, color, size, quantity = 1) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.id === product.id && item.color === color && item.size === size
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      }

      return [...prevCart, { ...product, color, size, quantity }];
    });
  };

  const removeFromCart = (productId, color, size) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) => !(item.id === productId && item.color === color && item.size === size)
      )
    );
  };

  const updateQuantity = (productId, color, size, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, color, size);
      return;
    }
    setCart((prevCart) => {
      return prevCart.map((item) =>
        item.id === productId && item.color === color && item.size === size
          ? { ...item, quantity }
          : item
      );
    });
  };

  const clearCart = () => {
    setCart([]);
    setCouponCode('');
    setDiscountPercent(0);
  };

  const applyCoupon = (code) => {
    const formattedCode = code.toUpperCase().trim();
    if (formattedCode === 'AURA10') {
      setCouponCode('AURA10');
      setDiscountPercent(10);
      return { success: true, message: '10% discount applied successfully!' };
    } else if (formattedCode === 'LUXURY20') {
      setCouponCode('LUXURY20');
      setDiscountPercent(20);
      return { success: true, message: '20% luxury discount applied successfully!' };
    }
    return { success: false, message: 'Invalid coupon code.' };
  };

  const removeCoupon = () => {
    setCouponCode('');
    setDiscountPercent(0);
  };

  const getSubtotal = () => {
    return cart.reduce((acc, item) => {
      const priceAfterDiscount = item.price * (1 - (item.discount || 0) / 100);
      return acc + priceAfterDiscount * item.quantity;
    }, 0);
  };

  const getDiscountAmount = () => {
    return getSubtotal() * (discountPercent / 100);
  };

  const getShippingFee = () => {
    const subtotal = getSubtotal();
    if (subtotal === 0) return 0;
    return subtotal > 500 ? 0 : 50; // Free shipping over $500
  };

  const getCartTotal = () => {
    return getSubtotal() - getDiscountAmount() + getShippingFee();
  };

  const getCartItemsCount = () => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        couponCode,
        discountPercent,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        getSubtotal,
        getDiscountAmount,
        getShippingFee,
        getCartTotal,
        getCartItemsCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
