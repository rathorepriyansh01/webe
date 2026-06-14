import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, History, MapPin, CreditCard, Heart, ShoppingBag, X } from 'lucide-react';

const Profile = () => {
  // Tabs: info, orders, addresses, payments
  const [activeTab, setActiveTab] = useState('info');
  const [orders, setOrders] = useState([]);
  
  // User info state
  const [userInfo, setUserInfo] = useState({
    name: 'Julian Vane',
    email: 'julian@vane.co',
    phone: '+1 (555) 234-5678',
    memberSince: 'October 2025'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempInfo, setTempInfo] = useState({ ...userInfo });

  // Load orders history
  useEffect(() => {
    const history = localStorage.getItem('aura_order_history');
    if (history) {
      setOrders(JSON.parse(history));
    } else {
      // Mock initial order history for preview
      const mockOrders = [
        {
          orderId: 'AURA-724915',
          date: '2026-05-12',
          total: 890.00,
          status: 'Delivered',
          items: [
            { id: 10, name: 'Sovereign Leather Duffle Bag', price: 890, discount: 20, quantity: 1, images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=150&q=80"] }
          ]
        }
      ];
      setOrders(mockOrders);
      localStorage.setItem('aura_order_history', JSON.stringify(mockOrders));
    }
  }, []);

  const handleUpdateInfo = (e) => {
    e.preventDefault();
    setUserInfo({ ...tempInfo });
    setIsEditing(false);
  };

  return (
    <div className="bg-black text-white min-h-screen pt-28 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-left mb-10 border-b border-white/5 pb-6">
          <span className="text-gold tracking-[0.3em] text-[10px] uppercase font-bold">Client Lounge</span>
          <h1 className="font-serif text-4xl md:text-5xl mt-1">My Account</h1>
        </div>

        {/* Layout: Sidebar + Main Panel */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-left">
          
          {/* Sidebar Navigation */}
          <aside className="md:col-span-1 flex flex-col gap-1.5 border-r border-white/5 pr-4">
            {[
              { id: 'info', name: 'Profile Information', icon: User },
              { id: 'orders', name: 'Order History', icon: History },
              { id: 'addresses', name: 'Saved Addresses', icon: MapPin },
              { id: 'payments', name: 'Billing Settings', icon: CreditCard }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 py-3 px-4 rounded-sm text-xs font-semibold tracking-wider uppercase transition-all duration-300 w-full ${
                  activeTab === tab.id
                    ? 'bg-gold/5 text-gold border-l-2 border-gold font-bold'
                    : 'text-white/60 hover:text-white hover:bg-white/2'
                }`}
              >
                <tab.icon size={14} />
                <span>{tab.name}</span>
              </button>
            ))}
          </aside>

          {/* Main Display Panel (3/4 width) */}
          <main className="md:col-span-3">
            
            {/* Tab 1: Profile Information */}
            {activeTab === 'info' && (
              <div className="glass-panel p-6 rounded-md">
                <h3 className="font-serif text-xl mb-6 border-b border-white/5 pb-3">User Profile</h3>
                
                {isEditing ? (
                  <form onSubmit={handleUpdateInfo} className="flex flex-col gap-4 max-w-md">
                    <div>
                      <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="profileName">Full Name</label>
                      <input
                        type="text"
                        id="profileName"
                        value={tempInfo.name}
                        onChange={(e) => setTempInfo({ ...tempInfo, name: e.target.value })}
                        className="w-full bg-white/3 border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="profileEmail">Email Address</label>
                      <input
                        type="email"
                        id="profileEmail"
                        value={tempInfo.email}
                        onChange={(e) => setTempInfo({ ...tempInfo, email: e.target.value })}
                        className="w-full bg-white/3 border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] tracking-wider text-white/50 uppercase block mb-1.5" htmlFor="profilePhone">Phone Number</label>
                      <input
                        type="text"
                        id="profilePhone"
                        value={tempInfo.phone}
                        onChange={(e) => setTempInfo({ ...tempInfo, phone: e.target.value })}
                        className="w-full bg-white/3 border border-white/10 px-4 py-2.5 text-xs text-white focus:outline-none focus:border-gold rounded-sm"
                      />
                    </div>

                    <div className="flex gap-3 mt-4">
                      <button type="submit" className="bg-white text-black hover:bg-gold font-bold uppercase tracking-wider text-[10px] py-2.5 px-6 rounded-sm transition-colors">
                        Save Changes
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTempInfo({ ...userInfo });
                          setIsEditing(false);
                        }}
                        className="bg-transparent border border-white/10 text-white/70 hover:border-white font-bold uppercase tracking-wider text-[10px] py-2.5 px-6 rounded-sm transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="flex flex-col gap-5 text-sm max-w-md">
                    <div className="grid grid-cols-3 gap-2 py-1">
                      <span className="text-white/40 text-xs">CLIENT NAME</span>
                      <span className="col-span-2 text-white font-semibold">{userInfo.name}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 py-1 border-t border-white/5">
                      <span className="text-white/40 text-xs">EMAIL ID</span>
                      <span className="col-span-2 text-white font-mono">{userInfo.email}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 py-1 border-t border-white/5">
                      <span className="text-white/40 text-xs">TELEPHONE</span>
                      <span className="col-span-2 text-white">{userInfo.phone}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 py-1 border-t border-white/5">
                      <span className="text-white/40 text-xs">JOINED DATE</span>
                      <span className="col-span-2 text-white/50">{userInfo.memberSince}</span>
                    </div>

                    <div>
                      <button
                        onClick={() => setIsEditing(true)}
                        className="mt-4 bg-transparent border border-white/15 hover:border-gold hover:text-gold text-white font-bold uppercase tracking-wider text-[10px] py-2.5 px-6 rounded-sm transition-colors duration-300"
                      >
                        Modify Details
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Order History */}
            {activeTab === 'orders' && (
              <div className="flex flex-col gap-6">
                {orders.length > 0 ? (
                  orders.map((ord) => (
                    <div key={ord.orderId} className="glass-panel p-6 rounded-md">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-white/5 pb-4 mb-4 gap-4">
                        <div className="text-xs font-mono">
                          <span className="text-white/40 block">ORDER CODE</span>
                          <strong className="text-gold font-bold">{ord.orderId}</strong>
                        </div>
                        <div className="text-xs font-mono">
                          <span className="text-white/40 block">DATE PLACED</span>
                          <span className="text-white font-bold">{ord.date}</span>
                        </div>
                        <div className="text-xs font-mono">
                          <span className="text-white/40 block">TOTAL PAID</span>
                          <span className="text-gold font-bold">${ord.total.toFixed(2)}</span>
                        </div>
                        <div>
                          <span className="text-white/40 block text-xs font-mono">STATUS</span>
                          <span className={`text-[10px] tracking-wider uppercase font-bold px-2 py-0.5 rounded ${
                            ord.status === 'Cancelled'
                              ? 'bg-red-950/40 text-red-400 border border-red-900/30'
                              : ord.status === 'Delivered'
                              ? 'bg-green-950 text-green-400'
                              : 'bg-gold/10 text-gold border border-gold/20'
                          }`}>
                            {ord.status || 'Authorized'}
                          </span>
                        </div>
                      </div>

                      {/* Items Preview */}
                      <div className="flex flex-col gap-3.5 mb-6">
                        {ord.items?.map((item, idx) => (
                          <div key={idx} className="flex gap-4 items-center">
                            <img
                              src={item.images[0]}
                              alt={item.name}
                              className="w-8 h-10 object-cover object-center rounded bg-charcoal/30 border border-white/5"
                            />
                            <div className="flex-grow text-xs">
                              <span className="text-white font-medium block">{item.name}</span>
                              <span className="text-[10px] text-white/40 block mt-0.5">Size: {item.size} | Qty: {item.quantity}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Actions */}
                      {ord.status !== 'Cancelled' && ord.status !== 'Delivered' && (
                        <div className="text-right">
                          <Link
                            to={`/cancel-order?orderId=${ord.orderId}`}
                            className="text-xs tracking-wider uppercase font-bold text-red-400 hover:text-red-500 underline transition-colors"
                          >
                            Cancel Shipment
                          </Link>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="glass-panel p-10 rounded-md text-center flex flex-col items-center">
                    <span className="text-3xl text-white/10 mb-2">∅</span>
                    <p className="text-white/40 text-xs">You have not completed any purchases yet.</p>
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: Saved Addresses */}
            {activeTab === 'addresses' && (
              <div className="glass-panel p-6 rounded-md">
                <h3 className="font-serif text-xl mb-6 border-b border-white/5 pb-3">Saved Destinations</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 border border-gold/20 bg-gold/5 rounded-md text-xs relative">
                    <span className="absolute top-4 right-4 bg-gold text-black text-[9px] tracking-widest uppercase font-bold py-0.5 px-2 rounded">
                      Default
                    </span>
                    <h4 className="font-semibold text-white mb-2">Primary Residence</h4>
                    <p className="text-white/70">Julian Vane</p>
                    <p className="text-white/70 mt-1">452 Luxury Heights Blvd, Suite 10A</p>
                    <p className="text-white/70">Beverly Hills, CA 90210</p>
                    <p className="text-white/70">United States</p>
                  </div>

                  <div className="p-5 border border-white/10 bg-white/2 hover:border-white/20 transition-all rounded-md text-xs flex flex-col items-center justify-center cursor-pointer border-dashed">
                    <span className="text-white/40 text-2xl font-light mb-1">+</span>
                    <span className="text-white/50 font-bold uppercase tracking-wider text-[10px]">Add New Address</span>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 4: Saved Payments */}
            {activeTab === 'payments' && (
              <div className="glass-panel p-6 rounded-md">
                <h3 className="font-serif text-xl mb-6 border-b border-white/5 pb-3">Billing Settings</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 border border-white/10 bg-white/2 rounded-md text-xs flex justify-between items-start">
                    <div>
                      <span className="text-[10px] text-white/40 font-mono block mb-2">CARD BRAND</span>
                      <h4 className="font-semibold text-white mb-1">Visa Signature Black</h4>
                      <p className="text-white/50 font-mono">•••• •••• •••• 8912</p>
                      <p className="text-white/40 mt-1">Expires: 08/29</p>
                    </div>
                    <span className="text-[9px] font-bold text-gold border border-gold/20 px-2 py-0.5 rounded">
                      ACTIVE
                    </span>
                  </div>

                  <div className="p-5 border border-white/10 bg-white/2 hover:border-white/20 transition-all rounded-md text-xs flex flex-col items-center justify-center cursor-pointer border-dashed">
                    <span className="text-white/40 text-2xl font-light mb-1">+</span>
                    <span className="text-white/50 font-bold uppercase tracking-wider text-[10px]">Add Credit / Debit Card</span>
                  </div>
                </div>
              </div>
            )}

          </main>
        </div>

      </div>
    </div>
  );
};

export default Profile;
