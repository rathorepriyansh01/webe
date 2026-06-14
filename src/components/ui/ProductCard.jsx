import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const discountPrice = product.price * (1 - (product.discount || 0) / 100);
  const isSaved = isInWishlist(product.id);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const color = product.colors?.[0] || "#000000";
    const size = product.sizes?.[0] || "One Size";
    addToCart(product, color, size, 1);
  };

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col bg-[#0b0b0d] border border-white/10 hover:border-gold/40 hover:shadow-[0_0_40px_rgba(212,175,55,0.12)] transition-all duration-500 rounded-md overflow-hidden"
    >
      {/* Product Image Area - Taller aspect ratio for luxury campaigns */}
      <Link to={`/product/${product.id}`} className="block relative w-full aspect-[2/3] overflow-hidden bg-black border-b border-white/5">
        {/* Discount Badge */}
        {product.discount > 0 && (
          <div className="absolute top-5 left-5 z-10 bg-gold text-black text-[10px] tracking-[0.25em] font-extrabold py-1.5 px-4 rounded-sm shadow-lg">
            -{product.discount}%
          </div>
        )}

        {/* Wishlist Button (Always Visible & Large) */}
        <button
          onClick={handleSave}
          className="absolute top-5 right-5 z-10 w-11 h-11 flex items-center justify-center rounded-full bg-black/75 backdrop-blur-md border border-white/10 hover:border-gold hover:text-gold transition-all duration-300"
          aria-label={isSaved ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={18} className={isSaved ? "fill-gold text-gold scale-110" : "text-white/80"} />
        </button>

        {/* Primary Product Image */}
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-1000 ease-out"
          loading="lazy"
        />

        {/* Secondary Product Image (Swaps on Hover) */}
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate`}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-1000 ease-out scale-100 group-hover:scale-105"
            loading="lazy"
          />
        )}
      </Link>

      {/* Card Details Area */}
      <div className="p-7 flex flex-col flex-grow text-left">
        
        {/* Brand Label & Category */}
        <div className="flex justify-between items-center mb-3">
          <span className="text-[10px] tracking-[0.3em] uppercase text-gold font-extrabold">AURA ATELIER</span>
          <span className="text-xs tracking-widest uppercase text-white/50">{product.category}</span>
        </div>
        
        {/* Product Title - Large & Elegant */}
        <h3 className="font-serif text-xl md:text-2xl text-white font-medium group-hover:text-gold transition-colors duration-300 line-clamp-1 mb-3">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>

        {/* Ratings and Reviews */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex text-gold">
            <Star size={14} className="fill-gold" />
          </div>
          <span className="text-sm text-white font-bold">{product.rating}</span>
          <span className="text-xs text-white/40">({product.reviewsCount} reviews)</span>
        </div>

        {/* Color Swatch Dots */}
        <div className="flex gap-2.5 mb-6">
          {product.colors?.map((color, index) => (
            <span
              key={index}
              className="w-3.5 h-3.5 rounded-full border border-white/30 shadow-md cursor-pointer hover:scale-110 transition-transform"
              style={{ backgroundColor: color }}
              title={product.colorNames?.[index] || ''}
            />
          ))}
        </div>

        {/* Price Tag & Discount */}
        <div className="flex items-baseline gap-3.5 mb-6 border-t border-white/10 pt-5 mt-auto">
          {product.discount > 0 ? (
            <>
              <span className="text-gold font-bold font-mono text-xl">${discountPrice.toFixed(2)}</span>
              <span className="text-white/40 line-through font-mono text-sm">${product.price.toFixed(2)}</span>
            </>
          ) : (
            <span className="text-white font-bold font-mono text-xl">${product.price.toFixed(2)}</span>
          )}
        </div>

        {/* Quick Add CTA Button */}
        <button
          onClick={handleQuickAdd}
          className="w-full bg-[#121215] border border-gold text-gold hover:bg-gold hover:text-black font-extrabold uppercase tracking-[0.25em] text-xs py-4 rounded-sm transition-all duration-300 flex items-center justify-center gap-2.5 shadow-lg"
        >
          <ShoppingBag size={16} />
          Add to Bag
        </button>

      </div>
    </motion.div>
  );
};

export default ProductCard;
