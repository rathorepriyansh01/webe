import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { User, ShoppingBag, MapPin, CreditCard, Heart, Edit2, Check, ArrowRight, ShieldCheck } from "lucide-react";
import { useShop } from "../context/ShopContext";

export const Profile = () => {
  const { user, orders, updateProfile, wishlist } = useShop();
  const location = useLocation();

  // Tab State: "details", "orders", "saved"
  const [activeTab, setActiveTab] = useState("orders");

  // Edit profile info states
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
    street: user.address.street,
    city: user.address.city,
    postalCode: user.address.postalCode,
    country: user.address.country
  });

  // Check URL hash on load for tab mapping
  useEffect(() => {
    if (location.hash === "#orders") {
      setActiveTab("orders");
    } else if (location.hash === "#details") {
      setActiveTab("details");
    }
  }, [location]);

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateProfile({
      name: editForm.name,
      email: editForm.email,
      phone: editForm.phone,
      address: {
        street: editForm.street,
        city: editForm.city,
        postalCode: editForm.postalCode,
        country: editForm.country
      }
    });
    setIsEditing(false);
    alert("Profile information updated successfully.");
  };

  return (
    <div className="pt-28 pb-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col min-h-screen">
      {/* Title */}
      <div className="border-b border-white/10 pb-6 mb-10">
        <span className="text-xs text-luxury-gold uppercase tracking-[0.25em] font-semibold">User Dashboard</span>
        <h1 className="text-3xl font-display uppercase tracking-widest mt-1 text-white">My Account</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Navigation Sidebar Tabs */}
        <aside className="lg:col-span-3 space-y-4">
          {[
            { id: "orders", label: "Order History", icon: ShoppingBag },
            { id: "details", label: "Profile Settings", icon: User },
            { id: "saved", label: "Addresses & Payments", icon: MapPin }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full py-3.5 px-4 border flex items-center gap-3 rounded-sm transition-all text-xs uppercase tracking-wider font-semibold font-sans ${
                activeTab === tab.id
                  ? "border-luxury-gold text-luxury-gold bg-luxury-gold/5"
                  : "border-white/5 text-white/60 hover:border-white/10 hover:text-white"
              }`}
            >
              <tab.icon className="w-4 h-4 shrink-0" />
              {tab.label}
            </button>
          ))}

          {/* Quick link to Wishlist */}
          <Link
            to="/wishlist"
            className="w-full py-3.5 px-4 border border-white/5 flex items-center justify-between rounded-sm hover:border-white/10 hover:bg-white/[0.01] text-xs uppercase tracking-wider font-semibold font-sans text-white/60 hover:text-white"
          >
            <span className="flex items-center gap-3">
              <Heart className="w-4 h-4 text-luxury-gold fill-luxury-gold shrink-0" />
              Saved Wishlist
            </span>
            <span className="bg-white/10 text-white font-sans text-[10px] px-2 py-0.5 rounded-full">
              {wishlist.length}
            </span>
          </Link>
        </aside>

        {/* Dashboard Content Container */}
        <main className="lg:col-span-9">
          
          {/* TAB 1: ORDER HISTORY */}
          {activeTab === "orders" && (
            <div className="space-y-6">
              <h3 className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-gold border-b border-white/5 pb-3 font-sans">
                Purchases ledger
              </h3>

              {orders.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-white/10 rounded-sm">
                  <p className="text-xs text-white/40 italic">You have no order history yet.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((ord) => (
                    <div key={ord.id} className="glass-card border border-white/10 p-6 rounded-sm space-y-4 shadow-md">
                      {/* Top Header */}
                      <div className="flex flex-col md:flex-row justify-between border-b border-white/5 pb-3 gap-2 text-xs font-sans">
                        <div className="flex gap-4">
                          <span>Order ID: <strong className="text-white uppercase">{ord.id}</strong></span>
                          <span>Placed: <strong className="text-white">{ord.date}</strong></span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-white/40 font-light">Status:</span>
                          <span
                            className={`font-semibold uppercase tracking-wider text-[10px] px-2.5 py-0.5 rounded-sm ${
                              ord.status === "Delivered"
                                ? "bg-green-500/10 text-green-500 border border-green-500/25"
                                : ord.status === "Cancelled"
                                  ? "bg-red-500/10 text-red-500 border border-red-500/25"
                                  : "bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/25"
                            }`}
                          >
                            {ord.status}
                          </span>
                        </div>
                      </div>

                      {/* Items loop */}
                      <div className="space-y-3 pr-2">
                        {ord.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs">
                            <div className="flex items-center gap-3">
                              <img
                                src={item.product.images[0]}
                                alt={item.product.name}
                                className="w-10 h-13 object-cover border border-white/10 rounded-sm shrink-0"
                              />
                              <div>
                                <span className="text-white font-medium block">{item.product.name}</span>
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

                      <hr className="border-white/5" />

                      {/* Bottom row summary + actions */}
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs font-sans">
                        <div className="font-light text-white/60">
                          Total Value paid: <strong className="text-luxury-gold font-bold text-sm ml-1">${ord.total}</strong>
                        </div>

                        {ord.status !== "Cancelled" ? (
                          <Link
                            to={`/cancel?orderId=${ord.id}`}
                            className="px-4 py-2 border border-red-500/30 text-red-400 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all text-[11px] font-sans font-semibold rounded-sm tracking-wider uppercase ml-auto md:ml-0"
                          >
                            Cancel Order
                          </Link>
                        ) : (
                          <div className="text-[11px] font-sans bg-white/5 px-3 py-1.5 border border-white/10 rounded-sm">
                            <span className="text-white/40 uppercase tracking-wider block">Refund Status</span>
                            <span className="text-red-400 font-semibold">{ord.refundStatus || "Refund Processing"}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: PROFILE SETTINGS */}
          {activeTab === "details" && (
            <div className="glass-card border border-white/10 p-6 rounded-sm space-y-6">
              <div className="flex justify-between items-center border-b border-white/5 pb-3">
                <h3 className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-gold font-sans">
                  Profile Settings
                </h3>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-xs text-luxury-gold hover:text-white flex items-center gap-1.5 font-sans font-semibold uppercase tracking-wider hover:underline"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    Modify Details
                  </button>
                )}
              </div>

              {isEditing ? (
                <form onSubmit={handleProfileSave} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col font-sans">
                      <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={editForm.name}
                        onChange={e => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                        className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold"
                      />
                    </div>
                    <div className="flex flex-col font-sans">
                      <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={editForm.phone}
                        onChange={e => setEditForm(prev => ({ ...prev, phone: e.target.value }))}
                        className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col font-sans">
                    <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={editForm.email}
                      onChange={e => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                      className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold"
                    />
                  </div>

                  <div className="flex flex-col font-sans">
                    <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1">Street Address</label>
                    <input
                      type="text"
                      required
                      value={editForm.street}
                      onChange={e => setEditForm(prev => ({ ...prev, street: e.target.value }))}
                      className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="flex flex-col font-sans">
                      <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1">City</label>
                      <input
                        type="text"
                        required
                        value={editForm.city}
                        onChange={e => setEditForm(prev => ({ ...prev, city: e.target.value }))}
                        className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold"
                      />
                    </div>
                    <div className="flex flex-col font-sans">
                      <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1">Zip / Postal Code</label>
                      <input
                        type="text"
                        required
                        value={editForm.postalCode}
                        onChange={e => setEditForm(prev => ({ ...prev, postalCode: e.target.value }))}
                        className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold"
                      />
                    </div>
                    <div className="flex flex-col font-sans">
                      <label className="text-[10px] uppercase text-white/50 tracking-wider mb-1">Country</label>
                      <input
                        type="text"
                        required
                        value={editForm.country}
                        onChange={e => setEditForm(prev => ({ ...prev, country: e.target.value }))}
                        className="bg-white/5 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-luxury-gold"
                      />
                    </div>
                  </div>

                  <div className="flex gap-4 pt-2 justify-end">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-6 py-2.5 border border-white/15 text-white text-xs font-sans font-semibold uppercase tracking-widest hover:border-white rounded-sm"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-white text-black hover:bg-luxury-gold hover:text-black text-xs font-sans font-bold tracking-widest uppercase rounded-sm flex items-center gap-1.5"
                    >
                      <Check className="w-4 h-4" />
                      Save Settings
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6 text-xs font-sans">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-2">
                    <div>
                      <span className="text-white/40 block">Full Name</span>
                      <span className="text-white font-semibold text-sm mt-0.5 block">{user.name}</span>
                    </div>
                    <div>
                      <span className="text-white/40 block">Phone Number</span>
                      <span className="text-white font-semibold text-sm mt-0.5 block">{user.phone}</span>
                    </div>
                  </div>

                  <div className="pb-2">
                    <span className="text-white/40 block">Email Address</span>
                    <span className="text-white font-semibold text-sm mt-0.5 block">{user.email}</span>
                  </div>

                  <div className="pt-4 border-t border-white/5">
                    <span className="text-white/40 block mb-1">Atelier Shipping Ledger Address</span>
                    <p className="text-white font-light text-sm leading-relaxed max-w-md">
                      {user.address.street}, {user.address.city}, {user.address.postalCode}, {user.address.country}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: ADDRESSES & SAVED PAYMENTS */}
          {activeTab === "saved" && (
            <div className="space-y-8">
              
              {/* Addresses section */}
              <div className="glass-card border border-white/10 p-6 rounded-sm space-y-6">
                <h3 className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-gold border-b border-white/5 pb-3 font-sans font-bold">
                  Registered Addresses
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {user.savedAddresses.map((addr) => (
                    <div key={addr.id} className="border border-white/10 hover:border-white/20 p-4 rounded-sm space-y-2 bg-white/[0.01]">
                      <span className="text-[10px] uppercase font-bold text-luxury-gold tracking-widest block font-sans">
                        {addr.tag}
                      </span>
                      <p className="text-xs text-white/80 leading-relaxed font-sans font-light">
                        {addr.street}<br />
                        {addr.city}, {addr.postalCode}<br />
                        {addr.country}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payments section */}
              <div className="glass-card border border-white/10 p-6 rounded-sm space-y-6">
                <h3 className="text-xs uppercase tracking-[0.25em] font-semibold text-luxury-gold border-b border-white/5 pb-3 font-sans font-bold">
                  Stored Payment Methods
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {user.paymentMethods.map((pay) => (
                    <div key={pay.id} className="border border-white/10 p-4 rounded-sm flex items-center justify-between bg-white/[0.01] font-sans">
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-5 h-5 text-luxury-gold shrink-0" />
                        <div>
                          <span className="text-xs font-semibold text-white uppercase block">
                            {pay.provider} {pay.type}
                          </span>
                          <span className="text-[10px] text-white/40">
                            {pay.type === "Card" ? `Ending in ${pay.last4} | Exp: ${pay.expiry}` : pay.identifier}
                          </span>
                        </div>
                      </div>
                      <span className="flex items-center gap-1 text-[9px] text-green-500 font-semibold tracking-wider uppercase bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded-sm">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Active
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </main>
      </div>
    </div>
  );
};
