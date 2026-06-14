import React, { createContext, useContext, useState, useEffect } from "react";
import { products } from "../data/products";

const ShopContext = createContext();

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used within a ShopProvider");
  }
  return context;
};

export const ShopProvider = ({ children }) => {
  // Products list
  const [allProducts] = useState(products);

  // Cart: [{ product, quantity, size, color }]
  const [cart, setCart] = useState(() => {
    const local = localStorage.getItem("aurum_cart");
    return local ? JSON.parse(local) : [];
  });

  // Wishlist: [productId]
  const [wishlist, setWishlist] = useState(() => {
    const local = localStorage.getItem("aurum_wishlist");
    return local ? JSON.parse(local) : [];
  });

  // Orders history
  const [orders, setOrders] = useState(() => {
    const local = localStorage.getItem("aurum_orders");
    return local ? JSON.parse(local) : [
      {
        id: "AUR-ORD-9028",
        date: "May 24, 2026",
        items: [
          {
            product: products[0],
            quantity: 1,
            size: "One Size",
            color: "Luxury Gold"
          },
          {
            product: products[9],
            quantity: 1,
            size: "M",
            color: "Cream Oatmeal"
          }
        ],
        subtotal: 2070,
        discount: 185, // 10% off watch
        shipping: 0,
        total: 1885,
        status: "Delivered",
        paymentMethod: "Visa ending in 8829",
        address: "142 Bond St, London, UK",
        refundStatus: null
      }
    ];
  });

  // User Profile details
  const [user, setUser] = useState(() => {
    const local = localStorage.getItem("aurum_user");
    return local ? JSON.parse(local) : {
      name: "Julian Vance",
      email: "julian.vance@aurum-luxury.com",
      phone: "+44 20 7946 0912",
      address: {
        street: "142 Bond St",
        city: "London",
        postalCode: "W1S 2TR",
        country: "United Kingdom"
      },
      savedAddresses: [
        {
          id: "addr-1",
          tag: "Home (Default)",
          street: "142 Bond St",
          city: "London",
          postalCode: "W1S 2TR",
          country: "United Kingdom"
        },
        {
          id: "addr-2",
          tag: "Office",
          street: "Savile Row, Suite 4B",
          city: "London",
          postalCode: "W1S 3PF",
          country: "United Kingdom"
        }
      ],
      paymentMethods: [
        { id: "pay-1", type: "Card", provider: "Visa", last4: "8829", expiry: "12/28" },
        { id: "pay-2", type: "UPI", provider: "GPay", identifier: "vance.julian@okaxis" }
      ]
    };
  });

  // Coupons
  const [activeCoupon, setActiveCoupon] = useState(null); // { code: "GOLDEN15", discountPercent: 15 }
  const [couponError, setCouponError] = useState("");

  // Search
  const [searchQuery, setSearchQuery] = useState("");
  const [searchSuggestions] = useState([
    "Chrono", "Trench", "Oud Perfume", "Chelsea", "Signet Ring", "Hoodie"
  ]);
  const [trendingSearches] = useState([
    "Cashmere Trench", "Gold Watches", "Chelsea Boots", "Saffiano Tote"
  ]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("aurum_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("aurum_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("aurum_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("aurum_user", JSON.stringify(user));
  }, [user]);

  // Add to cart
  const addToCart = (product, quantity, size, color) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.size === size &&
          item.color === color
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { product, quantity, size, color }];
      }
    });
  };

  // Remove from cart
  const removeFromCart = (productId, size, color) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(item.product.id === productId && item.size === size && item.color === color)
      )
    );
  };

  // Update cart item quantity
  const updateQuantity = (productId, size, color, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId && item.size === size && item.color === color
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
    setActiveCoupon(null);
  };

  // Wishlist actions
  const toggleWishlist = (productId) => {
    setWishlist((prevWishlist) => {
      if (prevWishlist.includes(productId)) {
        return prevWishlist.filter((id) => id !== productId);
      } else {
        return [...prevWishlist, productId];
      }
    });
  };

  const isInWishlist = (productId) => wishlist.includes(productId);

  // Apply Coupon Code
  const applyCoupon = (code) => {
    const cleanedCode = code.trim().toUpperCase();
    if (cleanedCode === "AURUM10") {
      setActiveCoupon({ code: "AURUM10", discountPercent: 10 });
      setCouponError("");
      return true;
    } else if (cleanedCode === "GOLDEN20") {
      setActiveCoupon({ code: "GOLDEN20", discountPercent: 20 });
      setCouponError("");
      return true;
    } else {
      setCouponError("Invalid coupon code. Try 'AURUM10' or 'GOLDEN20'.");
      return false;
    }
  };

  const removeCoupon = () => {
    setActiveCoupon(null);
    setCouponError("");
  };

  // Place Order Simulation
  const placeOrder = (shippingAddress, paymentMethod, totals) => {
    const orderId = `AUR-ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderId,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
      }),
      items: [...cart],
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      total: totals.total,
      status: "Processing",
      paymentMethod,
      address: `${shippingAddress.street}, ${shippingAddress.city}, ${shippingAddress.postalCode}, ${shippingAddress.country}`,
      refundStatus: null
    };

    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    clearCart();
    return newOrder;
  };

  // Cancel Order Simulation
  const cancelOrder = (orderId, reason) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status: "Cancelled",
              refundStatus: "Refund Initiated",
              cancelReason: reason,
              cancelDate: new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric"
              })
            }
          : order
      )
    );
  };

  // Update profile info
  const updateProfile = (updatedUser) => {
    setUser((prevUser) => ({
      ...prevUser,
      ...updatedUser
    }));
  };

  return (
    <ShopContext.Provider
      value={{
        products: allProducts,
        cart,
        wishlist,
        orders,
        user,
        activeCoupon,
        couponError,
        searchQuery,
        searchSuggestions,
        trendingSearches,
        setSearchQuery,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        applyCoupon,
        removeCoupon,
        placeOrder,
        cancelOrder,
        updateProfile
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
