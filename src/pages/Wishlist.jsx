import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  const handleMoveToBag = (product) => {
    // Select default color & size
    const color = product.colors?.[0] || "#000000";
    const size = product.sizes?.[0] || "One Size";
    
    addToCart(product, color, size, 1);
    removeFromWishlist(product.id);
  };

  if (wishlist.length === 0) {
    return (
      <div className="bg-black text-white min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-6">
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 text-white/30 border border-white/5">
          <Heart size={24} />
        </div>
        <h1 className="font-serif text-3xl mb-4">Your Wishlist is Empty</h1>
        <p className="text-white/50 max-w-sm mb-8">Save items you are monitoring here. They will stay saved until you are ready.</p>
        <Link to="/shop" className="bg-white text-black font-semibold tracking-wider text-xs uppercase py-3.5 px-8 rounded-sm hover:bg-gold hover:text-black transition-all duration-300">
          Continue Browsing
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-black text-white min-h-screen pt-28 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-left mb-10 border-b border-white/5 pb-6">
          <span className="text-gold tracking-[0.3em] text-[10px] uppercase font-bold">Monitor List</span>
          <h1 className="font-serif text-4xl md:text-5xl mt-1">Saved Items</h1>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((item) => {
            const itemPriceAfterDiscount = item.price * (1 - (item.discount || 0) / 100);
            return (
              <div
                key={item.id}
                className="group relative flex flex-col bg-charcoal/20 border border-white/5 rounded-md overflow-hidden text-left"
              >
                {/* Image panel */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  
                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-black/60 backdrop-blur-sm border border-white/10 hover:border-red-500 hover:text-red-500 text-white/70 transition-colors"
                    aria-label="Remove item from wishlist"
                  >
                    <Trash2 size={14} />
                  </button>

                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Transfer to Bag button */}
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out bg-gradient-to-t from-black/80 to-transparent">
                    <button
                      onClick={() => handleMoveToBag(item)}
                      className="w-full bg-white text-black hover:bg-gold font-bold uppercase tracking-wider text-[10px] py-2.5 rounded-sm transition-colors flex items-center justify-center gap-1.5"
                    >
                      <ShoppingBag size={12} />
                      Move to Bag
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div className="p-4 flex flex-col flex-grow">
                  <span className="text-[9px] uppercase tracking-widest text-white/40 mb-1.5">{item.category}</span>
                  
                  <h3 className="font-serif text-sm font-medium text-white line-clamp-1 mb-2 hover:text-gold transition-colors">
                    <Link to={`/product/${item.id}`}>{item.name}</Link>
                  </h3>

                  {/* Pricing tag */}
                  <div className="mt-auto flex items-baseline gap-2">
                    {item.discount > 0 ? (
                      <>
                        <span className="text-gold font-bold font-mono text-xs">${itemPriceAfterDiscount.toFixed(2)}</span>
                        <span className="text-white/40 line-through font-mono text-[10px]">${item.price.toFixed(2)}</span>
                      </>
                    ) : (
                      <span className="text-white font-bold font-mono text-xs">${item.price.toFixed(2)}</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default Wishlist;
