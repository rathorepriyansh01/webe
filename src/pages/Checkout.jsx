import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CreditCard, Smartphone, Building, Wallet, ArrowRight, ShieldCheck } from 'lucide-react';

const Checkout = () => {
  const {
    cart,
    couponCode,
    discountPercent,
    getSubtotal,
    getDiscountAmount,
    getShippingFee,
    getCartTotal,
    clearCart
  } = useCart();

  const navigate = useNavigate();

  // Form states
  const [shippingDetails, setShippingDetails] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    country: 'United States'
  });

  const [shippingMethod, setShippingMethod] = useState('standard'); // standard (free), premium ($15), express ($50)
  const [paymentMethod, setPaymentMethod] = useState('card'); // card, upi, netbanking, wallet

  // Payment inputs
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState('');

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="bg-black text-white min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-serif text-3xl mb-4">No Items to Checkout</h1>
        <p className="text-white/50 mb-8">Your shopping bag is empty. Add items to checkout.</p>
        <Link to="/shop" className="bg-white text-black font-semibold text-xs tracking-wider uppercase py-3 px-8 rounded-sm hover:bg-gold transition-colors">
          Explore Collection
        </Link>
      </div>
    );
  }

  // Calculate shipping method fee
  const getShippingMethodFee = () => {
    if (shippingMethod === 'standard') return getShippingFee();
    if (shippingMethod === 'premium') return 15;
    if (shippingMethod === 'express') return 50;
    return 0;
  };

  const getFinalTotal = () => {
    return getSubtotal() - getDiscountAmount() + getShippingMethodFee();
  };

  // Validate form
  const validate = () => {
    const errors = {};
    if (!shippingDetails.firstName) errors.firstName = 'Required';
    if (!shippingDetails.lastName) errors.lastName = 'Required';
    if (!shippingDetails.email || !shippingDetails.email.includes('@')) errors.email = 'Valid email required';
    if (!shippingDetails.phone) errors.phone = 'Required';
    if (!shippingDetails.address) errors.address = 'Required';
    if (!shippingDetails.city) errors.city = 'Required';
    if (!shippingDetails.zip) errors.zip = 'Required';

    if (paymentMethod === 'card') {
      if (!cardDetails.number || cardDetails.number.replace(/\s/g, '').length < 16) errors.cardNumber = 'Valid 16-digit card required';
      if (!cardDetails.expiry || !cardDetails.expiry.includes('/')) errors.cardExpiry = 'Required (MM/YY)';
      if (!cardDetails.cvv || cardDetails.cvv.length < 3) errors.cardCvv = 'Valid CVV required';
      if (!cardDetails.name) errors.cardName = 'Required';
    } else if (paymentMethod === 'upi') {
      if (!upiId || !upiId.includes('@')) errors.upi = 'Valid UPI ID required';
    } else if (paymentMethod === 'netbanking') {
      if (!selectedBank) errors.bank = 'Please select a bank';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    setCardDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate Payment Gateway call (2.5s delay)
    setTimeout(() => {
      setIsSubmitting(false);
      const mockOrderId = `AURA-${Math.floor(100000 + Math.random() * 900000)}`;
      
      // Save order details to localstorage for Success/Cancel pages
      const orderData = {
        orderId: mockOrderId,
        total: getFinalTotal(),
        shipping: shippingDetails,
        method: shippingMethod,
        date: new Date().toLocaleDateString(),
        items: cart
      };
      
      localStorage.setItem('aura_last_order', JSON.stringify(orderData));
      
      // Clear Cart state
      clearCart();
      
      // Redirect to Order Success screen
      navigate('/success');
    }, 2500);
  };

  return (
    <div className="bg-black text-white min-h-screen pt-28 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-left mb-10 border-b border-white/5 pb-6">
          <span className="text-gold tracking-[0.3em] text-[10px] uppercase font-bold">Atelier checkout</span>
          <h1 className="font-serif text-4xl md:text-5xl mt-1">Order Placement</h1>
        </div>

        {/* Layout Grid */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-12 text-left">
          
          {/* Shipping/Payment Form Column (2/3 width) */}
          <div className="lg:col-span-2 flex flex-col gap-10">
            
            {/* 1. Shipping Information */}
            <div className="glass-panel p-6 rounded-md">
              <h3 className="font-serif text-lg text-white mb-6 border-b border-white/5 pb-3">1. Shipping Address</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="firstName">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    id="firstName"
                    value={shippingDetails.firstName}
                    onChange={handleInputChange}
                    className={`w-full bg-white/3 border px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm ${formErrors.firstName ? 'border-red-500' : 'border-white/10'}`}
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="lastName">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    id="lastName"
                    value={shippingDetails.lastName}
                    onChange={handleInputChange}
                    className={`w-full bg-white/3 border px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm ${formErrors.lastName ? 'border-red-500' : 'border-white/10'}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={shippingDetails.email}
                    onChange={handleInputChange}
                    className={`w-full bg-white/3 border px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm ${formErrors.email ? 'border-red-500' : 'border-white/10'}`}
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    id="phone"
                    value={shippingDetails.phone}
                    onChange={handleInputChange}
                    className={`w-full bg-white/3 border px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm ${formErrors.phone ? 'border-red-500' : 'border-white/10'}`}
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="address">Address Line</label>
                <input
                  type="text"
                  name="address"
                  id="address"
                  value={shippingDetails.address}
                  onChange={handleInputChange}
                  className={`w-full bg-white/3 border px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm ${formErrors.address ? 'border-red-500' : 'border-white/10'}`}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="city">City</label>
                  <input
                    type="text"
                    name="city"
                    id="city"
                    value={shippingDetails.city}
                    onChange={handleInputChange}
                    className={`w-full bg-white/3 border px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm ${formErrors.city ? 'border-red-500' : 'border-white/10'}`}
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="zip">ZIP / Postal Code</label>
                  <input
                    type="text"
                    name="zip"
                    id="zip"
                    value={shippingDetails.zip}
                    onChange={handleInputChange}
                    className={`w-full bg-white/3 border px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm ${formErrors.zip ? 'border-red-500' : 'border-white/10'}`}
                  />
                </div>
              </div>
            </div>

            {/* 2. Shipping Methods */}
            <div className="glass-panel p-6 rounded-md">
              <h3 className="font-serif text-lg text-white mb-6 border-b border-white/5 pb-3">2. Delivery Method</h3>
              
              <div className="flex flex-col gap-4">
                {[
                  { id: 'standard', name: 'Standard Secure', desc: '5-7 business days', price: getShippingFee() === 0 ? 'Complimentary' : `$${getShippingFee()}` },
                  { id: 'premium', name: 'Premium Insured', desc: '2-3 business days', price: '$15.00' },
                  { id: 'express', name: 'Atelier Express VIP', desc: 'Overnight delivery', price: '$50.00' }
                ].map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center justify-between p-4 border rounded-sm cursor-pointer transition-all duration-300 ${
                      shippingMethod === method.id ? 'border-gold bg-gold/5' : 'border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shippingMethod"
                        value={method.id}
                        checked={shippingMethod === method.id}
                        onChange={(e) => setShippingMethod(e.target.value)}
                        className="accent-gold"
                      />
                      <div>
                        <span className="text-xs font-semibold block">{method.name}</span>
                        <span className="text-[10px] text-white/40">{method.desc}</span>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-gold font-bold">{method.price}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* 3. Payment Selection */}
            <div className="glass-panel p-6 rounded-md">
              <h3 className="font-serif text-lg text-white mb-6 border-b border-white/5 pb-3">3. Secure Payment</h3>
              
              {/* Payment Tabs */}
              <div className="grid grid-cols-4 gap-2 mb-6 border-b border-white/5 pb-4">
                {[
                  { id: 'card', name: 'Card', icon: CreditCard },
                  { id: 'upi', name: 'UPI', icon: Smartphone },
                  { id: 'netbanking', name: 'Net Banking', icon: Building },
                  { id: 'wallet', name: 'Wallet', icon: Wallet }
                ].map((pay) => (
                  <button
                    key={pay.id}
                    type="button"
                    onClick={() => setPaymentMethod(pay.id)}
                    className={`flex flex-col items-center gap-2 py-3 rounded-sm border transition-all duration-300 text-[10px] uppercase tracking-wider font-bold ${
                      paymentMethod === pay.id ? 'border-gold text-gold bg-gold/5' : 'border-white/10 hover:border-white/20 text-white/70'
                    }`}
                  >
                    <pay.icon size={16} />
                    <span>{pay.name}</span>
                  </button>
                ))}
              </div>

              {/* Dynamic Payment Forms */}
              {paymentMethod === 'card' && (
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="cardName">Cardholder Name</label>
                    <input
                      type="text"
                      name="name"
                      id="cardName"
                      value={cardDetails.name}
                      onChange={handleCardChange}
                      className={`w-full bg-white/3 border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm ${formErrors.cardName ? 'border-red-500' : ''}`}
                    />
                  </div>
                  <div>
                    <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="cardNumber">Card Number</label>
                    <input
                      type="text"
                      name="number"
                      id="cardNumber"
                      placeholder="0000 0000 0000 0000"
                      value={cardDetails.number}
                      onChange={handleCardChange}
                      className={`w-full bg-white/3 border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm ${formErrors.cardNumber ? 'border-red-500' : ''}`}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="cardExpiry">Expiration Date</label>
                      <input
                        type="text"
                        name="expiry"
                        id="cardExpiry"
                        placeholder="MM/YY"
                        value={cardDetails.expiry}
                        onChange={handleCardChange}
                        className={`w-full bg-white/3 border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm ${formErrors.cardExpiry ? 'border-red-500' : ''}`}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="cardCvv">Security Code (CVV)</label>
                      <input
                        type="password"
                        name="cvv"
                        id="cardCvv"
                        placeholder="•••"
                        value={cardDetails.cvv}
                        onChange={handleCardChange}
                        className={`w-full bg-white/3 border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm ${formErrors.cardCvv ? 'border-red-500' : ''}`}
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="upiId">UPI Identification ID</label>
                    <input
                      type="text"
                      name="upi"
                      id="upiId"
                      placeholder="username@bank"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className={`w-full bg-white/3 border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm ${formErrors.upi ? 'border-red-500' : ''}`}
                    />
                  </div>
                  <div className="p-4 border border-white/5 bg-white/3 flex items-center justify-center gap-4 rounded-sm">
                    <div className="w-24 h-24 bg-white p-2 rounded">
                      {/* Simulating QR Code */}
                      <div className="w-full h-full border-2 border-black flex items-center justify-center text-[8px] text-black font-mono font-bold">
                        AURA QR
                      </div>
                    </div>
                    <div className="text-left">
                      <span className="text-[10px] text-gold font-bold block mb-1">Scan QR Code</span>
                      <p className="text-[10px] text-white/50 max-w-[180px]">Scan with any secure UPI application to complete transfer instantly.</p>
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'netbanking' && (
                <div>
                  <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="bankSelect">Select Bank Port</label>
                  <select
                    id="bankSelect"
                    value={selectedBank}
                    onChange={(e) => setSelectedBank(e.target.value)}
                    className="w-full bg-black border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm"
                  >
                    <option value="">-- Choose Premium Institution --</option>
                    <option value="chase">Chase Private Client</option>
                    <option value="hsb">HSBC Private Banking</option>
                    <option value="goldman">Goldman Sachs Bank</option>
                    <option value="barclays">Barclays Premium Port</option>
                  </select>
                  {formErrors.bank && <span className="text-[10px] text-red-500 block mt-1">{formErrors.bank}</span>}
                </div>
              )}

              {paymentMethod === 'wallet' && (
                <div className="p-4 bg-white/3 border border-white/10 rounded-sm text-xs text-white/70">
                  <p>Pay instantly with your saved digital wallets (Apple Pay, Google Pay, or PayPal accounts).</p>
                  <p className="mt-2 text-gold">Balance will be debited automatically upon submission.</p>
                </div>
              )}
            </div>

          </div>

          {/* Checkout Order Summary Column (1/3 width) */}
          <div className="flex flex-col gap-6">
            <div className="glass-panel p-6 rounded-md">
              <h3 className="font-serif text-lg text-white mb-6 border-b border-white/5 pb-3">Bag Review</h3>

              {/* Items List */}
              <div className="flex flex-col gap-4 max-h-60 overflow-y-auto mb-6 pr-2">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-center">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-12 h-16 object-cover object-center rounded bg-charcoal/30 border border-white/5"
                    />
                    <div className="flex-grow text-xs text-left">
                      <span className="text-white font-medium line-clamp-1">{item.name}</span>
                      <span className="text-[10px] text-white/40 block mt-0.5">Size: {item.size} | Qty: {item.quantity}</span>
                    </div>
                    <span className="font-mono text-xs text-white font-bold">
                      ${(item.price * (1 - (item.discount || 0) / 100) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Calculation List */}
              <div className="flex flex-col gap-3 font-mono text-xs text-white/70 border-t border-white/5 pt-4 mb-6">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span>${getSubtotal().toFixed(2)}</span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between text-gold">
                    <span>Discount Coupon</span>
                    <span>-${getDiscountAmount().toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charge</span>
                  <span>{getShippingMethodFee() === 0 ? 'Free' : `$${getShippingMethodFee().toFixed(2)}`}</span>
                </div>
              </div>

              {/* Total price */}
              <div className="flex justify-between items-baseline border-t border-white/5 pt-4 mb-6">
                <span className="text-sm uppercase tracking-wider font-semibold">Total Amount</span>
                <span className="text-gold font-bold font-mono text-xl">${getCartTotal().toFixed(2)}</span>
              </div>

              {/* Secure Checkout CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-white text-black hover:bg-gold disabled:bg-white/10 disabled:text-white/40 disabled:cursor-not-allowed font-bold uppercase tracking-wider text-xs py-4 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Verifying Funds...
                  </>
                ) : (
                  <>
                    Place Secure Order
                    <ArrowRight size={14} />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-1.5 mt-4 text-[10px] tracking-wider text-white/40 uppercase">
                <ShieldCheck size={14} className="text-gold" />
                <span>SSL Encrypted Transmission</span>
              </div>
            </div>
          </div>

        </form>

      </div>
    </div>
  );
};

export default Checkout;
