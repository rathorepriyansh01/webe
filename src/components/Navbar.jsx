import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, X, Menu, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { products } from '../data/products';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { getCartItemsCount } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();

  // Scroll tracking
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // States
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const searchInputRef = useRef(null);

  // Scroll Handler (hide on scroll down, show on scroll up)
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNavbar(false); // scrolling down
      } else {
        setShowNavbar(true); // scrolling up
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Focus search input when open
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  // Handle Search Input Changes
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      setFilteredProducts([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    
    // Generate suggestions based on matching keywords
    const keywords = ["blazer", "watch", "shoes", "sneakers", "wallet", "sunglasses", "perfume", "scarf", "linen", "cashmere", "duffle"];
    const matchedKeywords = keywords.filter(word => word.includes(query)).slice(0, 4);
    setSuggestions(matchedKeywords);

    // Filter products
    const matchedProducts = products.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    ).slice(0, 4);
    
    setFilteredProducts(matchedProducts);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleSuggestionClick = (keyword) => {
    setIsSearchOpen(false);
    navigate(`/shop?search=${encodeURIComponent(keyword)}`);
    setSearchQuery('');
  };

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-[100] transition-transform duration-300 h-20 flex items-center glass-nav ${
          showNavbar ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div className="max-w-7xl w-full mx-auto px-6 flex items-center justify-between">
          
          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white hover:text-gold transition-colors duration-300"
            aria-label="Toggle menu"
          >
            <Menu size={24} />
          </button>

          {/* Nav Links (Desktop) */}
          <div className="hidden md:flex items-center gap-8 text-[11px] tracking-[0.25em] uppercase text-white/70">
            <Link to="/shop" className="hover:text-gold transition-colors duration-300">Shop All</Link>
            <Link to="/shop?category=Clothing" className="hover:text-gold transition-colors duration-300">Clothing</Link>
            <Link to="/shop?category=Watches" className="hover:text-gold transition-colors duration-300">Watches</Link>
            <Link to="/shop?category=Bags" className="hover:text-gold transition-colors duration-300">Bags</Link>
          </div>

          {/* Logo */}
          <Link to="/" className="text-2xl font-serif tracking-[0.3em] font-semibold text-gold-gradient hover:opacity-90 transition-opacity">
            AURA
          </Link>

          {/* Right Side Icons */}
          <div className="flex items-center gap-6 text-white/80">
            {/* Search Toggle */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="hover:text-gold transition-colors duration-300"
              aria-label="Open search"
            >
              <Search size={20} />
            </button>

            {/* Wishlist Icon */}
            <Link to="/wishlist" className="relative hover:text-gold transition-colors duration-300" aria-label="Wishlist">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-gold text-black text-[9px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Icon */}
            <Link to="/cart" className="relative hover:text-gold transition-colors duration-300" aria-label="Shopping Cart">
              <ShoppingBag size={20} />
              {getCartItemsCount() > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-white text-black text-[9px] font-bold rounded-full flex items-center justify-center">
                  {getCartItemsCount()}
                </span>
              )}
            </Link>

            {/* Profile Icon */}
            <Link to="/profile" className="hover:text-gold transition-colors duration-300" aria-label="Profile Dashboard">
              <User size={20} />
            </Link>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-80 bg-black border-r border-white/10 z-[110] p-8 flex flex-col justify-between md:hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-12">
                  <span className="font-serif tracking-[0.2em] text-gold text-xl">AURA</span>
                  <button onClick={() => setIsMobileMenuOpen(false)} className="text-white hover:text-gold">
                    <X size={20} />
                  </button>
                </div>

                <div className="flex flex-col gap-6 text-sm tracking-[0.2em] uppercase text-white/80">
                  <Link to="/shop" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold transition-colors">Shop All</Link>
                  <Link to="/shop?category=Clothing" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold transition-colors">Clothing</Link>
                  <Link to="/shop?category=Sneakers" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold transition-colors">Sneakers</Link>
                  <Link to="/shop?category=Watches" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold transition-colors">Watches</Link>
                  <Link to="/shop?category=Perfumes" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-gold transition-colors">Perfumes</Link>
                </div>
              </div>

              <div className="border-t border-white/5 pt-6 text-[11px] tracking-wider text-white/40">
                <p>© 2026 AURA ATELIER. INC.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Advanced Full Screen Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-[200] overflow-y-auto"
          >
            <div className="max-w-4xl w-full mx-auto px-6 py-12 flex flex-col">
              
              {/* Search Header */}
              <div className="flex justify-between items-center mb-16">
                <span className="font-serif text-gold tracking-widest text-lg">SEARCH AURA</span>
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="w-10 h-10 flex items-center justify-center border border-white/10 hover:border-gold rounded-full text-white/60 hover:text-white transition-colors duration-300"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Form Input */}
              <form onSubmit={handleSearchSubmit} className="relative w-full border-b border-white/15 pb-4 mb-12">
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Enter keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-none text-white text-3xl font-serif focus:outline-none focus:ring-0 placeholder-white/20"
                />
                <button type="submit" className="absolute right-0 bottom-4 text-white hover:text-gold transition-colors">
                  <ArrowRight size={24} />
                </button>
              </form>

              {/* Search Suggestions & Trending */}
              <div className="grid md:grid-cols-3 gap-10">
                
                {/* Suggestions / Trending */}
                <div className="md:col-span-1">
                  <h4 className="text-[10px] tracking-[0.25em] text-white/40 uppercase mb-4">Trending Searches</h4>
                  <ul className="flex flex-col gap-3 text-sm text-white/70">
                    {["Velvet Blazer", "Gold Watch", "Linen T-Shirt", "Duffle Bag", "Sunglasses"].map((keyword, idx) => (
                      <li key={idx}>
                        <button
                          type="button"
                          onClick={() => handleSuggestionClick(keyword)}
                          className="hover:text-gold transition-colors duration-200 text-left"
                        >
                          {keyword}
                        </button>
                      </li>
                    ))}
                  </ul>

                  {suggestions.length > 0 && (
                    <div className="mt-8">
                      <h4 className="text-[10px] tracking-[0.25em] text-white/40 uppercase mb-4">Keyword Matches</h4>
                      <ul className="flex flex-col gap-3 text-sm text-white/70">
                        {suggestions.map((word, idx) => (
                          <li key={idx}>
                            <button
                              type="button"
                              onClick={() => handleSuggestionClick(word)}
                              className="hover:text-gold transition-colors duration-200 capitalize text-left"
                            >
                              {word}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Popular / Searched Products */}
                <div className="md:col-span-2">
                  <h4 className="text-[10px] tracking-[0.25em] text-white/40 uppercase mb-4">
                    {searchQuery ? 'Matching Products' : 'Popular Products'}
                  </h4>

                  <div className="grid grid-cols-2 gap-4">
                    {(searchQuery ? filteredProducts : products.slice(0, 4)).map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        onClick={() => {
                          setIsSearchOpen(false);
                          setSearchQuery('');
                        }}
                        className="flex gap-4 p-3 bg-white/3 border border-white/5 rounded-md hover:border-gold/40 transition-colors"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-16 h-20 object-cover object-center rounded-sm bg-black"
                        />
                        <div className="flex flex-col justify-center text-left">
                          <span className="text-[9px] uppercase tracking-widest text-white/40">{product.category}</span>
                          <span className="text-sm font-medium line-clamp-1 text-white">{product.name}</span>
                          <span className="text-xs text-gold font-mono mt-1">${product.price}</span>
                        </div>
                      </Link>
                    ))}

                    {searchQuery && filteredProducts.length === 0 && (
                      <p className="text-sm text-white/40 col-span-2 py-4">No matching products found.</p>
                    )}
                  </div>
                </div>

              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
