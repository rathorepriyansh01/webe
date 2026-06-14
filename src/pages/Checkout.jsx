import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CreditCard, Check, Sparkles, Smartphone, Landmark, ShieldCheck } from "lucide-react";
import { useShop } from "../context/ShopContext";

export const Checkout = () => {
  const { cart, activeCoupon, user, placeOrder } = useShop();
  const navigate = useNavigate();

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0) {
      navigate("/cart");
    }
  }, [cart, navigate]);

  // Form states
  const [shippingAddress, setShippingAddress] = useState({
    name: user.name || "",
    street: user.address.street || "",
    city: user.address.city || "",
    postalCode: user.address.postalCode || "",
    country: user.address.country || "",
    phone: user.phone || ""
  });

  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  const [billingAddress, setBillingAddress] = useState({
    name: "", street: "", city: "", postalCode: "", country: ""
  });

  const [deliveryMethod, setDeliveryMethod] = useState("express"); // "standard" or "express"
  const [paymentMethod, setPaymentMethod] = useState("card"); // "upi", "card", "netbanking", "wallet"

  // Sub-payment form parameters
  const [cardDetails, setCardDetails] = useState({ name: "", number: "", expiry: "", cvv: "" });
  const [upiId, setUpiId] = useState("");
  const [selectedBank, setSelectedBank] = useState("barclays");

  // Subtotal, Discount & shipping computations
  const subtotal = cart.reduce((total, item) => {
    const itemPrice = item.product.discount
      ? item.product.price - (item.product.price * item.product.discount) / 100
      : item.product.price;
    return total + itemPrice * item.quantity;
  }, 0);

  const discountVal = activeCoupon
    ? Math.round((subtotal * activeCoupon.discountPercent) / 100)
    : 0;

  const shippingCost = deliveryMethod === "express" ? (subtotal >= 500 ? 0 : 25) : 0;
  const grandTotal = subtotal - discountVal + shippingCost;

  // Handle Order Placement
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    // Verify basic inputs
    if (!shippingAddress.name || !shippingAddress.street || !shippingAddress.city || !shippingAddress.postalCode) {
      alert("Please fill out shipping details.");
      return;
    }

    if (paymentMethod === "card" && (!cardDetails.number || !cardDetails.expiry || !cardDetails.cvv)) {
      alert("Please enter card credentials.");
      return;
    }

    if (paymentMethod === "upi" && !upiId.includes("@")) {
      alert("Please enter a valid UPI ID (e.g. user@okaxis).");
      return;
    }

    const finalBilling = billingSameAsShipping ? shippingAddress : billingAddress;
    const finalTotals = { subtotal, discount: discountVal, shipping: shippingCost, total: grandTotal };
    const paymentLabel = paymentMethod === "card" 
      ? `Visa ending in ${cardDetails.number.slice(-4) || "8829"}`
      : paymentMethod === "upi" 
        ? `UPI: ${upiId}` 
        : paymentMethod === "netbanking" 
          ? `Net Banking (${selectedBank.toUpperCase()})` 
          : "Atelier Wallet";

    // Place the order in the context
    const createdOrder = placeOrder(shippingAddress, paymentLabel, finalTotals);

    // Redirect to success page, carrying the order details
    navigate(`/success?orderId=${createdOrder.id}`);
  };

  return (
    <div className="pt-28 pb-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col min-h-screen">
      {/* Title */}
      <div className="border-b border-white/10 pb-6 mb-10">
        <span className="text-xs text-luxury-gold uppercase tracking-[0.25em] font-semibold">Secure Checkout</span>
        <h1 className="text-3xl font-display uppercase tracking-widest mt-1 text-white">Purchase Atelier</h1>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Address Details & Payments */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* STEP 1: SHIPPING ADDRESS */}
          <div className="glass-card border border-white/10 p-6 rounded-sm space-y-6">
            <h3 className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-gold border-b border-white/5 pb-3 font-sans">
              1. Delivery Address
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1 font-sans">Full Name</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.name}
                  onChange={e => setShippingAddress(prev => ({ ...prev, name: e.target.value }))}
                  className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold font-sans"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1 font-sans">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={shippingAddress.phone}
                  onChange={e => setShippingAddress(prev => ({ ...prev, phone: e.target.value }))}
                  className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold font-sans"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1 font-sans">Street Address</label>
              <input
                type="text"
                required
                value={shippingAddress.street}
                onChange={e => setShippingAddress(prev => ({ ...prev, street: e.target.value }))}
                className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold font-sans"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-col">
                <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1 font-sans">City</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.city}
                  onChange={e => setShippingAddress(prev => ({ ...prev, city: e.target.value }))}
                  className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold font-sans"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1 font-sans">Postal / Zip Code</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.postalCode}
                  onChange={e => setShippingAddress(prev => ({ ...prev, postalCode: e.target.value }))}
                  className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold font-sans"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1 font-sans">Country</label>
                <input
                  type="text"
                  required
                  value={shippingAddress.country}
                  onChange={e => setShippingAddress(prev => ({ ...prev, country: e.target.value }))}
                  className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold font-sans"
                />
              </div>
            </div>

            {/* Billing Checkbox */}
            <div className="pt-2">
              <label className="flex items-center text-xs text-white/70 select-none cursor-pointer">
                <input
                  type="checkbox"
                  checked={billingSameAsShipping}
                  onChange={() => setBillingSameAsShipping(!billingSameAsShipping)}
                  className="mr-3 border border-white/20 bg-transparent text-luxury-gold focus:ring-0 rounded"
                />
                Billing Address is the same as Shipping Address
              </label>
            </div>
          </div>

          {/* STEP 2: DELIVERY METHOD */}
          <div className="glass-card border border-white/10 p-6 rounded-sm space-y-6">
            <h3 className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-gold border-b border-white/5 pb-3 font-sans">
              2. Shipping Method
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                onClick={() => setDeliveryMethod("standard")}
                className={`border p-4 rounded-sm cursor-pointer transition-all ${
                  deliveryMethod === "standard"
                    ? "border-luxury-gold bg-luxury-gold/5"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-wider text-white font-semibold font-sans">Standard Delivery</span>
                  <span className="text-xs font-semibold text-luxury-gold font-sans">Complimentary</span>
                </div>
                <p className="text-[10px] text-white/40 mt-1 font-sans">Delivered in 5-8 business days inside signature box.</p>
              </div>

              <div
                onClick={() => setDeliveryMethod("express")}
                className={`border p-4 rounded-sm cursor-pointer transition-all ${
                  deliveryMethod === "express"
                    ? "border-luxury-gold bg-luxury-gold/5"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs uppercase tracking-wider text-white font-semibold font-sans">Express Delivery</span>
                  <span className="text-xs font-semibold text-white font-sans">
                    {subtotal >= 500 ? "Free" : "$25"}
                  </span>
                </div>
                <p className="text-[10px] text-white/40 mt-1 font-sans">Delivered in 2-3 business days. White glove service.</p>
              </div>
            </div>
          </div>

          {/* STEP 3: PAYMENT METHOD */}
          <div className="glass-card border border-white/10 p-6 rounded-sm space-y-6">
            <h3 className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-gold border-b border-white/5 pb-3 font-sans">
              3. Payment Details
            </h3>

            {/* Selector Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { id: "card", label: "Credit Card", icon: CreditCard },
                { id: "upi", label: "UPI Pay", icon: Smartphone },
                { id: "netbanking", label: "Net Banking", icon: Landmark },
                { id: "wallet", label: "Wallet", icon: Sparkles }
              ].map(pay => (
                <button
                  type="button"
                  key={pay.id}
                  onClick={() => setPaymentMethod(pay.id)}
                  className={`py-3.5 border flex flex-col items-center justify-center gap-1.5 rounded-sm transition-all ${
                    paymentMethod === pay.id
                      ? "border-luxury-gold bg-luxury-gold/5 text-luxury-gold font-semibold"
                      : "border-white/10 text-white/60 hover:border-white/20 hover:text-white"
                  }`}
                >
                  <pay.icon className="w-4 h-4 shrink-0" />
                  <span className="text-[10px] uppercase tracking-wider font-sans">{pay.label}</span>
                </button>
              ))}
            </div>

            {/* Payment Fields Subforms */}
            <div className="bg-white/[0.01] border border-white/5 p-4 mt-4 rounded-sm">
              {paymentMethod === "card" && (
                <div className="space-y-4">
                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1 font-sans">Cardholder Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Julian Vance"
                      value={cardDetails.name}
                      onChange={e => setCardDetails(prev => ({ ...prev, name: e.target.value }))}
                      className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1 font-sans">Card Number</label>
                    <input
                      type="text"
                      placeholder="XXXX XXXX XXXX XXXX"
                      value={cardDetails.number}
                      onChange={e => setCardDetails(prev => ({ ...prev, number: e.target.value }))}
                      className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1 font-sans">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardDetails.expiry}
                        onChange={e => setCardDetails(prev => ({ ...prev, expiry: e.target.value }))}
                        className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1 font-sans">CVV</label>
                      <input
                        type="password"
                        placeholder="•••"
                        maxLength="4"
                        value={cardDetails.cvv}
                        onChange={e => setCardDetails(prev => ({ ...prev, cvv: e.target.value }))}
                        className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === "upi" && (
                <div className="space-y-4">
                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1 font-sans">UPI ID (VPA)</label>
                    <input
                      type="text"
                      placeholder="vance.julian@okaxis"
                      value={upiId}
                      onChange={e => setUpiId(e.target.value)}
                      className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold font-sans"
                    />
                    <span className="text-[9px] text-white/30 font-sans mt-1">Payment request will be dispatched to your UPI app.</span>
                  </div>
                </div>
              )}

              {paymentMethod === "netbanking" && (
                <div className="space-y-4">
                  <div className="flex flex-col font-sans">
                    <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1">Select Bank</label>
                    <select
                      value={selectedBank}
                      onChange={e => setSelectedBank(e.target.value)}
                      className="bg-black border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold font-sans"
                    >
                      <option value="barclays">Barclays Bank PLC</option>
                      <option value="hsbc">HSBC Luxury Bank</option>
                      <option value="lloyds">Lloyds Private Banking</option>
                      <option value="chase">Chase Elite Private</option>
                    </select>
                  </div>
                </div>
              )}

              {paymentMethod === "wallet" && (
                <div className="py-2 text-xs text-white/60 font-sans">
                  <span>Pay seamlessly using your pre-loaded <strong>Atelier Luxury Credits</strong>. Available Balance: <strong>$5,200.00</strong></span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Order summary review */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card border border-white/10 p-6 rounded-sm space-y-6">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-luxury-gold border-b border-white/5 pb-3 font-sans">
              Bag Summary
            </h3>

            {/* List items */}
            <div className="space-y-4 max-h-60 overflow-y-auto no-scrollbar pr-2">
              {cart.map((item, i) => (
                <div key={i} className="flex gap-3 text-xs border-b border-white/5 pb-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-12 h-15 object-cover border border-white/10 rounded-sm shrink-0"
                  />
                  <div className="flex-grow flex flex-col justify-center min-w-0">
                    <span className="font-semibold text-white tracking-wide truncate">{item.product.name}</span>
                    <span className="text-[9px] text-white/40 font-sans mt-0.5 uppercase">
                      Qty: {item.quantity} | {item.size} | {item.color}
                    </span>
                  </div>
                  <span className="font-semibold text-white self-center">
                    ${Math.round(
                      (item.product.discount
                        ? item.product.price - (item.product.price * item.product.discount) / 100
                        : item.product.price) * item.quantity
                    )}
                  </span>
                </div>
              ))}
            </div>

            {/* Breakdowns */}
            <div className="space-y-3 font-sans text-xs text-white/70 pt-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white">${subtotal}</span>
              </div>
              {activeCoupon && (
                <div className="flex justify-between text-green-500">
                  <span>Discount ({activeCoupon.code})</span>
                  <span>-${discountVal}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-white">
                  {shippingCost === 0 ? "Complimentary" : `$${shippingCost}`}
                </span>
              </div>
            </div>

            <hr className="border-white/5" />

            {/* Total */}
            <div className="flex justify-between items-baseline font-sans">
              <span className="text-xs uppercase tracking-wider font-semibold text-white">Estimated Total</span>
              <span className="text-lg font-bold text-luxury-gold font-sans">${grandTotal}</span>
            </div>

            {/* Checkout Confirmation Button */}
            <button
              type="submit"
              className="w-full py-4 bg-white text-black text-xs font-sans font-bold tracking-widest uppercase hover:bg-luxury-gold transition-colors duration-300 rounded-sm shadow-xl flex items-center justify-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              Complete Transaction
            </button>

            {/* Secure payment shield indicator */}
            <div className="flex items-center gap-2 text-[10px] text-white/40 font-sans justify-center mt-2">
              <ShieldCheck className="w-4 h-4 text-luxury-gold" />
              <span>SSL SECURED & 256-BIT ENCRYPTED</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
