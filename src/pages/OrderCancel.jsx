import React, { useState, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { AlertTriangle, ShieldCheck, ArrowRight, ShoppingBag } from 'lucide-react';

const OrderCancel = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Parse Order ID from URL parameters
  const getOrderId = () => {
    const params = new URLSearchParams(location.search);
    return params.get('orderId') || '';
  };

  const orderId = getOrderId();
  const [order, setOrder] = useState(null);
  const [cancelReason, setCancelReason] = useState('mind');
  const [otherReasonText, setOtherReasonText] = useState('');
  const [isCancelled, setIsCancelled] = useState(false);
  const [refundStatus, setRefundStatus] = useState('processing'); // processing, completed

  useEffect(() => {
    if (!orderId) return;

    // Load order history to find order
    const existingHistory = localStorage.getItem('aura_order_history');
    if (existingHistory) {
      const history = JSON.parse(existingHistory);
      const matchedOrder = history.find(h => h.orderId === orderId);
      if (matchedOrder) {
        setOrder(matchedOrder);
        // Check if already cancelled
        if (matchedOrder.status === 'Cancelled') {
          setIsCancelled(true);
          setRefundStatus('completed');
        }
      }
    }
  }, [orderId]);

  if (!orderId || !order) {
    return (
      <div className="bg-black text-white min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-serif text-3xl mb-4">Invalid Access</h1>
        <p className="text-white/50 mb-8">Please initiate cancellation from your Profile Dashboard order list.</p>
        <Link to="/profile" className="bg-white text-black font-semibold text-xs tracking-wider uppercase py-3 px-8 rounded-sm hover:bg-gold transition-colors">
          Go to Dashboard
        </Link>
      </div>
    );
  }

  const handleCancelSubmit = (e) => {
    e.preventDefault();

    // Update state in localStorage order history
    const existingHistory = localStorage.getItem('aura_order_history');
    if (existingHistory) {
      const history = JSON.parse(existingHistory);
      const updatedHistory = history.map(h => {
        if (h.orderId === order.orderId) {
          return {
            ...h,
            status: 'Cancelled',
            cancellationReason: cancelReason === 'other' ? otherReasonText : cancelReason,
            refundStatus: 'Initiated'
          };
        }
        return h;
      });

      localStorage.setItem('aura_order_history', JSON.stringify(updatedHistory));
      setIsCancelled(true);

      // Simulate instant refund processing
      setTimeout(() => {
        setRefundStatus('completed');
        // Update refund state to completed
        const finalHistory = updatedHistory.map(h => {
          if (h.orderId === order.orderId) {
            return { ...h, refundStatus: 'Refunded' };
          }
          return h;
        });
        localStorage.setItem('aura_order_history', JSON.stringify(finalHistory));
      }, 3000);
    }
  };

  return (
    <div className="bg-black text-white min-h-screen pt-28 pb-20 px-6">
      <div className="max-w-xl mx-auto text-left">
        
        {/* Header */}
        <div className="mb-10 border-b border-white/5 pb-6">
          <span className="text-gold tracking-[0.3em] text-[10px] uppercase font-bold">Atelier cancelation</span>
          <h1 className="font-serif text-3xl mt-1">Cancel Luxury Order</h1>
        </div>

        {isCancelled ? (
          /* Canceled State UI */
          <div className="glass-panel p-6 rounded-md flex flex-col gap-6 text-center items-center">
            <div className="w-16 h-16 rounded-full bg-red-950/40 border border-red-900/30 flex items-center justify-center text-red-500 mb-2">
              <AlertTriangle size={32} />
            </div>

            <div>
              <span className="text-red-400 font-mono tracking-widest text-xs uppercase font-bold">Order Cancelled</span>
              <h2 className="font-serif text-2xl text-white mt-1 mb-2">Order {order.orderId} Voided</h2>
              <p className="text-xs text-white/50 max-w-sm">
                Your order cancel authorization has been processed. Funds will be returned to the original payment source.
              </p>
            </div>

            {/* Refund Status */}
            <div className="w-full border-t border-b border-white/5 py-4 my-2 text-xs flex justify-between items-center font-mono">
              <span className="text-white/40">REFUND STATUS</span>
              {refundStatus === 'processing' ? (
                <span className="text-gold animate-pulse flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-gold animate-ping" />
                  INITIATING TRANSFER (${order.total.toFixed(2)})
                </span>
              ) : (
                <span className="text-green-400 font-bold">
                  REFUNDED TO ACCOUNT (${order.total.toFixed(2)})
                </span>
              )}
            </div>

            <div className="flex gap-4 w-full">
              <Link
                to="/shop"
                className="bg-white text-black hover:bg-gold hover:text-black font-bold uppercase tracking-wider text-xs py-3.5 rounded-sm flex-grow transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag size={14} />
                Continue Shopping
              </Link>
              <Link
                to="/profile"
                className="bg-transparent border border-white/10 hover:border-white text-white font-bold uppercase tracking-wider text-xs py-3.5 rounded-sm flex-grow transition-colors flex items-center justify-center text-center"
              >
                View Profile
              </Link>
            </div>
          </div>
        ) : (
          /* Cancellation Request Form */
          <div className="glass-panel p-6 rounded-md flex flex-col gap-6">
            <div className="flex items-start gap-4 p-4 border border-red-900/35 bg-red-950/15 rounded-md text-xs text-white/70">
              <AlertTriangle className="text-red-500 flex-shrink-0 mt-0.5" size={18} />
              <div>
                <span className="text-red-400 font-bold block mb-1">Important Notice</span>
                Cancelling this order is final. If payment was authorized, refunds are processed immediately but may take 2-3 banking cycles to post on credit balances.
              </div>
            </div>

            {/* Summary details */}
            <div className="flex justify-between items-center border-b border-white/5 pb-4 text-xs font-mono">
              <div>
                <span className="text-white/40 block">ORDER ID</span>
                <span className="text-gold font-bold">{order.orderId}</span>
              </div>
              <div className="text-right">
                <span className="text-white/40 block">TOTAL AMOUNT</span>
                <span className="text-white font-bold">${order.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleCancelSubmit} className="flex flex-col gap-5">
              <div>
                <label className="text-[10px] tracking-wider text-white/40 uppercase font-bold block mb-2">Reason for Cancellation</label>
                <div className="flex flex-col gap-2.5 text-xs">
                  {[
                    { id: 'mind', label: 'Changed my mind' },
                    { id: 'wrong', label: 'Ordered incorrect sizing / colors' },
                    { id: 'price', label: 'Found better rates elsewhere' },
                    { id: 'delay', label: 'Atelier delivery time is too long' },
                    { id: 'other', label: 'Other Reason' }
                  ].map(reason => (
                    <label key={reason.id} className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="radio"
                        name="cancelReason"
                        value={reason.id}
                        checked={cancelReason === reason.id}
                        onChange={(e) => setCancelReason(e.target.value)}
                        className="accent-gold"
                      />
                      <span>{reason.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {cancelReason === 'other' && (
                <div>
                  <label className="text-[10px] tracking-wider text-white/40 uppercase block mb-1.5" htmlFor="otherReasonText">Provide details</label>
                  <textarea
                    id="otherReasonText"
                    rows="3"
                    value={otherReasonText}
                    onChange={(e) => setOtherReasonText(e.target.value)}
                    className="w-full bg-white/3 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-gold rounded-sm"
                    required
                  />
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-white text-black hover:bg-gold font-bold uppercase tracking-wider text-xs py-4 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2"
              >
                Confirm Cancellation
                <ArrowRight size={14} />
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};

export default OrderCancel;
