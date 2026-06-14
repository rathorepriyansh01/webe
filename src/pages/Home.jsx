import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Star, Clock, Flame, Shield, Truck, Sparkles } from "lucide-react";
import { useShop } from "../context/ShopContext";
import { ProductCard } from "../components/ProductCard";

export const Home = () => {
  const { products } = useShop();

  // Pick some curated products for home showcases
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.filter(p => ["Watches", "Clothing", "Sunglasses", "Bags"].includes(p.category)).slice(0, 4);
  const flashDeals = products.filter(p => p.discount > 0).slice(0, 3);

  // Flash Deal Countdown Timer (Simulated remaining time)
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 32, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const bannerVariant = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: { opacity: 1, scale: 1, transition: { duration: 1.2, ease: "easeOut" } }
  };

  const containerVariant = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Image Wrapper */}
        <motion.div
          variants={bannerVariant}
          initial="hidden"
          animate="visible"
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600"
            alt="Aurum Hero Banner"
            className="w-full h-full object-cover object-[center_35%] filter brightness-50"
          />
          {/* Glassmorphic Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
        </motion.div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex items-center gap-2 mb-4 bg-white/10 border border-white/20 px-3.5 py-1 backdrop-blur-md rounded-full shadow-lg"
          >
            <Sparkles className="w-3.5 h-3.5 text-luxury-gold animate-pulse" />
            <span className="text-[10px] tracking-[0.2em] font-sans font-medium uppercase text-white/90">
              Autumn Capsule Collection
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-7xl font-display font-extralight tracking-widest text-white uppercase leading-tight"
          >
            Sartorial <span className="gold-text-gradient font-light">Elegance</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-sm md:text-base text-white/70 max-w-xl mt-6 tracking-wide font-sans leading-relaxed"
          >
            Experience a curated universe of structural silhouettes, premium Italian cashmeres, and precious metal hardware details.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 mt-10 w-full justify-center"
          >
            <Link
              to="/shop"
              className="px-8 py-4 bg-white text-black text-xs font-sans tracking-widest uppercase hover:bg-luxury-gold hover:text-black font-semibold rounded-sm transition-colors duration-300 flex items-center justify-center gap-2 shadow-lg"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/shop?category=Watches"
              className="px-8 py-4 border border-white/20 bg-black/40 text-white text-xs font-sans tracking-widest uppercase hover:border-white hover:bg-black/60 rounded-sm transition-colors duration-300 flex items-center justify-center"
            >
              Discover Timepieces
            </Link>
          </motion.div>
        </div>

        {/* Floating Arrow down */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-30 animate-bounce">
          <span className="text-[9px] uppercase tracking-[0.35em] text-white">Scroll</span>
          <div className="w-[1px] h-8 bg-white mt-2"></div>
        </div>
      </section>

      {/* CORE VALUE BARS */}
      <section className="bg-[#030303] border-b border-white/[0.04] py-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4 p-4">
            <Truck className="w-8 h-8 text-luxury-gold shrink-0" />
            <div>
              <h4 className="text-xs uppercase tracking-wider font-sans font-semibold text-white">Express Delivery</h4>
              <p className="text-[11px] text-white/50 mt-1 font-sans">Complimentary premium white-glove shipping on select orders.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 p-4 border-y md:border-y-0 md:border-x border-white/10">
            <Shield className="w-8 h-8 text-luxury-gold shrink-0" />
            <div>
              <h4 className="text-xs uppercase tracking-wider font-sans font-semibold text-white">Atelier Authenticity</h4>
              <p className="text-[11px] text-white/50 mt-1 font-sans">Every piece comes with a certified cryptographic certificate of authenticity.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 p-4">
            <Sparkles className="w-8 h-8 text-luxury-gold shrink-0" />
            <div>
              <h4 className="text-xs uppercase tracking-wider font-sans font-semibold text-white">Private Styling</h4>
              <p className="text-[11px] text-white/50 mt-1 font-sans">Schedule complimentary private, virtual design and fit sessions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* LUXURY COLLECTIONS PORTFOLIO */}
      <section className="bg-black py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs text-luxury-gold uppercase tracking-[0.25em] font-semibold">Capsules</span>
            <h2 className="text-3xl md:text-5xl font-display font-light uppercase tracking-wider mt-3">The Luxury Edit</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Box 1 */}
            <div className="group relative aspect-[4/5] bg-neutral-900 overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800"
                alt="Minimalist streetwear"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div>
                  <h3 className="text-lg font-display uppercase tracking-widest text-white">Comfort Edit</h3>
                  <p className="text-xs text-white/50 mt-1">Premium Loungewear & Hoodies</p>
                </div>
                <Link to="/shop?category=Hoodies" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-luxury-gold hover:text-black hover:border-luxury-gold transition-all duration-300">
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            {/* Box 2 */}
            <div className="group relative aspect-[4/5] bg-neutral-900 overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=800"
                alt="Luxury Watch collection"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div>
                  <h3 className="text-lg font-display uppercase tracking-widest text-white">Chronographs</h3>
                  <p className="text-xs text-white/50 mt-1">Symmetry of Time</p>
                </div>
                <Link to="/shop?category=Watches" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-luxury-gold hover:text-black hover:border-luxury-gold transition-all duration-300">
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            {/* Box 3 */}
            <div className="group relative aspect-[4/5] bg-neutral-900 overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800"
                alt="Designer accessories"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div>
                  <h3 className="text-lg font-display uppercase tracking-widest text-white">Leather Goods</h3>
                  <p className="text-xs text-white/50 mt-1">Italian Saffiano Handbags</p>
                </div>
                <Link to="/shop?category=Bags" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-luxury-gold hover:text-black hover:border-luxury-gold transition-all duration-300">
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CREATIONS GRID */}
      <section className="bg-[#050505] py-24 px-6 md:px-12 border-y border-white/[0.04]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-xs text-luxury-gold uppercase tracking-[0.25em] font-semibold">Selected</span>
              <h2 className="text-3xl md:text-5xl font-display font-light uppercase tracking-wider mt-3">Featured Creations</h2>
            </div>
            <Link to="/shop" className="text-xs uppercase tracking-widest font-sans font-semibold text-white/60 hover:text-luxury-gold transition-colors flex items-center gap-2 group">
              View All Creations
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map(prod => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="bg-black py-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visuals */}
          <div className="relative aspect-[4/5] bg-neutral-900 border border-white/10 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=800"
              alt="Luxury detailing close up"
              className="w-full h-full object-cover filter contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-black/10"></div>
          </div>

          {/* Texts */}
          <div className="space-y-8">
            <span className="text-xs text-luxury-gold uppercase tracking-[0.25em] font-semibold">Since MCMXCVI</span>
            <h2 className="text-3xl md:text-5xl font-display font-light uppercase tracking-wider text-white">The Architecture of Dressing</h2>
            
            <div className="space-y-4 font-sans text-xs md:text-sm text-white/50 leading-relaxed font-light">
              <p>
                At Aurum, we believe that clothes are the protective structures of the self. We conceptualize each collection through the lens of timeless balance—blending heavy organic textures with light modern silhouettes.
              </p>
              <p>
                Every stitch, gold button, and zipper is sourced under strict ethical standards. Our leather goods are forged in family-run Tuscan tanneries, and our knitwear is woven in the Alpine valleys of Piedmont. We build for endurance, not trend cycles.
              </p>
            </div>

            <div className="flex gap-12 pt-4 border-t border-white/10">
              <div>
                <span className="block text-3xl font-display font-extralight text-white">100%</span>
                <span className="text-[10px] text-white/40 uppercase tracking-widest mt-1 block">Traceable Sourcing</span>
              </div>
              <div>
                <span className="block text-3xl font-display font-extralight text-white">12</span>
                <span className="text-[10px] text-white/40 uppercase tracking-widest mt-1 block">Atelier Hubs Globally</span>
              </div>
              <div>
                <span className="block text-3xl font-display font-extralight text-white">Limited</span>
                <span className="text-[10px] text-white/40 uppercase tracking-widest mt-1 block">Capsule Drops</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLASH DEALS SECTION */}
      <section className="bg-[#0c0c0e] py-24 px-6 md:px-12 border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 gap-8 text-center md:text-left">
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2 text-red-500">
                <Flame className="w-4 h-4 fill-red-500" />
                <span className="text-xs uppercase tracking-[0.25em] font-bold">Limited Hours Offer</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-display font-light uppercase tracking-wider mt-3 text-white">Atelier Flash Vault</h2>
            </div>
            
            {/* Timer */}
            <div className="flex gap-4">
              <div className="bg-white/5 border border-white/10 w-16 py-2 flex flex-col items-center rounded-sm">
                <span className="text-lg font-display text-white">{timeLeft.hours.toString().padStart(2, '0')}</span>
                <span className="text-[9px] text-white/40 uppercase font-sans">Hrs</span>
              </div>
              <div className="bg-white/5 border border-white/10 w-16 py-2 flex flex-col items-center rounded-sm">
                <span className="text-lg font-display text-white">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                <span className="text-[9px] text-white/40 uppercase font-sans">Min</span>
              </div>
              <div className="bg-white/5 border border-white/10 w-16 py-2 flex flex-col items-center rounded-sm">
                <span className="text-lg font-display text-white text-luxury-gold">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                <span className="text-[9px] text-white/40 uppercase font-sans">Sec</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {flashDeals.map(prod => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-black py-24 px-6 md:px-12 border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs text-luxury-gold uppercase tracking-[0.25em] font-semibold">Testimonials</span>
            <h2 className="text-3xl md:text-5xl font-display font-light uppercase tracking-wider mt-3 text-white">Voice of the Atelier</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Review 1 */}
            <div className="glass-card p-8 rounded-sm border border-white/[0.06] flex flex-col justify-between space-y-6">
              <div className="flex text-luxury-gold gap-1">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-luxury-gold" />)}
              </div>
              <p className="text-xs text-white/70 italic leading-relaxed font-sans font-light">
                "The L'Or Impérial Chronograph arrived in a gorgeous black and gold wooden box. The weight of the timepiece and hand-stitched alligator strap immediately speak to the level of detail. Exquisite."
              </p>
              <div className="border-t border-white/5 pt-4">
                <h4 className="text-xs font-semibold text-white tracking-wider uppercase font-sans">Lady Sophia K.</h4>
                <p className="text-[10px] text-white/40 uppercase mt-0.5 font-sans">London Elite Member</p>
              </div>
            </div>
            {/* Review 2 */}
            <div className="glass-card p-8 rounded-sm border border-white/[0.06] flex flex-col justify-between space-y-6">
              <div className="flex text-luxury-gold gap-1">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-luxury-gold" />)}
              </div>
              <p className="text-xs text-white/70 italic leading-relaxed font-sans font-light">
                "Finding a double-faced cashmere coat with this clean structural drape is incredibly rare. The Alabaster Beige color has a beautiful depth. The customer service support was like booking a private tailoring session."
              </p>
              <div className="border-t border-white/5 pt-4">
                <h4 className="text-xs font-semibold text-white tracking-wider uppercase font-sans">Edward V.</h4>
                <p className="text-[10px] text-white/40 uppercase mt-0.5 font-sans">Verified Collector</p>
              </div>
            </div>
            {/* Review 3 */}
            <div className="glass-card p-8 rounded-sm border border-white/[0.06] flex flex-col justify-between space-y-6">
              <div className="flex text-luxury-gold gap-1">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-luxury-gold" />)}
              </div>
              <p className="text-xs text-white/70 italic leading-relaxed font-sans font-light">
                "I bought the Carrera sunglasses and signature Saffiano leather tote. The sunglasses are incredibly comfortable and light, and the bag stands on its own feet perfectly. I'm absolutely hooked."
              </p>
              <div className="border-t border-white/5 pt-4">
                <h4 className="text-xs font-semibold text-white tracking-wider uppercase font-sans">Dr. Evelyn R.</h4>
                <p className="text-[10px] text-white/40 uppercase mt-0.5 font-sans">Cannes, France</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
