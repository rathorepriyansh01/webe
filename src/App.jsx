import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// Components
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { LoadingScreen } from "./components/LoadingScreen";

// Pages
import { Home } from "./pages/Home";
import { Shop } from "./pages/Shop";
import { ProductDetails } from "./pages/ProductDetails";
import { Cart } from "./pages/Cart";
import { Wishlist } from "./pages/Wishlist";
import { Checkout } from "./pages/Checkout";
import { OrderSuccess } from "./pages/OrderSuccess";
import { OrderCancel } from "./pages/OrderCancel";
import { Profile } from "./pages/Profile";

// Scroll Restoration Helper Component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
};

// Route Transition Wrapper
const PageTransition = ({ children }) => {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
      className="flex flex-col min-h-screen"
    >
      {children}
    </motion.div>
  );
};

function AppContent({ isLoading }) {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white relative">
      {/* Scroll Restorer */}
      <ScrollToTop />

      {/* Persistent Sticky Navbar */}
      <Navbar />

      {/* Page Content area with scroll reveals and padding */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {!isLoading && (
            <Routes>
              <Route path="/" element={<PageTransition><Home /></PageTransition>} />
              <Route path="/shop" element={<PageTransition><Shop /></PageTransition>} />
              <Route path="/product/:id" element={<PageTransition><ProductDetails /></PageTransition>} />
              <Route path="/cart" element={<PageTransition><Cart /></PageTransition>} />
              <Route path="/wishlist" element={<PageTransition><Wishlist /></PageTransition>} />
              <Route path="/checkout" element={<PageTransition><Checkout /></PageTransition>} />
              <Route path="/success" element={<PageTransition><OrderSuccess /></PageTransition>} />
              <Route path="/cancel" element={<PageTransition><OrderCancel /></PageTransition>} />
              <Route path="/profile" element={<PageTransition><Profile /></PageTransition>} />
            </Routes>
          )}
        </AnimatePresence>
      </main>

      {/* Persistent Footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <Router>
      {/* Brand Loading Intro */}
      <LoadingScreen isLoading={isLoading} onFinished={() => setIsLoading(false)} />
      
      {/* Main App Container */}
      <AppContent isLoading={isLoading} />
    </Router>
  );
}
