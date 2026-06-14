import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, Search, X, Star, ChevronDown, LayoutGrid, Sparkles } from "lucide-react";
import { useShop } from "../context/ShopContext";
import { ProductCard } from "../components/ProductCard";
import { ProductGridSkeleton } from "../components/SkeletonLoader";

export const Shop = () => {
  const { products } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter & Search states
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Collapsible sidebar sections (open by default)
  const [openSections, setOpenSections] = useState({
    search: true,
    categories: true,
    price: true,
    rating: true
  });

  const toggleSection = (key) => {
    setOpenSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Available categories
  const categoriesList = [
    "Clothing", "Jackets", "Hoodies", "T-Shirts",
    "Shoes", "Sneakers", "Watches", "Wallets",
    "Perfumes", "Sunglasses", "Bags", "Accessories"
  ];

  // Parse initial query params
  useEffect(() => {
    const catQuery = searchParams.get("category");
    const searchQ = searchParams.get("search");

    if (catQuery) {
      setSelectedCategories([catQuery]);
    } else {
      setSelectedCategories([]);
    }

    if (searchQ) {
      setSearchQuery(searchQ);
    } else {
      setSearchQuery("");
    }

    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, [searchParams]);

  // Handle category checkbox toggle
  const handleCategoryToggle = (category) => {
    setSelectedCategories(prev => {
      const next = prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category];

      if (next.length === 1) {
        setSearchParams({ category: next[0] });
      } else {
        const params = {};
        if (searchQuery) params.search = searchQuery;
        setSearchParams(params);
      }
      return next;
    });
  };

  // Reset all filters
  const resetFilters = () => {
    setSelectedCategories([]);
    setMaxPrice(2000);
    setMinRating(0);
    setSortBy("featured");
    setSearchQuery("");
    setSearchParams({});
  };

  // Active filter count
  const activeFilterCount =
    selectedCategories.length +
    (maxPrice < 2000 ? 1 : 0) +
    (minRating > 0 ? 1 : 0) +
    (searchQuery.trim() !== "" ? 1 : 0);

  // Filter products
  const filteredProducts = products.filter(prod => {
    const matchesSearch = searchQuery.trim() === "" ||
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategories.length === 0 ||
      selectedCategories.includes(prod.category);

    const activePrice = prod.discount
      ? prod.price - (prod.price * prod.discount) / 100
      : prod.price;
    const matchesPrice = activePrice <= maxPrice;

    const matchesRating = prod.rating >= minRating;

    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const aPrice = a.discount ? a.price - (a.price * a.discount) / 100 : a.price;
    const bPrice = b.discount ? b.price - (b.price * b.discount) / 100 : b.price;

    if (sortBy === "price-asc") return aPrice - bPrice;
    if (sortBy === "price-desc") return bPrice - aPrice;
    if (sortBy === "rating-desc") return b.rating - a.rating;
    return 0;
  });

  // Reusable Sidebar Filter Section with collapse
  const FilterSection = ({ id, title, children }) => (
    <div className="border-b border-white/[0.06] pb-6">
      <button
        onClick={() => toggleSection(id)}
        className="flex items-center justify-between w-full mb-4 group"
      >
        <h3 className="text-sm uppercase tracking-[0.2em] font-semibold text-white/90 font-sans group-hover:text-luxury-gold transition-colors">
          {title}
        </h3>
        <ChevronDown className={`w-4 h-4 text-white/40 transition-transform duration-300 ${openSections[id] ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {openSections[id] && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div className="pt-24 pb-24 flex flex-col min-h-screen">

      {/* ════════════════════════════════════════════
          HERO BANNER — Full-bleed Shop Header
         ════════════════════════════════════════════ */}
      <section className="relative w-full py-16 md:py-24 px-8 md:px-16 overflow-hidden mb-8">
        {/* Decorative radial background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_#1a170e_0%,_#000_70%)] opacity-60 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#D4AF37_0.5px,transparent_0.5px)] [background-size:32px_32px] opacity-[0.02] pointer-events-none" />

        <div className="relative max-w-[1800px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2.5 mb-4"
            >
              <Sparkles className="w-4 h-4 text-luxury-gold" />
              <span className="text-xs text-luxury-gold uppercase tracking-[0.3em] font-sans font-bold">
                Atelier Catalog
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-display font-light uppercase tracking-[0.15em] text-white"
            >
              Collections
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm md:text-base text-white/40 font-sans mt-3 max-w-lg tracking-wide"
            >
              Explore our complete catalog of luxury creations. Each piece is carefully designed and curated for the discerning collector.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-3 text-sm text-white/50 font-sans"
          >
            <LayoutGrid className="w-4 h-4 text-luxury-gold" />
            <span>
              Showing <strong className="text-white">{sortedProducts.length}</strong> of {products.length} designs
            </span>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          MAIN CONTENT AREA — Sidebar + Product Grid
         ════════════════════════════════════════════ */}
      <div className="max-w-[1800px] mx-auto w-full px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] xl:grid-cols-[300px_1fr] gap-10 xl:gap-14">

          {/* ── DESKTOP SIDEBAR FILTERS ── */}
          <aside className="hidden lg:flex flex-col gap-6 sticky top-28 self-start max-h-[calc(100vh-8rem)] overflow-y-auto no-scrollbar pr-2">

            {/* Active Filters Banner */}
            {activeFilterCount > 0 && (
              <div className="flex items-center justify-between bg-luxury-gold/5 border border-luxury-gold/15 px-4 py-3 rounded-md">
                <span className="text-xs font-sans font-semibold text-luxury-gold uppercase tracking-wider">
                  {activeFilterCount} Active Filter{activeFilterCount > 1 ? "s" : ""}
                </span>
                <button
                  onClick={resetFilters}
                  className="text-[11px] text-white/50 hover:text-white font-sans uppercase tracking-wider hover:underline transition-colors"
                >
                  Clear All
                </button>
              </div>
            )}

            {/* Search Filter */}
            <FilterSection id="search" title="Search">
              <div className="relative flex items-center">
                <input
                  type="text"
                  placeholder="Search by name, category..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="bg-white/[0.04] border border-white/10 w-full py-3 pl-4 pr-11 text-sm text-white/90 tracking-wide focus:outline-none focus:border-luxury-gold/60 focus:bg-white/[0.06] font-sans rounded-sm transition-all duration-300"
                />
                <Search className="absolute right-3.5 w-4 h-4 text-white/30" />
              </div>
            </FilterSection>

            {/* Categories Filter */}
            <FilterSection id="categories" title="Categories">
              <div className="space-y-1 font-sans">
                {categoriesList.map(cat => {
                  const count = products.filter(p => p.category === cat).length;
                  const isActive = selectedCategories.includes(cat);
                  return (
                    <button
                      key={cat}
                      onClick={() => handleCategoryToggle(cat)}
                      className={`w-full flex items-center justify-between py-2 px-3 rounded-sm text-sm transition-all duration-200 ${
                        isActive
                          ? "bg-luxury-gold/10 text-luxury-gold font-semibold border border-luxury-gold/20"
                          : "text-white/60 hover:text-white hover:bg-white/[0.03] border border-transparent"
                      }`}
                    >
                      <span>{cat}</span>
                      <span className={`text-[10px] ${isActive ? "text-luxury-gold/70" : "text-white/25"}`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </FilterSection>

            {/* Price Range Filter */}
            <FilterSection id="price" title="Price Range">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/50 font-sans">Up to</span>
                  <span className="text-lg font-bold text-white font-sans">${maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="2000"
                  step="50"
                  value={maxPrice}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-luxury-gold bg-white/10 h-1.5 rounded-full cursor-pointer focus:outline-none"
                />
                <div className="flex justify-between text-[11px] text-white/30 font-sans">
                  <span>$100</span>
                  <span>$2,000</span>
                </div>
              </div>
            </FilterSection>

            {/* Rating Filter */}
            <FilterSection id="rating" title="Minimum Rating">
              <div className="flex flex-col gap-2">
                {[4, 4.5, 4.8].map(starVal => (
                  <button
                    key={starVal}
                    onClick={() => setMinRating(minRating === starVal ? 0 : starVal)}
                    className={`flex items-center justify-between border px-4 py-2.5 text-sm font-sans rounded-sm transition-all duration-200 ${
                      minRating === starVal
                        ? "border-luxury-gold text-luxury-gold bg-luxury-gold/5 font-semibold"
                        : "border-white/[0.06] text-white/50 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < Math.round(starVal) ? "fill-luxury-gold text-luxury-gold" : "text-white/15"
                            }`}
                          />
                        ))}
                      </div>
                      <span>{starVal}+</span>
                    </div>
                  </button>
                ))}
              </div>
            </FilterSection>

            {/* Reset All Button */}
            <button
              onClick={resetFilters}
              className="w-full py-3.5 border border-white/10 text-white/50 text-sm tracking-widest uppercase hover:text-white hover:border-white/30 transition-all font-sans rounded-sm mt-2"
            >
              Reset All Filters
            </button>
          </aside>

          {/* ── MAIN PRODUCTS AREA ── */}
          <main className="flex flex-col gap-8">

            {/* Top Control Bar */}
            <div className="flex flex-wrap justify-between items-center gap-4 bg-white/[0.02] border border-white/[0.06] px-5 py-4 rounded-md backdrop-blur-sm">
              {/* Mobile Filter Trigger */}
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden flex items-center gap-2.5 border border-white/15 px-5 py-3 text-sm text-white/80 hover:text-white hover:border-white/30 uppercase font-sans tracking-wider rounded-sm transition-all"
              >
                <SlidersHorizontal className="w-4.5 h-4.5 text-luxury-gold" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="ml-1 bg-luxury-gold text-black text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              {/* Active Filter Pills (desktop) */}
              <div className="hidden lg:flex items-center gap-2 flex-wrap">
                {selectedCategories.map(cat => (
                  <span
                    key={cat}
                    className="flex items-center gap-1.5 bg-luxury-gold/10 border border-luxury-gold/20 text-luxury-gold text-xs font-sans px-3 py-1.5 rounded-full"
                  >
                    {cat}
                    <button onClick={() => handleCategoryToggle(cat)} className="hover:text-white transition-colors">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                {searchQuery.trim() && (
                  <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 text-white/70 text-xs font-sans px-3 py-1.5 rounded-full">
                    "{searchQuery}"
                    <button onClick={() => setSearchQuery("")} className="hover:text-white transition-colors">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>

              {/* Sort Selector */}
              <div className="flex items-center gap-3 ml-auto text-sm font-sans">
                <span className="text-white/40 uppercase tracking-wider text-xs hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="bg-black/80 border border-white/10 text-sm text-white/90 focus:outline-none focus:border-luxury-gold py-2 px-4 rounded-sm font-sans cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low → High</option>
                  <option value="price-desc">Price: High → Low</option>
                  <option value="rating-desc">Top Rated</option>
                </select>
              </div>
            </div>

            {/* ── PRODUCT GRID ── */}
            {isLoading ? (
              <ProductGridSkeleton count={8} />
            ) : sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-6 xl:gap-8">
                {sortedProducts.map((prod, i) => (
                  <ProductCard key={prod.id} product={prod} index={i} />
                ))}
              </div>
            ) : (
              /* Empty State */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-28 text-center border border-dashed border-white/10 rounded-lg"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                  <X className="w-8 h-8 text-white/20" />
                </div>
                <h3 className="text-2xl font-display uppercase tracking-widest text-white mb-3">
                  No Creations Found
                </h3>
                <p className="text-sm text-white/40 font-sans max-w-md leading-relaxed mb-8">
                  We couldn't find any designs matching your selected criteria. Try adjusting your filters or search terms to explore more.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-8 py-3.5 bg-white text-black text-sm font-sans tracking-widest uppercase hover:bg-luxury-gold transition-colors font-semibold rounded-sm shadow-lg"
                >
                  Reset Catalog
                </button>
              </motion.div>
            )}
          </main>
        </div>
      </div>

      {/* ════════════════════════════════════════════
          MOBILE FILTERS DRAWER
         ════════════════════════════════════════════ */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-[150] flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            {/* Drawer Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              className="relative w-[340px] max-w-[90vw] h-full bg-[#080808] border-l border-white/10 flex flex-col z-10"
            >
              {/* Drawer Header */}
              <div className="flex justify-between items-center border-b border-white/10 p-6">
                <h3 className="text-lg font-display uppercase tracking-widest text-white">Filters</h3>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="text-white/50 hover:text-white p-1.5 border border-white/10 rounded-full hover:bg-white/5 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="flex-grow overflow-y-auto p-6 space-y-6 no-scrollbar">

                {/* Search */}
                <div className="flex flex-col space-y-2">
                  <label className="text-xs uppercase text-white/50 tracking-[0.15em] font-semibold font-sans">Search</label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      placeholder="Keywords..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="bg-white/[0.04] border border-white/10 w-full py-3 pl-4 pr-11 text-sm text-white focus:outline-none focus:border-luxury-gold font-sans rounded-sm"
                    />
                    <Search className="absolute right-3 w-4 h-4 text-white/30" />
                  </div>
                </div>

                {/* Categories */}
                <div className="flex flex-col space-y-2">
                  <label className="text-xs uppercase text-white/50 tracking-[0.15em] font-semibold font-sans">Categories</label>
                  <div className="space-y-1.5 max-h-56 overflow-y-auto no-scrollbar">
                    {categoriesList.map(cat => {
                      const isActive = selectedCategories.includes(cat);
                      return (
                        <button
                          key={cat}
                          onClick={() => handleCategoryToggle(cat)}
                          className={`w-full text-left flex items-center justify-between py-2.5 px-3 rounded-sm text-sm transition-all ${
                            isActive
                              ? "bg-luxury-gold/10 text-luxury-gold font-semibold border border-luxury-gold/20"
                              : "text-white/60 hover:text-white hover:bg-white/[0.03] border border-transparent"
                          }`}
                        >
                          <span>{cat}</span>
                          {isActive && <span className="text-luxury-gold text-xs">✓</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Price */}
                <div className="flex flex-col space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-xs uppercase text-white/50 tracking-[0.15em] font-semibold font-sans">Max Price</label>
                    <span className="text-base font-bold text-white font-sans">${maxPrice}</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="2000"
                    step="50"
                    value={maxPrice}
                    onChange={e => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-luxury-gold bg-white/10 h-1.5 rounded-full cursor-pointer focus:outline-none"
                  />
                </div>

                {/* Rating */}
                <div className="flex flex-col space-y-2">
                  <label className="text-xs uppercase text-white/50 tracking-[0.15em] font-semibold font-sans">Min Rating</label>
                  <div className="flex gap-2">
                    {[4, 4.5, 4.8].map(starVal => (
                      <button
                        key={starVal}
                        onClick={() => setMinRating(minRating === starVal ? 0 : starVal)}
                        className={`flex-1 flex items-center justify-center gap-1 border py-2.5 text-sm rounded-sm transition-all ${
                          minRating === starVal
                            ? "border-luxury-gold text-luxury-gold bg-luxury-gold/5 font-semibold"
                            : "border-white/10 text-white/50"
                        }`}
                      >
                        {starVal}★
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="flex gap-4 p-6 border-t border-white/10 bg-[#080808]">
                <button
                  onClick={resetFilters}
                  className="flex-1 py-3.5 border border-white/20 text-white text-sm uppercase tracking-widest font-sans font-semibold hover:border-white rounded-sm transition-colors"
                >
                  Reset
                </button>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex-1 py-3.5 bg-white text-black text-sm uppercase tracking-widest font-sans font-semibold hover:bg-luxury-gold rounded-sm transition-colors"
                >
                  View Results
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
