import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Context Providers
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

// Global Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ScreenLoader } from './components/Loader';

// Pages
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import OrderCancel from './pages/OrderCancel';
import Profile from './pages/Profile';

// Helper Component: Scroll to Top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Layout Wrapper
const AppContent = () => {
  const [siteInitialized, setSiteInitialized] = useState(() => {
    const sessionVal = sessionStorage.getItem('aura_site_loaded');
    return sessionVal === 'true';
  });

  return (
    <>
      <AnimatePresence mode="wait">
        {!siteInitialized && (
          <ScreenLoader
            onComplete={() => {
              setSiteInitialized(true);
              sessionStorage.setItem('aura_site_loaded', 'true');
            }}
          />
        )}
      </AnimatePresence>

      {siteInitialized && (
        <div className="flex flex-col min-h-screen bg-black text-white relative">
          <ScrollToTop />
          <Navbar />
          
          {/* Main App Page Viewport */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/success" element={<OrderSuccess />} />
              <Route path="/cancel-order" element={<OrderCancel />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>

          <Footer />
        </div>
      )}
    </>
  );
};

function App() {
  return (
    <Router>
      <CartProvider>
        <WishlistProvider>
          <AppContent />
        </WishlistProvider>
      </CartProvider>
    </Router>
  );
}

export default App;
