import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, User, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

const OrderSuccess = () => {
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    // Load last order details
    const lastOrder = localStorage.getItem('aura_last_order');
    if (lastOrder) {
      const parsedOrder = JSON.parse(lastOrder);
      setOrder(parsedOrder);

      // Add to Order History in Profile
      const existingHistory = localStorage.getItem('aura_order_history');
      let history = existingHistory ? JSON.parse(existingHistory) : [];
      
      // Prevent duplicates on reload
      if (!history.some(h => h.orderId === parsedOrder.orderId)) {
        history = [parsedOrder, ...history];
        localStorage.setItem('aura_order_history', JSON.stringify(history));
      }
    }

    // Trigger Awwwards Confetti Burst
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // Confetti burst from left and right sides
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  if (!order) {
    return (
      <div className="bg-black text-white min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-serif text-3xl mb-4">Access Denied</h1>
        <p className="text-white/50 mb-8">No transaction has been completed in this session.</p>
        <Link to="/shop" className="bg-white text-black font-semibold text-xs tracking-wider uppercase py-3 px-8 rounded-sm hover:bg-gold transition-colors">
          Browse Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen pt-28 pb-20 px-6">
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
        
        {/* Animated Checkmark */}
        <div className="w-20 h-20 bg-gold/10 border border-gold/30 rounded-full flex items-center justify-center text-gold mb-8 animate-pulse">
          <CheckCircle2 size={48} className="stroke-[1.5]" />
        </div>

        {/* Success Header */}
        <span className="text-gold tracking-[0.4em] text-[10px] uppercase font-bold mb-3">Transaction Authorized</span>
        <h1 className="font-serif text-4xl md:text-5xl mb-4">Order Placed Successfully</h1>
        <p className="text-xs text-white/50 max-w-md mb-12">
          Your order has been recorded in the Atelier system. A confirmation email with invoice details has been sent to <strong className="text-white">{order.shipping.email}</strong>.
        </p>

        {/* Order Details Panel */}
        <div className="w-full glass-panel p-6 rounded-md text-left mb-10">
          <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-4">
            <div>
              <span className="text-[10px] tracking-wider text-white/40 uppercase block">Order Code</span>
              <strong className="text-sm font-mono text-gold">{order.orderId}</strong>
            </div>
            <div className="text-right">
              <span className="text-[10px] tracking-wider text-white/40 uppercase block">Transaction Date</span>
              <strong className="text-sm text-white font-mono">{order.date}</strong>
            </div>
          </div>

          {/* Purchased Items List */}
          <div className="flex flex-col gap-4 border-b border-white/5 pb-4 mb-4">
            <span className="text-[10px] tracking-[0.2em] text-white/40 uppercase font-bold block mb-1">Purchased Products</span>
            {order.items.map((item, idx) => (
              <div key={idx} className="flex gap-4 items-center">
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-10 h-12 object-cover object-center rounded bg-charcoal/30 border border-white/5"
                />
                <div className="flex-grow text-xs">
                  <span className="text-white font-medium block">{item.name}</span>
                  <span className="text-[10px] text-white/40 block mt-0.5">Size: {item.size} | Qty: {item.quantity}</span>
                </div>
                <span className="font-mono text-xs text-gold font-bold">
                  ${(item.price * (1 - (item.discount || 0) / 100) * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* Shipping Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-white/70">
            <div>
              <span className="text-[10px] tracking-wider text-white/40 uppercase font-bold block mb-2">Delivery Destination</span>
              <p className="font-semibold text-white">{order.shipping.firstName} {order.shipping.lastName}</p>
              <p className="mt-1">{order.shipping.address}, {order.shipping.city}</p>
              <p>{order.shipping.zip}, {order.shipping.country}</p>
            </div>
            <div className="sm:text-right flex flex-col justify-between sm:items-end">
              <div>
                <span className="text-[10px] tracking-wider text-white/40 uppercase font-bold block mb-2">Shipping Speed</span>
                <span className="capitalize text-white font-semibold">{order.method}</span>
              </div>
              <div className="mt-4 sm:mt-0 text-left sm:text-right">
                <span className="text-[10px] tracking-wider text-white/40 uppercase font-bold block mb-1">Grand Total</span>
                <span className="text-gold font-bold font-mono text-lg">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Actions */}
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md">
          <Link
            to="/shop"
            className="bg-white text-black hover:bg-gold hover:text-black font-semibold text-xs tracking-wider uppercase py-4 px-8 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2 flex-grow"
          >
            <ShoppingBag size={14} />
            Continue Shopping
          </Link>
          <Link
            to="/profile"
            className="bg-transparent border border-white/20 hover:border-gold hover:text-gold text-white font-semibold text-xs tracking-wider uppercase py-4 px-8 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2 flex-grow"
          >
            <User size={14} />
            View Dashboard
          </Link>
        </div>

      </div>
    </div>
  );
};

export default OrderSuccess;
