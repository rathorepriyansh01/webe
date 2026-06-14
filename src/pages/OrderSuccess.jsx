import React, { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check, Calendar, CreditCard, ShoppingBag, ArrowRight } from "lucide-react";
import confetti from "canvas-confetti";
import { useShop } from "../context/ShopContext";

export const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const { orders } = useShop();

  const orderId = searchParams.get("orderId");
  const currentOrder = orders.find(o => o.id === orderId) || orders[0];

  // Fire premium gold confetti on mount
  useEffect(() => {
    // Standard burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#D4AF37", "#FFFFFF", "#1A1A1A"]
    });

    // Delayed burst from sides
    const end = Date.now() + (2 * 1000);
    const interval = setInterval(() => {
      if (Date.now() > end) {
        return clearInterval(interval);
      }
      confetti({
        startVelocity: 30,
        spread: 360,
        ticks: 60,
        origin: { x: Math.random(), y: Math.random() - 0.2 },
        colors: ["#D4AF37", "#E5E5E5"]
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  if (!currentOrder) {
    return (
      <div className="pt-32 pb-24 px-6 text-center max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[70vh]">
        <h2 className="text-2xl font-display uppercase tracking-widest text-white">Order Details Not Found</h2>
        <Link to="/shop" className="mt-6 px-6 py-2.5 bg-white text-black text-xs uppercase tracking-widest font-sans font-semibold hover:bg-luxury-gold">
          Return To Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 px-6 md:px-12 max-w-3xl mx-auto flex flex-col items-center justify-center min-h-screen">
      
      {/* Animated Success Checkmark Ring */}
      <div className="relative w-20 h-20 bg-luxury-gold/10 border border-luxury-gold/30 rounded-full flex items-center justify-center mb-8 shadow-xl animate-pulse">
        <Check className="w-10 h-10 text-luxury-gold" />
        <span className="absolute inset-0 rounded-full border border-luxury-gold/50 scale-110 opacity-30 animate-ping"></span>
      </div>

      <span className="text-[10px] text-luxury-gold uppercase tracking-[0.25em] font-sans font-bold">Transaction Complete</span>
      <h1 className="text-3xl md:text-4xl font-display uppercase tracking-widest text-white mt-2 mb-2 text-center">
        Thank You For Your Order
      </h1>
      <p className="text-xs text-white/50 font-sans text-center mb-10 max-w-md">
        Your order has been logged into the secure ledger. A confirmation email and cryptographic receipt have been dispatched.
      </p>

      {/* Order Summary Receipt Card */}
      <div className="w-full glass-card border border-white/10 p-6 md:p-8 rounded-sm space-y-6 mb-10 shadow-2xl">
        <div className="flex flex-col md:flex-row md:justify-between border-b border-white/5 pb-4 gap-4 text-xs font-sans">
          <div>
            <span className="text-white/40 block">Order Identifier</span>
            <span className="text-white font-semibold text-sm uppercase">{currentOrder.id}</span>
          </div>
          <div>
            <span className="text-white/40 block">Order Date</span>
            <span className="text-white font-semibold flex items-center gap-1.5 mt-0.5">
              <Calendar className="w-3.5 h-3.5" />
              {currentOrder.date}
            </span>
          </div>
          <div>
            <span className="text-white/40 block">Payment Method</span>
            <span className="text-white font-semibold flex items-center gap-1.5 mt-0.5">
              <CreditCard className="w-3.5 h-3.5" />
              {currentOrder.paymentMethod}
            </span>
          </div>
        </div>

        {/* List of items */}
        <div className="space-y-4">
          <h3 className="text-[10px] text-luxury-gold uppercase tracking-widest font-semibold font-sans">Creations Ordered</h3>
          <div className="space-y-3 max-h-48 overflow-y-auto no-scrollbar">
            {currentOrder.items.map((item, index) => (
              <div key={index} className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-10 h-13 object-cover border border-white/10 rounded-sm shrink-0"
                  />
                  <div>
                    <span className="text-white font-semibold block">{item.product.name}</span>
                    <span className="text-[10px] text-white/40 font-sans uppercase block mt-0.5">
                      {item.size} | {item.color} | Qty: {item.quantity}
                    </span>
                  </div>
                </div>
                <span className="text-white font-semibold font-sans">
                  ${Math.round(
                    (item.product.discount
                      ? item.product.price - (item.product.price * item.product.discount) / 100
                      : item.product.price) * item.quantity
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>

        <hr className="border-white/5" />

        {/* Pricing calculations */}
        <div className="space-y-2.5 text-xs font-sans text-white/70">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="text-white">${currentOrder.subtotal}</span>
          </div>
          {currentOrder.discount > 0 && (
            <div className="flex justify-between text-green-500">
              <span>Applied Discount</span>
              <span>-${currentOrder.discount}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span>Shipping</span>
            <span className="text-white">
              {currentOrder.shipping === 0 ? "Complimentary" : `$${currentOrder.shipping}`}
            </span>
          </div>
          <div className="flex justify-between items-baseline pt-2 border-t border-white/5">
            <span className="text-white font-semibold">Total Paid</span>
            <span className="text-lg font-bold text-luxury-gold font-sans">${currentOrder.total}</span>
          </div>
        </div>

        {/* Delivery Details */}
        <div className="border-t border-white/5 pt-4 text-xs font-sans">
          <span className="text-white/40 block mb-1">Delivering To</span>
          <p className="text-white leading-relaxed font-light">{currentOrder.address}</p>
        </div>
      </div>

      {/* Action Navigation Controls */}
      <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
        <Link
          to="/shop"
          className="px-8 py-4 bg-white text-black text-xs font-sans font-bold tracking-widest uppercase hover:bg-luxury-gold hover:text-black rounded-sm transition-all duration-300 text-center flex items-center justify-center gap-2"
        >
          Continue Shopping
          <ShoppingBag className="w-4 h-4" />
        </Link>
        <Link
          to="/profile"
          className="px-8 py-4 border border-white/20 text-white text-xs font-sans font-bold tracking-widest uppercase hover:border-white rounded-sm transition-all duration-300 text-center flex items-center justify-center gap-2"
        >
          Track in Dashboard
          <ArrowRight className="w-4.5 h-4.5" />
        </Link>
      </div>

    </div>
  );
};
