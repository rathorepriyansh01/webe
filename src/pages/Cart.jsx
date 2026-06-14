import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Ticket } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const {
    cart,
    couponCode,
    discountPercent,
    removeFromCart,
    updateQuantity,
    applyCoupon,
    removeCoupon,
    getSubtotal,
    getDiscountAmount,
    getShippingFee,
    getCartTotal
  } = useCart();

  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState({ type: '', text: '' });

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;

    const result = applyCoupon(couponInput);
    if (result.success) {
      setCouponMsg({ type: 'success', text: result.message });
      setCouponInput('');
    } else {
      setCouponMsg({ type: 'error', text: result.message });
    }
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className="bg-black text-white min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-6">
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 text-white/30 border border-white/5">
          <ShoppingBag size={24} />
        </div>
        <h1 className="font-serif text-3xl mb-4">Your Shopping Bag is Empty</h1>
        <p className="text-white/50 max-w-sm mb-8">Items you add to your bag will appear here. Begin your collection today.</p>
        <Link to="/shop" className="bg-white text-black font-semibold tracking-wider text-xs uppercase py-3.5 px-8 rounded-sm hover:bg-gold hover:text-black transition-all duration-300">
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen pt-28 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-left mb-10 border-b border-white/5 pb-6">
          <span className="text-gold tracking-[0.3em] text-[10px] uppercase font-bold">Shopping Bag</span>
          <h1 className="font-serif text-4xl md:text-5xl mt-1">Review Order</h1>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Column 1: Items List (2/3 width on desktop) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {cart.map((item, index) => {
              const itemPriceAfterDiscount = item.price * (1 - (item.discount || 0) / 100);
              return (
                <div
                  key={`${item.id}-${item.color}-${item.size}`}
                  className="flex flex-col sm:flex-row gap-6 p-5 bg-charcoal/20 border border-white/5 rounded-md text-left relative"
                >
                  {/* Remove Button (Top Right Mobile / Regular Position Desktop) */}
                  <button
                    onClick={() => removeFromCart(item.id, item.color, item.size)}
                    className="absolute top-4 right-4 text-white/40 hover:text-red-500 transition-colors"
                    aria-label="Remove item from shopping bag"
                  >
                    <Trash2 size={16} />
                  </button>

                  {/* Thumbnail Image */}
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-24 h-32 object-cover object-center rounded bg-black"
                  />

                  {/* Item Description */}
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] tracking-widest text-white/40 uppercase font-mono">{item.category}</span>
                      <h3 className="font-serif text-lg text-white font-medium mt-0.5 mb-2 hover:text-gold transition-colors">
                        <Link to={`/product/${item.id}`}>{item.name}</Link>
                      </h3>
                      
                      <div className="flex gap-4 text-xs text-white/50 mb-4">
                        <span className="flex items-center gap-1.5">
                          Color:
                          <span
                            className="w-3 h-3 rounded-full border border-white/20 inline-block"
                            style={{ backgroundColor: item.color }}
                          />
                        </span>
                        <span>Size: <strong>{item.size}</strong></span>
                      </div>
                    </div>

                    {/* Quantity controls & dynamic price */}
                    <div className="flex justify-between items-center mt-auto">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-white/10 rounded-sm">
                        <button
                          onClick={() => updateQuantity(item.id, item.color, item.size, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-8 text-center font-mono text-xs">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.color, item.size, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      {/* Display Pricing details */}
                      <div className="text-right">
                        <div className="font-mono text-sm font-bold text-gold">
                          ${(itemPriceAfterDiscount * item.quantity).toFixed(2)}
                        </div>
                        {item.quantity > 1 && (
                          <div className="text-[10px] text-white/40 font-mono mt-0.5">
                            (${itemPriceAfterDiscount.toFixed(2)} each)
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Column 2: Summary Panel (1/3 width on desktop) */}
          <div className="flex flex-col gap-6 text-left">
            <div className="glass-panel p-6 rounded-md flex flex-col gap-5">
              <h3 className="font-serif text-lg text-white border-b border-white/5 pb-3">Order Summary</h3>

              {/* Pricing Breakdowns */}
              <div className="flex flex-col gap-3 font-mono text-xs text-white/70">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${getSubtotal().toFixed(2)}</span>
                </div>

                {discountPercent > 0 && (
                  <div className="flex justify-between text-gold">
                    <span>Coupon ({couponCode} -{discountPercent}%)</span>
                    <span>-${getDiscountAmount().toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Shipping Estimate</span>
                  <span>{getShippingFee() === 0 ? 'Free' : `$${getShippingFee().toFixed(2)}`}</span>
                </div>
              </div>

              {/* Total Price */}
              <div className="flex justify-between items-baseline border-t border-white/5 pt-4">
                <span className="text-sm uppercase tracking-wider font-semibold">Total</span>
                <span className="text-gold font-bold font-mono text-xl">${getCartTotal().toFixed(2)}</span>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={handleCheckout}
                className="w-full bg-white text-black hover:bg-gold font-bold uppercase tracking-wider text-xs py-4 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2"
              >
                Proceed to Checkout
                <ArrowRight size={14} />
              </button>
            </div>

            {/* Promo Code section */}
            <div className="glass-panel p-6 rounded-md">
              <h4 className="text-[10px] tracking-[0.25em] text-white/40 uppercase font-bold mb-4">Promotional Code</h4>
              
              {couponCode ? (
                <div className="flex justify-between items-center bg-gold/10 border border-gold/20 p-3 rounded-md text-gold text-xs">
                  <span className="flex items-center gap-1.5">
                    <Ticket size={14} />
                    <strong>{couponCode}</strong> ({discountPercent}% Discount)
                  </span>
                  <button onClick={removeCoupon} className="text-[10px] uppercase font-bold tracking-wider hover:text-white transition-colors">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative border-b border-white/20 hover:border-white/50 transition-colors pb-1 flex items-center flex-grow">
                    <input
                      type="text"
                      placeholder="Enter code (e.g. AURA10)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="bg-transparent border-none text-xs text-white focus:outline-none focus:ring-0 placeholder-white/30 uppercase flex-grow"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-transparent border border-white/20 hover:border-gold hover:text-gold text-white text-[10px] tracking-wider uppercase font-bold py-2 px-4 rounded-sm transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}

              {couponMsg.text && !couponCode && (
                <span className={`text-[10px] block mt-2 ${couponMsg.type === 'error' ? 'text-red-500' : 'text-gold'}`}>
                  {couponMsg.text}
                </span>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Cart;
