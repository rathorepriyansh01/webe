import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Plus, Minus, ArrowRight, Ticket, ShoppingBag } from "lucide-react";
import { useShop } from "../context/ShopContext";

export const Cart = () => {
  const { cart, updateQuantity, removeFromCart, activeCoupon, couponError, applyCoupon, removeCoupon } = useShop();
  const [couponInput, setCouponInput] = useState("");
  const navigate = useNavigate();

  // Subtotal Calculation
  const subtotal = cart.reduce((total, item) => {
    const itemPrice = item.product.discount
      ? item.product.price - (item.product.price * item.product.discount) / 100
      : item.product.price;
    return total + itemPrice * item.quantity;
  }, 0);

  // Discount Calculation based on applied coupon
  const discountVal = activeCoupon
    ? Math.round((subtotal * activeCoupon.discountPercent) / 100)
    : 0;

  // Shipping (Free for orders over $500, else $25)
  const shipping = subtotal === 0 ? 0 : subtotal >= 500 ? 0 : 25;

  const total = subtotal - discountVal + shipping;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput);
    }
  };

  const handleCheckoutNavigation = () => {
    if (cart.length === 0) return;
    navigate("/checkout");
  };

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-24 px-6 text-center max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[70vh]">
        <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white/40">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-display uppercase tracking-widest text-white">Your Bag is Empty</h2>
        <p className="text-xs text-white/50 mt-2 font-sans mb-8 max-w-xs leading-relaxed">
          You have not added any creations to your shopping bag yet. Explore our luxury collection to begin.
        </p>
        <Link
          to="/shop"
          className="px-8 py-4 bg-white text-black text-xs font-sans tracking-widest uppercase hover:bg-luxury-gold hover:text-black font-semibold rounded-sm transition-colors duration-300"
        >
          Explore Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col min-h-screen">
      {/* Title */}
      <div className="border-b border-white/10 pb-6 mb-10">
        <span className="text-xs text-luxury-gold uppercase tracking-[0.25em] font-semibold">Your Selection</span>
        <h1 className="text-3xl font-display uppercase tracking-widest mt-1 text-white">Shopping Bag</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Items list */}
        <div className="lg:col-span-8 space-y-6">
          <div className="hidden md:grid grid-cols-12 text-[10px] uppercase tracking-wider text-white/40 font-semibold border-b border-white/5 pb-3 font-sans">
            <span className="col-span-6">Creation</span>
            <span className="col-span-2 text-center">Quantity</span>
            <span className="col-span-2 text-right">Price</span>
            <span className="col-span-2 text-right">Subtotal</span>
          </div>

          <div className="space-y-6">
            <AnimatePresence>
              {cart.map((item, index) => {
                const itemPrice = item.product.discount
                  ? Math.round(item.product.price - (item.product.price * item.product.discount) / 100)
                  : item.product.price;

                const itemSubtotal = itemPrice * item.quantity;

                return (
                  <motion.div
                    key={`${item.product.id}-${item.size}-${item.color}`}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0, paddingBottom: 0, overflow: "hidden", transition: { duration: 0.3 } }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-0 items-center border-b border-white/5 pb-6"
                  >
                    {/* Item Column */}
                    <div className="col-span-6 flex gap-4">
                      <Link to={`/product/${item.product.id}`}>
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-18 h-22 object-cover border border-white/10 rounded-sm"
                        />
                      </Link>
                      <div className="flex flex-col justify-center">
                        <span className="text-[9px] uppercase tracking-wider text-luxury-gold font-sans">{item.product.category}</span>
                        <Link to={`/product/${item.product.id}`} className="hover:text-luxury-gold">
                          <h4 className="text-xs md:text-sm font-semibold text-white tracking-wide">{item.product.name}</h4>
                        </Link>
                        {/* Options selected */}
                        <div className="flex gap-3 text-[10px] text-white/40 mt-1.5 font-sans">
                          <span>Size: <strong className="text-white/70">{item.size}</strong></span>
                          <span>Color: <strong className="text-white/70">{item.color}</strong></span>
                        </div>
                      </div>
                    </div>

                    {/* Quantity controls */}
                    <div className="col-span-2 flex justify-start md:justify-center">
                      <div className="flex items-center border border-white/10 bg-white/[0.02]">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                          className="px-2 py-1 text-white/60 hover:text-white"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3.5 py-1 text-xs text-white font-sans">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                          className="px-2 py-1 text-white/60 hover:text-white"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Single Unit Price */}
                    <div className="col-span-2 text-left md:text-right text-xs text-white/60 font-sans font-light">
                      <span className="md:hidden text-white/30 uppercase tracking-widest text-[9px] mr-2">Price:</span>
                      ${itemPrice}
                    </div>

                    {/* Total Item Price */}
                    <div className="col-span-2 text-left md:text-right flex items-center justify-between md:justify-end gap-4">
                      <div>
                        <span className="md:hidden text-white/30 uppercase tracking-widest text-[9px] mr-2">Subtotal:</span>
                        <span className="text-xs font-semibold text-white font-sans">${itemSubtotal}</span>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                        className="text-white/30 hover:text-red-400 p-1 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Order Summary & Coupon */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card border border-white/10 p-6 rounded-sm space-y-6">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-luxury-gold border-b border-white/5 pb-3 font-sans">
              Order Summary
            </h3>

            {/* Price Calculations */}
            <div className="space-y-3 font-sans text-xs text-white/70">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white">${subtotal}</span>
              </div>
              
              {activeCoupon && (
                <div className="flex justify-between text-green-500">
                  <span className="flex items-center gap-1.5">
                    Discount ({activeCoupon.code})
                  </span>
                  <span>-${discountVal}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Shipping Estimate</span>
                <span className="text-white">
                  {shipping === 0 ? "Complimentary" : `$${shipping}`}
                </span>
              </div>

              {shipping > 0 && (
                <p className="text-[10px] text-white/40 italic">Add ${(500 - subtotal)} more for free express shipping.</p>
              )}
            </div>

            <hr className="border-white/5" />

            {/* Order Total */}
            <div className="flex justify-between items-baseline font-sans">
              <span className="text-xs uppercase tracking-wider font-semibold text-white">Estimated Total</span>
              <span className="text-lg font-bold text-luxury-gold font-sans">${total}</span>
            </div>

            {/* Coupon Application Form */}
            <div className="pt-2">
              {activeCoupon ? (
                <div className="flex justify-between items-center bg-green-500/10 border border-green-500/20 p-3 rounded-sm">
                  <div className="flex items-center gap-2 text-xs text-green-400">
                    <Ticket className="w-4 h-4 shrink-0" />
                    <span>Coupon Applied: <strong>{activeCoupon.code}</strong> (-{activeCoupon.discountPercent}%)</span>
                  </div>
                  <button onClick={removeCoupon} className="text-xs text-white/40 hover:text-white uppercase font-sans hover:underline pl-2">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="space-y-2.5">
                  <label className="text-[10px] uppercase text-white/50 tracking-wider font-semibold block font-sans">Promo Code</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. AURUM10"
                      value={couponInput}
                      onChange={e => setCouponInput(e.target.value)}
                      className="bg-white/5 border border-white/10 flex-grow p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold uppercase tracking-wider font-sans rounded-sm"
                    />
                    <button
                      type="submit"
                      className="px-4 border border-white/20 text-white text-xs font-semibold uppercase tracking-wider hover:border-luxury-gold hover:text-luxury-gold font-sans rounded-sm transition-colors"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && (
                    <p className="text-[10px] text-red-400 font-sans">{couponError}</p>
                  )}
                  <p className="text-[10px] text-white/40 font-sans italic">Use 'AURUM10' (10% off) or 'GOLDEN20' (20% off).</p>
                </form>
              )}
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleCheckoutNavigation}
              className="w-full py-4 bg-white text-black text-xs font-sans font-bold tracking-widest uppercase hover:bg-luxury-gold transition-colors duration-300 flex items-center justify-center gap-2 rounded-sm shadow-xl"
            >
              Proceed to Secure Checkout
              <ArrowRight className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
