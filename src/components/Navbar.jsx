import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Heart, ShoppingBag, User, X, ArrowRight } from "lucide-react";
import { useShop } from "../context/ShopContext";

export const Navbar = () => {
  const { cart, wishlist, searchQuery, setSearchQuery, searchSuggestions, trendingSearches, products } = useShop();
  const [showSearch, setShowSearch] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const navigate = useNavigate();
  const location = useLocation();

  // Total cart items count
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  // Scroll visibility logic: Hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsVisible(false); // Scrolling down
      } else {
        setIsVisible(true);  // Scrolling up
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Close search/profile on page change
  useEffect(() => {
    setShowSearch(false);
    setShowProfileDropdown(false);
  }, [location]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSearch(false);
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleSuggestionClick = (query) => {
    setSearchQuery(query);
    setShowSearch(false);
    navigate(`/shop?search=${encodeURIComponent(query)}`);
  };

  // Filter products for instant search preview (max 4 results)
  const filteredPreview = searchQuery.trim()
    ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 4)
    : [];

  return (
    <>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -90 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed top-0 left-0 right-0 z-[100] h-20 glass-panel flex items-center justify-between px-6 md:px-12 border-b border-white/[0.05]"
      >
        {/* Navigation Categories - Left */}
        <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.2em] text-white/70">
          <Link to="/shop?category=Clothing" className="hover:text-luxury-gold transition-colors duration-200">Clothing</Link>
          <Link to="/shop?category=Sneakers" className="hover:text-luxury-gold transition-colors duration-200">Footwear</Link>
          <Link to="/shop?category=Watches" className="hover:text-luxury-gold transition-colors duration-200">Watches</Link>
          <Link to="/shop?category=Accessories" className="hover:text-luxury-gold transition-colors duration-200">Accessories</Link>
        </nav>

        {/* Logo - Center */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <Link to="/" className="flex flex-col items-center">
            <span className="font-display font-light text-2xl tracking-[0.4em] text-white uppercase pl-[0.4em] hover:text-luxury-gold transition-colors duration-300">
              Aurum
            </span>
          </Link>
        </div>

        {/* Action Icons - Right */}
        <div className="flex items-center gap-4 md:gap-6 ml-auto lg:ml-0">
          {/* Search Button */}
          <button
            onClick={() => setShowSearch(true)}
            className="text-white/80 hover:text-luxury-gold transition-colors duration-200 p-2"
            aria-label="Open search drawer"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              className="text-white/80 hover:text-luxury-gold transition-colors duration-200 p-2 flex items-center"
              aria-label="User profile options"
            >
              <User className="w-5 h-5" />
            </button>

            {/* Profile Dropdown */}
            <AnimatePresence>
              {showProfileDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-3 w-56 bg-black/95 border border-white/10 rounded-sm py-2 px-1 backdrop-blur-xl z-[110]"
                >
                  <div className="px-4 py-2 border-b border-white/10 mb-2">
                    <p className="text-xs text-white/50">Signed in as</p>
                    <p className="text-xs font-semibold text-white truncate">Julian Vance</p>
                  </div>
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-xs text-white/70 hover:text-luxury-gold hover:bg-white/5 rounded-sm transition-all duration-200"
                  >
                    My Dashboard
                  </Link>
                  <Link
                    to="/profile#orders"
                    className="block px-4 py-2 text-xs text-white/70 hover:text-luxury-gold hover:bg-white/5 rounded-sm transition-all duration-200"
                  >
                    Order History
                  </Link>
                  <Link
                    to="/wishlist"
                    className="block px-4 py-2 text-xs text-white/70 hover:text-luxury-gold hover:bg-white/5 rounded-sm transition-all duration-200"
                  >
                    Wishlist ({wishlistCount})
                  </Link>
                  <hr className="border-white/10 my-2" />
                  <button
                    onClick={() => {
                      alert("Simulated logout");
                      setShowProfileDropdown(false);
                    }}
                    className="w-full text-left px-4 py-2 text-xs text-red-400 hover:bg-white/5 rounded-sm transition-all duration-200"
                  >
                    Sign Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Wishlist Button */}
          <Link
            to="/wishlist"
            className="text-white/80 hover:text-luxury-gold transition-colors duration-200 p-2 relative"
            aria-label={`View wishlist, ${wishlistCount} items`}
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-luxury-gold text-black font-sans font-bold text-[9px] rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart Button */}
          <Link
            to="/cart"
            className="text-white/80 hover:text-luxury-gold transition-colors duration-200 p-2 relative"
            aria-label={`View shopping cart, ${cartCount} items`}
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-white text-black font-sans font-bold text-[9px] rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </motion.header>

      {/* Full-overlay Advanced Search Drawer */}
      <AnimatePresence>
        {showSearch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/95 z-[200] backdrop-blur-xl flex flex-col pt-24 px-6 md:px-24"
          >
            <div className="max-w-4xl mx-auto w-full">
              {/* Close Button */}
              <button
                onClick={() => {
                  setShowSearch(false);
                  setSearchQuery("");
                }}
                className="absolute top-6 right-6 md:right-12 text-white/60 hover:text-white transition-colors duration-200 p-2 border border-white/10 rounded-full hover:bg-white/5"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Form Input */}
              <form onSubmit={handleSearchSubmit} className="relative border-b border-white/10 pb-4 flex items-center">
                <Search className="w-6 h-6 text-luxury-gold mr-4" />
                <input
                  type="text"
                  autoFocus
                  placeholder="SEARCH THE ATELIER..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-none text-white text-xl md:text-3xl font-display font-light uppercase tracking-wider focus:outline-none placeholder:text-white/20 pl-0"
                />
              </form>

              {/* Suggestions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
                {/* Trending and Suggestions */}
                <div className="space-y-8">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold mb-3 font-sans font-semibold">
                      Trending Searches
                    </h4>
                    <div className="flex flex-col gap-2.5">
                      {trendingSearches.map((term) => (
                        <button
                          key={term}
                          onClick={() => handleSuggestionClick(term)}
                          className="text-left text-sm text-white/60 hover:text-white hover:underline transition-all duration-200 flex items-center justify-between group"
                        >
                          <span>{term}</span>
                          <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-luxury-gold" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold mb-3 font-sans font-semibold">
                      Popular Collections
                    </h4>
                    <div className="flex flex-wrap gap-2.5">
                      {searchSuggestions.map((term) => (
                        <button
                          key={term}
                          onClick={() => handleSuggestionClick(term)}
                          className="bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 text-xs text-white/80 rounded-sm transition-all duration-200"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Instant Products Preview */}
                <div>
                  <h4 className="text-[10px] uppercase tracking-[0.25em] text-luxury-gold mb-4 font-sans font-semibold">
                    Matching Creations ({filteredPreview.length})
                  </h4>
                  {searchQuery.trim() ? (
                    filteredPreview.length > 0 ? (
                      <div className="space-y-4">
                        {filteredPreview.map((prod) => (
                          <Link
                            key={prod.id}
                            to={`/product/${prod.id}`}
                            onClick={() => setShowSearch(false)}
                            className="flex gap-4 p-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-sm transition-all duration-300 group"
                          >
                            <img
                              src={prod.images[0]}
                              alt={prod.name}
                              className="w-14 h-18 object-cover rounded-sm border border-white/10 group-hover:scale-105 transition-transform"
                            />
                            <div className="flex flex-col justify-center">
                              <span className="text-[9px] uppercase tracking-wider text-luxury-gold font-sans">{prod.category}</span>
                              <span className="text-xs font-semibold text-white group-hover:text-luxury-gold transition-colors">{prod.name}</span>
                              <span className="text-xs text-white/50 mt-1">${prod.price}</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-white/40 italic">No exact matches found. Press Enter to search catalog.</p>
                    )
                  ) : (
                    <p className="text-sm text-white/30 italic">Type a keyword to see instant collections...</p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
