import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SlidersHorizontal, ArrowUpDown, X, Star } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';

const Shop = () => {
  const location = useLocation();

  // Parse URL search params
  const getSearchParams = () => {
    const params = new URLSearchParams(location.search);
    return {
      category: params.get('category') || '',
      search: params.get('search') || '',
    };
  };

  // State Management
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [selectedCategory, setSelectedCategory] = useState(getSearchParams().category);
  const [searchQuery, setSearchQuery] = useState(getSearchParams().search);
  const [priceRange, setPriceRange] = useState(1500);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('featured');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Sync category & search from URL parameters
  useEffect(() => {
    const params = getSearchParams();
    setSelectedCategory(params.category);
    setSearchQuery(params.search);
  }, [location.search]);

  // Categories list
  const categories = ["All", "Clothing", "Sneakers", "Watches", "Wallets", "Perfumes", "Sunglasses", "Bags", "Accessories", "Jackets", "Shoes", "T-Shirts", "Hoodies"];

  // Apply filters and sorting
  useEffect(() => {
    let result = [...products];

    // Category Filter
    if (selectedCategory && selectedCategory !== 'All') {
      result = result.filter(product => product.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Search Query Filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
    }

    // Price Filter
    result = result.filter(product => {
      const discountPrice = product.price * (1 - (product.discount || 0) / 100);
      return discountPrice <= priceRange;
    });

    // Rating Filter
    if (minRating > 0) {
      result = result.filter(product => product.rating >= minRating);
    }

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => {
        const pA = a.price * (1 - (a.discount || 0) / 100);
        const pB = b.price * (1 - (b.discount || 0) / 100);
        return pA - pB;
      });
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => {
        const pA = a.price * (1 - (a.discount || 0) / 100);
        const pB = b.price * (1 - (b.discount || 0) / 100);
        return pB - pA;
      });
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'discount') {
      result.sort((a, b) => (b.discount || 0) - (a.discount || 0));
    }

    setFilteredProducts(result);
  }, [selectedCategory, searchQuery, priceRange, minRating, sortBy]);

  const handleClearFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setPriceRange(1500);
    setMinRating(0);
    setSortBy('featured');
  };

  // Staggered Container for Grid
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  return (
    <div className="bg-black text-white min-h-screen pt-32 pb-24 px-6 md:px-12 lg:px-20 w-full max-w-[1780px] mx-auto">
      
      {/* 1. Header Area with dynamic counts */}
      <div className="text-left mb-16 border-b border-white/10 pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div>
          <span className="text-gold tracking-[0.4em] text-xs font-black uppercase mb-3 block">
            Atelier Archives
          </span>
          <h1 className="font-serif text-5xl md:text-8xl tracking-tight text-white mb-4 leading-none">
            Browse Catalogue
          </h1>
          <p className="text-base text-white/50 tracking-wider">
            Showing <span className="text-gold font-bold">{filteredProducts.length}</span> curated luxury creations
          </p>
        </div>

        {/* Toolbar (Mobile Controls / Desktop Sort) */}
        <div className="flex flex-wrap items-center gap-4 bg-[#0c0c0e] border border-white/10 p-5 rounded-md w-full lg:w-auto shadow-xl">
          <div className="flex items-center gap-2.5 text-xs text-white/70 tracking-widest uppercase font-bold">
            <ArrowUpDown size={14} className="text-gold" />
            <span>Sort By</span>
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-black border border-white/20 text-xs text-white px-4 py-3 rounded-sm focus:outline-none focus:border-gold cursor-pointer font-bold tracking-widest uppercase"
            aria-label="Sort product catalog"
          >
            <option value="featured">Featured Collection</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="discount">Biggest Savings</option>
          </select>
        </div>
      </div>

      {/* 2. Main Shop Area Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
        
        {/* Sidebar Filters - Desktop (1 col) */}
        <aside className="hidden lg:flex flex-col gap-10 text-left border-r border-white/10 pr-10 sticky top-28">
          
          {/* Categories Filter Widget */}
          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-white font-extrabold mb-6 border-b border-white/10 pb-3">Collections</h3>
            <ul className="flex flex-col gap-4 text-sm text-white/60 font-bold tracking-wider uppercase">
              {categories.map((cat, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => setSelectedCategory(cat)}
                    className={`hover:text-gold transition-all duration-300 block w-full text-left ${
                      selectedCategory === cat || (cat === 'All' && !selectedCategory) ? 'text-gold font-extrabold border-l-2 border-gold pl-4' : 'pl-0 hover:pl-2'
                    }`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Price Range Filter Widget */}
          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-white font-extrabold mb-6 border-b border-white/10 pb-3">Price Range</h3>
            <input
              type="range"
              min="50"
              max="1500"
              step="50"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-gold bg-white/10 rounded-lg cursor-pointer h-2 mb-4"
              aria-label="Max price range selector"
            />
            <div className="flex justify-between text-xs text-white/60 font-mono">
              <span>$50</span>
              <span>Max: <strong className="text-gold text-sm font-bold">${priceRange}</strong></span>
            </div>
          </div>

          {/* Client Rating Filter Widget */}
          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-white font-extrabold mb-6 border-b border-white/10 pb-3">Client Rating</h3>
            <div className="flex flex-col gap-3.5">
              {[4.8, 4.5, 4.0].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setMinRating(minRating === rating ? 0 : rating)}
                  className={`flex items-center gap-2.5 text-xs hover:text-gold transition-all duration-300 ${
                    minRating === rating ? 'text-gold font-extrabold pl-3' : 'text-white/60 pl-0'
                  }`}
                >
                  <div className="flex text-gold">
                    <Star size={14} className="fill-gold" />
                  </div>
                  <span className="tracking-widest uppercase font-bold">{rating} Stars & Up</span>
                </button>
              ))}
            </div>
          </div>

          {/* Clear Filters Widget */}
          <button
            onClick={handleClearFilters}
            className="w-full border border-gold/30 hover:border-gold text-gold hover:bg-gold hover:text-black font-extrabold uppercase tracking-widest text-xs py-4 rounded-sm transition-all duration-300 shadow-md"
          >
            Reset All Filters
          </button>
        </aside>

        {/* Mobile Toolbar Toggle */}
        <div className="lg:hidden flex items-center justify-between bg-charcoal/30 border border-white/10 p-5 rounded-md w-full mb-8 shadow-xl">
          <button
            onClick={() => setIsMobileFiltersOpen(true)}
            className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-bold text-white hover:text-gold"
          >
            <SlidersHorizontal size={14} className="text-gold" />
            Adjust Filters
          </button>
          {selectedCategory && (
            <span className="text-[10px] tracking-wider uppercase text-gold font-bold">
              Filter: {selectedCategory}
            </span>
          )}
        </div>

        {/* Product Grid Panel (Lg Screen: 4 cols) */}
        <main className="lg:col-span-4">
          <AnimatePresence mode="popLayout">
            {filteredProducts.length > 0 ? (
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8 lg:gap-10"
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-40 text-center"
              >
                <span className="text-6xl text-white/10 mb-6 font-light">∅</span>
                <h3 className="font-serif text-2xl mb-3 text-white">No Collection Match</h3>
                <p className="text-white/40 text-sm max-w-sm leading-relaxed mb-8">We could not find matching luxury products. Adjust your filters or reset tags.</p>
                <button
                  onClick={handleClearFilters}
                  className="border-b border-gold text-gold hover:text-white hover:border-white transition-colors pb-1 text-xs tracking-wider uppercase font-bold"
                >
                  Clear All Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

      </div>

      {/* Mobile Filters Sliding Drawer */}
      <AnimatePresence>
        {isMobileFiltersOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-y-0 right-0 w-80 bg-black border-l border-white/10 z-[200] p-6 overflow-y-auto flex flex-col lg:hidden text-left"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-8">
              <span className="font-serif text-white tracking-widest text-lg">FILTER BY</span>
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="text-white hover:text-gold"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex flex-col gap-8">
              {/* Category */}
              <div>
                <h4 className="text-[10px] tracking-[0.25em] uppercase text-white/40 font-bold mb-4">Collections</h4>
                <ul className="flex flex-col gap-3.5 text-xs text-white/70">
                  {categories.map((cat, idx) => (
                    <li key={idx}>
                      <button
                        onClick={() => {
                          setSelectedCategory(cat);
                          setIsMobileFiltersOpen(false);
                        }}
                        className={`hover:text-gold transition-colors block w-full text-left uppercase ${
                          selectedCategory === cat || (cat === 'All' && !selectedCategory) ? 'text-gold font-bold' : ''
                        }`}
                      >
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price */}
              <div className="border-t border-white/10 pt-6">
                <h4 className="text-[10px] tracking-[0.25em] uppercase text-white/40 font-bold mb-4">Max Price</h4>
                <input
                  type="range"
                  min="50"
                  max="1500"
                  step="50"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-gold bg-white/10 rounded-lg cursor-pointer h-1.5 mb-2"
                  aria-label="Mobile max price range selector"
                />
                <div className="flex justify-between text-xs text-white/60 font-mono">
                  <span>$50</span>
                  <span className="text-gold font-bold">${priceRange}</span>
                </div>
              </div>

              {/* Rating */}
              <div className="border-t border-white/10 pt-6">
                <h4 className="text-[10px] tracking-[0.25em] uppercase text-white/40 font-bold mb-4">Client Rating</h4>
                <div className="flex flex-col gap-2.5">
                  {[4.8, 4.5, 4.0].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => {
                        setMinRating(minRating === rating ? 0 : rating);
                        setIsMobileFiltersOpen(false);
                      }}
                      className={`flex items-center gap-2 text-xs hover:text-gold transition-colors ${
                        minRating === rating ? 'text-gold font-semibold' : 'text-white/60'
                      }`}
                    >
                      <div className="flex text-gold">
                        <Star size={12} className="fill-gold" />
                      </div>
                      <span>{rating} Stars & Up</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear */}
              <button
                onClick={() => {
                  handleClearFilters();
                  setIsMobileFiltersOpen(false);
                }}
                className="mt-4 w-full border border-gold/30 hover:border-gold text-gold hover:bg-gold hover:text-black font-bold uppercase tracking-wider text-[10px] py-4 rounded-sm transition-colors text-center"
              >
                Reset Filters
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Shop;
