import React from "react";
import { Link } from "react-router-dom";
import { Trash2, ShoppingBag, Heart } from "lucide-react";
import { useShop } from "../context/ShopContext";

export const Wishlist = () => {
  const { wishlist, products, toggleWishlist, addToCart } = useShop();

  // Filter saved items from all products
  const wishlistItems = products.filter(p => wishlist.includes(p.id));

  const handleMoveToBag = (product) => {
    // Add default sizes and colors to cart
    addToCart(product, 1, product.sizes[0], product.colors[0]?.name || "One Size");
    // Remove from wishlist
    toggleWishlist(product.id);
    alert(`Moved ${product.name} to Shopping Bag`);
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="pt-32 pb-24 px-6 text-center max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[70vh]">
        <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-white/40">
          <Heart className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-display uppercase tracking-widest text-white">Wishlist is Empty</h2>
        <p className="text-xs text-white/50 mt-2 font-sans mb-8 max-w-xs leading-relaxed">
          You haven't saved any creations to your wishlist yet. Tag items with the heart symbol as you explore.
        </p>
        <Link
          to="/shop"
          className="px-8 py-4 bg-white text-black text-xs font-sans tracking-widest uppercase hover:bg-luxury-gold hover:text-black font-semibold rounded-sm transition-colors duration-300"
        >
          Explore Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col min-h-screen">
      {/* Title */}
      <div className="border-b border-white/10 pb-6 mb-10">
        <span className="text-xs text-luxury-gold uppercase tracking-[0.25em] font-semibold">Your Saved Creations</span>
        <h1 className="text-3xl font-display uppercase tracking-widest mt-1 text-white">My Wishlist</h1>
      </div>

      {/* Grid of items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {wishlistItems.map((prod) => {
          const discountedPrice = prod.discount
            ? Math.round(prod.price - (prod.price * prod.discount) / 100)
            : prod.price;

          return (
            <div
              key={prod.id}
              className="group relative flex flex-col bg-[#050505] border border-white/[0.04] rounded-sm overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative aspect-[3/4] w-full bg-[#121212] overflow-hidden">
                <Link to={`/product/${prod.id}`} className="block w-full h-full">
                  <img
                    src={prod.images[0]}
                    alt={prod.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                
                {/* Remove from Wishlist icon */}
                <button
                  onClick={() => toggleWishlist(prod.id)}
                  className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-black/50 border border-white/10 text-white hover:text-red-400 hover:bg-black/80 transition-colors shadow-lg"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Product Meta Info */}
              <div className="p-4 flex flex-col flex-grow">
                <span className="text-[10px] text-luxury-gold uppercase tracking-[0.2em] mb-1 font-sans">
                  {prod.category}
                </span>
                <Link to={`/product/${prod.id}`} className="hover:text-luxury-gold">
                  <h3 className="text-sm font-sans font-medium text-white tracking-wide truncate">
                    {prod.name}
                  </h3>
                </Link>
                
                <div className="flex items-center gap-2 mt-2">
                  {prod.discount > 0 ? (
                    <>
                      <span className="text-sm font-semibold text-white">${discountedPrice}</span>
                      <span className="text-xs text-white/40 line-through">${prod.price}</span>
                    </>
                  ) : (
                    <span className="text-sm font-semibold text-white">${prod.price}</span>
                  )}
                </div>

                {/* Move to bag button */}
                <button
                  onClick={() => handleMoveToBag(prod)}
                  className="w-full mt-4 py-2.5 bg-white text-black hover:bg-luxury-gold hover:text-black text-[11px] font-sans tracking-widest uppercase transition-colors duration-200 font-semibold rounded-sm flex items-center justify-center gap-1.5 shadow-md"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Move to Bag
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
