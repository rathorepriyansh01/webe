import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, Heart, ArrowLeft, ShieldCheck, RefreshCw, Sparkles } from "lucide-react";
import { useShop } from "../context/ShopContext";
import { ReviewSection } from "../components/ReviewSection";
import { ProductCard } from "../components/ProductCard";
import { ProductDetailSkeleton } from "../components/SkeletonLoader";

export const ProductDetails = () => {
  const { id } = useParams();
  const { products, addToCart, toggleWishlist, isInWishlist } = useShop();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState(null);
  const [zoomStyle, setZoomStyle] = useState({ display: "none" });
  const [zoomBackground, setZoomBackground] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Find product based on url id
    setIsLoading(true);
    const foundProduct = products.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
      setActiveImage(foundProduct.images[0]);
      setSelectedSize(foundProduct.sizes[0]);
      setSelectedColor(foundProduct.colors[0]);
    }
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [id, products]);

  if (isLoading) {
    return (
      <div className="pt-28 pb-24 px-6 md:px-12 max-w-7xl mx-auto min-h-screen">
        <ProductDetailSkeleton />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-28 pb-24 px-6 text-center max-w-7xl mx-auto flex flex-col items-center justify-center min-h-screen">
        <h2 className="text-2xl font-display uppercase tracking-widest text-white">Creation Not Found</h2>
        <p className="text-xs text-white/50 mt-2 font-sans mb-6">The requested luxury design could not be found in our database.</p>
        <Link to="/shop" className="px-6 py-2.5 bg-white text-black text-xs font-sans tracking-widest uppercase hover:bg-luxury-gold font-semibold">
          Return To Catalog
        </Link>
      </div>
    );
  }

  const discountedPrice = product.discount
    ? Math.round(product.price - (product.price * product.discount) / 100)
    : product.price;

  const favorited = isInWishlist(product.id);

  // Zoom Effect Logic (cursor tracking)
  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({
      display: "block",
      backgroundPosition: `${x}% ${y}%`
    });
    setZoomBackground(activeImage);
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: "none" });
  };

  const handleAddToBag = () => {
    addToCart(product, 1, selectedSize, selectedColor.name);
    alert(`Added ${product.name} (${selectedSize}) to Shopping Bag.`);
  };

  // Get up to 4 related products (excluding current one)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Fallback to general products if category-specific is empty
  const recommendedProducts = relatedProducts.length > 0 
    ? relatedProducts 
    : products.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <div className="pt-28 pb-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col min-h-screen">
      {/* Back to Shop Link */}
      <div className="mb-8">
        <Link to="/shop" className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 hover:text-luxury-gold transition-colors font-sans">
          <ArrowLeft className="w-4 h-4" />
          Back To Catalog
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* LEFT COLUMN: Gallery & Magnifier */}
        <div className="lg:col-span-7 flex flex-col md:flex-row-reverse gap-4">
          {/* Main Display Window */}
          <div className="relative flex-grow aspect-[4/5] bg-white/[0.02] border border-white/10 rounded-sm overflow-hidden group">
            <img
              src={activeImage}
              alt={product.name}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="w-full h-full object-cover object-center cursor-zoom-in group-hover:opacity-0 transition-opacity duration-300"
            />
            {/* Magnifying glass overlay display (scales background image) */}
            <div
              className="absolute inset-0 pointer-events-none hidden bg-no-repeat bg-[length:250%_250%] transition-[background-position] duration-75"
              style={{
                ...zoomStyle,
                backgroundImage: `url(${zoomBackground})`
              }}
            ></div>
          </div>

          {/* Thumbnails Sidebar */}
          <div className="flex md:flex-col gap-3 shrink-0">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(img)}
                className={`w-18 h-22 md:w-20 md:h-26 border rounded-sm overflow-hidden bg-white/[0.02] transition-all duration-300 ${
                  activeImage === img
                    ? "border-luxury-gold scale-105"
                    : "border-white/10 hover:border-white/30"
                }`}
              >
                <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Buying Details */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          <div>
            {/* Category tag */}
            <span className="text-xs text-luxury-gold uppercase tracking-[0.25em] font-sans font-semibold">
              {product.category}
            </span>
            {/* Product Title */}
            <h1 className="text-3xl md:text-4xl font-display font-light uppercase tracking-wider mt-2 text-white">
              {product.name}
            </h1>
            {/* Rating Stars Summary */}
            <div className="flex items-center gap-3 mt-3">
              <div className="flex gap-0.5 text-luxury-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 ${i < Math.round(product.rating) ? "fill-luxury-gold" : "text-white/20"}`}
                  />
                ))}
              </div>
              <span className="text-xs text-white/50 font-sans mt-0.5">({product.reviewsCount || product.reviews.length} reviews)</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="flex items-baseline gap-3">
            {product.discount > 0 ? (
              <>
                <span className="text-2xl font-semibold text-white font-sans">${discountedPrice}</span>
                <span className="text-sm text-white/40 line-through font-sans">${product.price}</span>
                <span className="text-[10px] bg-luxury-gold text-black px-2 py-0.5 uppercase tracking-wider font-bold rounded-sm ml-2">
                  Save {product.discount}%
                </span>
              </>
            ) : (
              <span className="text-2xl font-semibold text-white font-sans">${product.price}</span>
            )}
          </div>

          <hr className="border-white/10" />

          {/* Description */}
          <p className="text-xs md:text-sm text-white/60 font-sans leading-relaxed font-light">
            {product.description}
          </p>

          {/* Color Selection Swatches */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-sans">
                <span className="text-white/50 uppercase tracking-wider">Color:</span>
                <span className="text-white font-semibold">{selectedColor?.name}</span>
              </div>
              <div className="flex gap-3">
                {product.colors.map(col => (
                  <button
                    key={col.name}
                    onClick={() => setSelectedColor(col)}
                    className={`w-7 h-7 rounded-full border flex items-center justify-center p-0.5 transition-all duration-300 ${
                      selectedColor?.name === col.name
                        ? "border-luxury-gold scale-110"
                        : "border-white/10 hover:border-white/30"
                    }`}
                    title={col.name}
                  >
                    <span
                      className="w-full h-full rounded-full border border-black/20"
                      style={{ backgroundColor: col.hex }}
                    ></span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selection Buttons */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-sans">
                <span className="text-white/50 uppercase tracking-wider">Size:</span>
                <span className="text-white font-semibold">{selectedSize}</span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map(sz => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`border px-4 py-2 text-xs font-sans transition-all duration-200 rounded-sm ${
                      selectedSize === sz
                        ? "border-luxury-gold text-luxury-gold bg-luxury-gold/5 font-semibold scale-105"
                        : "border-white/10 text-white/60 hover:border-white/30"
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Inventory status */}
          <div className="flex items-center gap-2 text-xs font-sans">
            <span className="text-white/50 uppercase tracking-wider">Status:</span>
            <span
              className={`font-semibold ${
                product.availability === "In Stock" ? "text-green-500" : "text-luxury-gold"
              }`}
            >
              {product.availability}
            </span>
          </div>

          {/* Buying & Wishlist Actions */}
          <div className="flex gap-4 pt-4">
            <button
              onClick={handleAddToBag}
              className="flex-grow py-4 bg-white text-black text-xs font-sans font-bold tracking-widest uppercase hover:bg-luxury-gold transition-colors duration-300 rounded-sm shadow-lg"
            >
              Add to Bag
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`px-5 border flex items-center justify-center rounded-sm transition-colors duration-300 ${
                favorited
                  ? "border-luxury-gold text-luxury-gold bg-luxury-gold/5"
                  : "border-white/15 text-white hover:border-white"
              }`}
              aria-label="Toggle Wishlist"
            >
              <Heart className={`w-5 h-5 ${favorited ? "fill-luxury-gold text-luxury-gold" : ""}`} />
            </button>
          </div>

          {/* Value Bullet Points list */}
          {product.features && (
            <div className="bg-white/[0.01] border border-white/5 p-4 rounded-sm space-y-3 pt-4 font-sans text-xs text-white/50">
              {product.features.map((feat, i) => (
                <div key={i} className="flex gap-2.5 items-start">
                  <Sparkles className="w-3.5 h-3.5 text-luxury-gold shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          )}

          {/* Additional details */}
          <div className="grid grid-cols-2 gap-4 text-center font-sans text-[10px] uppercase tracking-wider text-white/40 pt-4">
            <div className="border border-white/5 p-3 rounded-sm flex flex-col items-center">
              <ShieldCheck className="w-4 h-4 text-luxury-gold mb-1" />
              <span>Cryptographic Auth</span>
            </div>
            <div className="border border-white/5 p-3 rounded-sm flex flex-col items-center">
              <RefreshCw className="w-4 h-4 text-luxury-gold mb-1" />
              <span>30-Day Exchange</span>
            </div>
          </div>
        </div>
      </div>

      {/* REVIEWS COMPONENT */}
      <ReviewSection
        initialReviews={product.reviews || []}
        rating={product.rating}
        reviewsCount={product.reviewsCount || product.reviews?.length}
      />

      {/* RECOMMENDED PRODUCTS SECTION */}
      <div className="mt-24 border-t border-white/10 pt-16">
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-xs text-luxury-gold uppercase tracking-[0.25em] font-semibold">Recommended</span>
            <h2 className="text-2xl font-display uppercase tracking-wider mt-2">Related Creations</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {recommendedProducts.map(prod => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </div>
    </div>
  );
};
