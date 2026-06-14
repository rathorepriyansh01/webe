import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useShop } from "../context/ShopContext";

export const ProductCard = ({ product, index = 0 }) => {
  const { toggleWishlist, isInWishlist, addToCart } = useShop();
  const [isHovered, setIsHovered] = useState(false);
  const [showSizes, setShowSizes] = useState(false);

  const favorited = isInWishlist(product.id);

  const discountedPrice = product.discount
    ? Math.round(product.price - (product.price * product.discount) / 100)
    : product.price;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.sizes.length === 1 && product.colors.length === 1) {
      addToCart(product, 1, product.sizes[0], product.colors[0]);
      alert(`Added ${product.name} to Cart`);
    } else {
      setShowSizes(true);
    }
  };

  const confirmQuickAdd = (size, e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, size, product.colors[0].name);
    setShowSizes(false);
    alert(`Added ${product.name} (${size}) to Cart`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.25, 1, 0.5, 1] }}
      className="group relative flex flex-col rounded-md overflow-hidden bg-[#0a0a0a] border border-white/[0.06] hover:border-white/[0.15] transition-all duration-500 hover:shadow-[0_8px_40px_rgba(212,175,55,0.08)] hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowSizes(false);
      }}
    >
      {/* ── IMAGE AREA ── */}
      <div className="relative aspect-[2/3] w-full bg-[#0e0e0e] overflow-hidden">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          {/* Primary Image */}
          <motion.img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-center"
            animate={{
              scale: isHovered ? 1.08 : 1,
              opacity: isHovered && product.images[1] ? 0 : 1
            }}
            transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
          />

          {/* Secondary Hover Image */}
          {product.images[1] && (
            <motion.img
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-center"
              initial={{ opacity: 0 }}
              animate={{
                scale: isHovered ? 1.08 : 1.02,
                opacity: isHovered ? 1 : 0
              }}
              transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
            />
          )}

          {/* Subtle bottom gradient for text readability */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none z-[1]" />
        </Link>

        {/* ── DISCOUNT BADGE ── */}
        {product.discount > 0 && (
          <div className="absolute top-4 left-4 z-10 gold-gradient text-black text-[11px] font-sans font-bold tracking-wider px-3 py-1 rounded-sm uppercase shadow-lg">
            -{product.discount}% OFF
          </div>
        )}

        {/* ── WISHLIST BUTTON ── */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full backdrop-blur-lg border shadow-lg transition-all duration-300 ${
            favorited
              ? "bg-luxury-gold/20 border-luxury-gold/40 text-luxury-gold"
              : "bg-black/50 border-white/15 text-white/80 hover:text-luxury-gold hover:border-luxury-gold/40 hover:bg-black/70"
          }`}
          aria-label={favorited ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`w-[18px] h-[18px] ${favorited ? "fill-luxury-gold" : ""}`} />
        </button>

        {/* ── QUICK ADD OVERLAY ── */}
        <AnimatePresence>
          {isHovered && !showSizes && (
            <motion.button
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={handleQuickAdd}
              className="absolute bottom-5 left-5 right-5 z-10 py-3.5 flex items-center justify-center gap-2.5 bg-white text-black text-sm font-sans tracking-widest uppercase hover:bg-luxury-gold transition-colors duration-300 font-semibold rounded-sm shadow-2xl"
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              Quick Add
            </motion.button>
          )}

          {showSizes && (
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              className="absolute bottom-0 left-0 right-0 z-20 bg-black/95 backdrop-blur-xl border-t border-white/10 p-5 flex flex-col items-center"
            >
              <span className="text-[11px] text-white/50 tracking-[0.2em] uppercase mb-3 font-sans">Select Size</span>
              <div className="flex flex-wrap justify-center gap-2 w-full">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={(e) => confirmQuickAdd(size, e)}
                    className="border border-white/20 text-white text-xs font-sans px-3 py-1.5 hover:border-luxury-gold hover:text-luxury-gold hover:bg-luxury-gold/5 transition-all duration-200 rounded-sm"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── PRODUCT INFO AREA ── */}
      <div className="p-5 flex flex-col flex-grow gap-2">
        {/* Category & Brand */}
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-luxury-gold uppercase tracking-[0.2em] font-sans font-semibold">
            {product.category}
          </span>
          <span className="text-[10px] text-white/30 uppercase tracking-wider font-sans">Aurum</span>
        </div>

        {/* Product Name */}
        <Link to={`/product/${product.id}`} className="hover:text-luxury-gold transition-colors duration-200">
          <h3 className="text-base font-display font-medium text-white tracking-wide leading-snug line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating & Reviews */}
        <div className="flex items-center gap-2 mt-0.5">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.round(product.rating)
                    ? "fill-luxury-gold text-luxury-gold"
                    : "text-white/15"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-white/50 font-sans">
            {product.rating} ({product.reviewsCount})
          </span>
        </div>

        {/* Pricing */}
        <div className="flex items-baseline gap-2.5 mt-1">
          {product.discount > 0 ? (
            <>
              <span className="text-xl font-bold text-white font-sans">${discountedPrice}</span>
              <span className="text-sm text-white/35 line-through font-sans">${product.price}</span>
            </>
          ) : (
            <span className="text-xl font-bold text-white font-sans">${product.price}</span>
          )}
        </div>

        {/* Color Swatches */}
        {product.colors && product.colors.length > 1 && (
          <div className="flex items-center gap-2 mt-1.5">
            {product.colors.map((col) => (
              <span
                key={col.name}
                className="w-4 h-4 rounded-full border border-white/15 shadow-sm"
                style={{ backgroundColor: col.hex }}
                title={col.name}
              />
            ))}
            <span className="text-[10px] text-white/30 font-sans ml-1">{product.colors.length} colors</span>
          </div>
        )}

        {/* Stock Status */}
        {product.availability === "Low Stock" && (
          <span className="text-[10px] text-amber-400 uppercase tracking-wider font-bold font-sans mt-1">
            Only a few left
          </span>
        )}
      </div>
    </motion.div>
  );
};
