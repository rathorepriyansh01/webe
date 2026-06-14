import React, { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { AlertTriangle, ChevronRight, Check, X, ShieldAlert } from "lucide-react";
import { useShop } from "../context/ShopContext";

export const OrderCancel = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { orders, cancelOrder } = useShop();

  const orderId = searchParams.get("orderId");
  const order = orders.find(o => o.id === orderId);

  // Cancellation sub-states
  const [reason, setReason] = useState("fit-issue");
  const [comments, setComments] = useState("");
  const [isCancelled, setIsCancelled] = useState(false);

  const handleCancelSubmit = (e) => {
    e.preventDefault();
    if (!order) return;
    
    // Call cancel order in state provider
    cancelOrder(order.id, reason);
    setIsCancelled(true);
  };

  if (!order) {
    return (
      <div className="pt-32 pb-24 px-6 text-center max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[70vh]">
        <h2 className="text-2xl font-display uppercase tracking-widest text-white">Order Details Not Found</h2>
        <p className="text-xs text-white/50 mt-2 font-sans mb-6">We could not retrieve an order matching this identifier for cancellation.</p>
        <Link to="/profile" className="px-6 py-2.5 bg-white text-black text-xs font-sans tracking-widest uppercase hover:bg-luxury-gold">
          Return To Dashboard
        </Link>
      </div>
    );
  }

  // Pre-configured cancellation reasons
  const reasonsList = [
    { value: "fit-issue", label: "Sizing or Fit issues" },
    { value: "change-mind", label: "Changed my mind / Purchased another item" },
    { value: "delivery-time", label: "Delivery timeline too long" },
    { value: "pricing", label: "Price dropped / Applied wrong discount code" },
    { value: "incorrect-item", label: "Ordered incorrect size or color by mistake" }
  ];

  return (
    <div className="pt-28 pb-24 px-6 md:px-12 max-w-3xl mx-auto flex flex-col min-h-screen">
      
      {/* Page header */}
      <div className="border-b border-white/10 pb-6 mb-10 text-center md:text-left">
        <span className="text-xs text-red-400 uppercase tracking-[0.25em] font-semibold flex items-center justify-center md:justify-start gap-1.5">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          Cancellation Request
        </span>
        <h1 className="text-3xl font-display uppercase tracking-widest mt-1 text-white">Cancel Order</h1>
      </div>

      {!isCancelled ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Side Form */}
          <form onSubmit={handleCancelSubmit} className="md:col-span-7 glass-card border border-white/10 p-6 rounded-sm space-y-6">
            <h3 className="text-xs uppercase tracking-widest font-semibold text-white font-sans">Submit Request</h3>
            
            <div className="flex flex-col font-sans">
              <label className="text-[10px] uppercase text-white/50 tracking-wider mb-2">Select Primary Reason</label>
              <select
                value={reason}
                onChange={e => setReason(e.target.value)}
                className="bg-black border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold font-sans"
              >
                {reasonsList.map(r => (
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </select>
            </div>

            <div className="flex flex-col font-sans">
              <label className="text-[10px] uppercase text-white/50 tracking-wider mb-2">Additional Comments</label>
              <textarea
                rows="4"
                required
                placeholder="Explain the cancellation details so our styling and fit team can optimize future capsules..."
                value={comments}
                onChange={e => setComments(e.target.value)}
                className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white text-xs font-sans tracking-widest uppercase font-semibold transition-colors duration-200 rounded-sm flex items-center justify-center gap-1.5"
            >
              <X className="w-4 h-4" />
              Confirm Cancellation
            </button>
          </form>

          {/* Right Side Order Summary */}
          <div className="md:col-span-5 glass-card border border-white/10 p-5 rounded-sm space-y-4">
            <h4 className="text-[10px] text-luxury-gold uppercase tracking-widest font-semibold font-sans">Order Summary</h4>
            <div className="text-xs font-sans space-y-1">
              <div className="flex justify-between">
                <span className="text-white/50">Order ID:</span>
                <span className="text-white uppercase font-medium">{order.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Placed:</span>
                <span className="text-white">{order.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Total Value:</span>
                <span className="text-luxury-gold font-semibold">${order.total}</span>
              </div>
            </div>
            
            <hr className="border-white/5" />

            <div className="space-y-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex gap-2.5 text-xs items-center">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-8 h-10 object-cover border border-white/10 rounded-sm shrink-0"
                  />
                  <div className="truncate">
                    <span className="text-white font-medium block truncate">{item.product.name}</span>
                    <span className="text-[9px] text-white/40 uppercase font-sans">
                      {item.size} | {item.color}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Cancellation Success with Refund Stepper Timeline */
        <div className="glass-card border border-white/10 p-6 md:p-8 rounded-sm space-y-8 shadow-2xl">
          <div className="flex items-center gap-4 text-green-500 bg-green-500/10 border border-green-500/20 p-4 rounded-sm">
            <Check className="w-6 h-6 shrink-0" />
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider">Cancellation Logged</h3>
              <p className="text-xs text-green-400/80 font-sans mt-0.5">Order {order.id} has been voided. Refund has been initiated.</p>
            </div>
          </div>

          {/* Refund Stepper */}
          <div className="space-y-6 pt-4 font-sans">
            <h4 className="text-xs text-luxury-gold uppercase tracking-widest font-semibold">Simulated Refund Progress</h4>
            
            <div className="relative border-l-2 border-luxury-gold pl-6 ml-2.5 space-y-8">
              
              {/* Step 1 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-luxury-gold border-2 border-black flex items-center justify-center shadow-md">
                  <Check className="w-2.5 h-2.5 text-black" />
                </div>
                <div className="text-xs">
                  <h5 className="text-white font-semibold uppercase">Cancellation Verified</h5>
                  <p className="text-white/40 text-[10px] mt-0.5">Logged on {new Date().toLocaleDateString("en-US")}</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-luxury-gold border-2 border-black flex items-center justify-center shadow-md">
                  <Check className="w-2.5 h-2.5 text-black" />
                </div>
                <div className="text-xs">
                  <h5 className="text-white font-semibold uppercase">Refund Transferred from Vault</h5>
                  <p className="text-white/40 text-[10px] mt-0.5">Atelier merchant processed transfer details.</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative">
                <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-luxury-gold border-2 border-black flex items-center justify-center shadow-md">
                  <Check className="w-2.5 h-2.5 text-black" />
                </div>
                <div className="text-xs">
                  <h5 className="text-white font-semibold uppercase">Funds Transferring (In Progress)</h5>
                  <p className="text-white/40 text-[10px] mt-0.5">Communicating with your card institution or UPI provider (estimated 2-5 hours).</p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="relative opacity-40">
                <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-white/20 border-2 border-black"></div>
                <div className="text-xs">
                  <h5 className="text-white font-semibold uppercase">Refund Settled</h5>
                  <p className="text-white/40 text-[10px] mt-0.5">Completed credit appearing on your statement.</p>
                </div>
              </div>

            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
            <Link
              to="/shop"
              className="px-8 py-3.5 bg-white text-black text-xs font-sans font-bold tracking-widest uppercase hover:bg-luxury-gold rounded-sm transition-colors text-center"
            >
              Continue Shopping
            </Link>
            <Link
              to="/profile"
              className="px-8 py-3.5 border border-white/20 text-white text-xs font-sans font-bold tracking-widest uppercase hover:border-white rounded-sm transition-colors text-center"
            >
              Return to Profile
            </Link>
          </div>

        </div>
      )}
    </div>
  );
};
