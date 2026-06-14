import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Shield, RotateCcw, Truck, Minus, Plus } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ui/ProductCard';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Find current product
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="bg-black text-white min-h-screen pt-32 pb-20 flex flex-col items-center justify-center text-center px-6">
        <h1 className="font-serif text-3xl mb-4">Product Not Found</h1>
        <p className="text-white/50 mb-8">The luxury item you are looking for does not exist or has been archived.</p>
        <Link to="/shop" className="bg-white text-black font-semibold tracking-wider text-xs uppercase py-3 px-8 rounded-sm hover:bg-gold hover:text-black transition-colors">
          Back to Shop
        </Link>
      </div>
    );
  }

  // State
  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  
  // Interactive Magnifier Zoom State
  const [zoomStyle, setZoomStyle] = useState({ display: 'none' });

  // Reset states on product change
  useEffect(() => {
    setActiveImage(product.images[0]);
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes[0]);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id, product]);

  const discountPrice = product.price * (1 - (product.discount || 0) / 100);
  const isSaved = isInWishlist(product.id);

  // Filter Related Products (same category, exclude current)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Handle Magnifier Hover Effect
  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      display: 'block',
      backgroundImage: `url(${activeImage})`,
      backgroundPosition: `${x}% ${y}%`,
      backgroundSize: '250%',
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none' });
  };

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize, quantity);
  };

  return (
    <div className="bg-black text-white min-h-screen pt-28 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation Breadcrumbs */}
        <div className="text-left text-[10px] tracking-widest text-white/40 uppercase mb-8 flex items-center gap-2">
          <Link to="/" className="hover:text-white transition-colors">AURA</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-white transition-colors">SHOP</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-white transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-white/60">{product.name}</span>
        </div>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          
          {/* Column 1: Image Gallery */}
          <div className="flex flex-col gap-4">
            
            {/* Main Active Image with Zoom effect */}
            <div
              className="relative w-full aspect-[3/4] overflow-hidden bg-charcoal/30 border border-white/5 rounded-md cursor-zoom-in"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
              
              {/* Lens / Zoom Viewport */}
              <div
                style={zoomStyle}
                className="absolute inset-0 pointer-events-none hidden bg-no-repeat"
              />

              {product.discount > 0 && (
                <div className="absolute top-4 left-4 z-10 bg-gold text-black text-[10px] tracking-widest uppercase font-bold py-1 px-3 rounded-sm">
                  -{product.discount}% OFF
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`aspect-[3/4] overflow-hidden rounded-md border bg-charcoal/20 transition-all duration-300 ${
                    activeImage === img ? 'border-gold' : 'border-white/5 hover:border-white/20'
                  }`}
                  aria-label={`View thumbnail image ${idx + 1}`}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover object-center"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Column 2: Information Panel */}
          <div className="text-left flex flex-col gap-6">
            
            {/* Header info */}
            <div>
              <span className="text-gold tracking-[0.2em] text-[10px] uppercase font-bold">{product.category}</span>
              <h1 className="font-serif text-3xl md:text-4xl mt-1 mb-3">{product.name}</h1>
              
              <div className="flex items-center gap-6">
                {/* Star Ratings */}
                <div className="flex items-center gap-1.5">
                  <div className="flex text-gold">
                    <Star size={14} className="fill-gold" />
                  </div>
                  <span className="text-sm font-semibold">{product.rating}</span>
                  <span className="text-xs text-white/40">({product.reviewsCount} reviews)</span>
                </div>

                {/* Stock Tag */}
                <span className={`text-[10px] tracking-widest uppercase font-bold px-2 py-0.5 rounded ${
                  product.availability === 'In Stock' ? 'bg-green-950 text-green-400' : 'bg-red-950/50 text-red-400 border border-red-900/30'
                }`}>
                  {product.availability}
                </span>
              </div>
            </div>

            {/* Pricing Section */}
            <div className="flex items-baseline gap-3 border-y border-white/5 py-4">
              {product.discount > 0 ? (
                <>
                  <span className="text-gold font-bold font-mono text-2xl">${discountPrice.toFixed(2)}</span>
                  <span className="text-white/40 line-through font-mono text-sm">${product.price.toFixed(2)}</span>
                </>
              ) : (
                <span className="text-white font-bold font-mono text-2xl">${product.price.toFixed(2)}</span>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-white/60 leading-relaxed">{product.description}</p>

            {/* Color Swatch Selection */}
            <div>
              <h4 className="text-[10px] tracking-[0.25em] text-white/40 uppercase font-bold mb-3">
                Selected Color: <span className="text-white capitalize">{product.colorNames?.[product.colors.indexOf(selectedColor)] || ''}</span>
              </h4>
              <div className="flex gap-3">
                {product.colors.map((color, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedColor(color)}
                    style={{ backgroundColor: color }}
                    className={`w-8 h-8 rounded-full border transition-all duration-300 ${
                      selectedColor === color ? 'ring-2 ring-gold border-black' : 'border-white/20 hover:scale-105'
                    }`}
                    aria-label={`Select color: ${product.colorNames?.[idx] || color}`}
                  />
                ))}
              </div>
            </div>

            {/* Sizing Selection */}
            {product.sizes && product.sizes[0] !== 'One Size' && (
              <div>
                <h4 className="text-[10px] tracking-[0.25em] text-white/40 uppercase font-bold mb-3">Select Size</h4>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] h-11 border text-xs font-semibold tracking-wider flex items-center justify-center px-3 rounded-sm transition-all duration-300 ${
                        selectedSize === size
                          ? 'border-gold text-gold bg-gold/5 font-bold'
                          : 'border-white/10 text-white/70 hover:border-white/30'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector & ATC Controls */}
            <div className="flex gap-4 items-center pt-2">
              <div className="flex items-center border border-white/10 rounded-sm">
                <button
                  onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                  className="w-11 h-11 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="w-10 text-center font-mono text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity(prev => prev + 1)}
                  className="w-11 h-11 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="flex-grow bg-white text-black hover:bg-gold font-bold uppercase tracking-wider text-xs py-4 px-6 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2 shadow-xl"
              >
                <ShoppingBag size={14} />
                Add to Bag
              </button>

              {/* Wishlist Button */}
              <button
                onClick={() => toggleWishlist(product)}
                className={`w-12 h-12 flex items-center justify-center rounded-sm border transition-colors duration-300 ${
                  isSaved
                    ? 'border-gold/30 text-gold bg-gold/5'
                    : 'border-white/10 hover:border-gold hover:text-gold'
                }`}
                aria-label={isSaved ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart size={16} className={isSaved ? "fill-gold text-gold" : ""} />
              </button>
            </div>

            {/* Highlights Icons */}
            <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-6 mt-2 text-[10px] tracking-widest text-white/40 uppercase">
              <div className="flex flex-col items-center gap-1 text-center">
                <Truck size={16} className="text-gold mb-1" />
                <span>Complimentary Delivery</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-center border-x border-white/5">
                <RotateCcw size={16} className="text-gold mb-1" />
                <span>30-Day Returns</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-center">
                <Shield size={16} className="text-gold mb-1" />
                <span>Certified Genuine</span>
              </div>
            </div>

          </div>
        </div>

        {/* Reviews tab section */}
        <section className="border-t border-white/5 pt-16 mb-20 text-left">
          <h3 className="font-serif text-2xl mb-8">Client Reviews</h3>
          {product.reviews && product.reviews.length > 0 ? (
            <div className="flex flex-col gap-6">
              {product.reviews.map((rev) => (
                <div key={rev.id} className="p-6 bg-charcoal/20 border border-white/5 rounded-md flex gap-4">
                  {rev.image && (
                    <img
                      src={rev.image}
                      alt={rev.user}
                      className="w-12 h-12 object-cover object-center rounded-full border border-white/10 hidden sm:block"
                    />
                  )}
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="text-sm font-semibold text-white">{rev.user}</h4>
                        <div className="flex items-center gap-2 mt-0.5">
                          <div className="flex text-gold">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                size={10}
                                className={i < Math.floor(rev.rating) ? "fill-gold text-gold" : "text-white/20"}
                              />
                            ))}
                          </div>
                          <span className="text-[10px] text-white/40">{rev.date}</span>
                        </div>
                      </div>
                      
                      {rev.verified && (
                        <span className="text-[9px] tracking-widest uppercase font-bold text-gold border border-gold/20 px-2 py-0.5 rounded">
                          Verified Client
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-white/60 leading-relaxed mt-2">{rev.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-white/40">No reviews have been written for this product yet. Be the first to express your thoughts.</p>
          )}
        </section>

        {/* Related / Recommended products */}
        {relatedProducts.length > 0 && (
          <section className="border-t border-white/5 pt-16">
            <div className="text-left mb-10">
              <span className="text-gold tracking-[0.3em] text-[10px] uppercase font-bold">Related Additions</span>
              <h3 className="font-serif text-2xl md:text-3xl mt-1">Recommended for You</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};

export default ProductDetails;
