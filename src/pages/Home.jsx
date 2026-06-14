import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Award, ShieldCheck, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import ProductCard from '../components/ui/ProductCard';

const Home = () => {
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.slice(4, 8);

  const categories = [
    { name: "Clothing", count: "48 Items", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80", link: "/shop?category=Clothing" },
    { name: "Watches", count: "16 Items", image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=600&q=80", link: "/shop?category=Watches" },
    { name: "Perfumes", count: "12 Items", image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80", link: "/shop?category=Perfumes" },
    { name: "Bags", count: "8 Items", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80", link: "/shop?category=Bags" }
  ];

  return (
    <div className="bg-black text-white min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Fullscreen Video-Like Premium Visual */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1920&q=80"
            alt="Luxury Fashion Campaign"
            className="w-full h-full object-cover opacity-60 object-center scale-105 animate-luxury-float"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl text-center px-6 mt-16">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <span className="text-gold tracking-[0.4em] text-xs font-semibold uppercase mb-4">
              Autumn Winter Collection 2026
            </span>
            
            <h1 className="font-serif text-5xl md:text-8xl tracking-tight text-white mb-6 leading-tight">
              Elegance <br className="md:hidden" />
              <span className="text-gold-gradient font-light italic">Redefined</span>
            </h1>

            <p className="text-sm md:text-base text-white/70 max-w-xl mb-10 leading-relaxed tracking-wide">
              Step into the modern luxury sanctuary. Discover hand-selected, premium couture, performance footwear, and exquisite timepieces designed for the modern connoisseur.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center px-4 max-w-md">
              <Link
                to="/shop"
                className="bg-white text-black hover:bg-gold hover:text-black font-semibold text-xs tracking-[0.2em] uppercase py-4 px-8 rounded-sm transition-all duration-300 flex items-center justify-center gap-2 group shadow-xl"
              >
                Explore Collection
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/shop?category=Clothing"
                className="bg-transparent border border-white/20 hover:border-gold hover:text-gold text-white font-semibold text-xs tracking-[0.2em] uppercase py-4 px-8 rounded-sm transition-all duration-300"
              >
                View Lookbook
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-[10px] tracking-widest uppercase">
          <span>Scroll Down</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent animate-pulse" />
        </div>
      </section>

      {/* 2. Luxury Value Indicators */}
      <section className="py-12 border-b border-white/5 bg-charcoal/30">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4 p-4">
            <Award className="text-gold" size={28} />
            <div>
              <h4 className="text-sm font-semibold tracking-wider uppercase mb-1">Awwwards Grade Quality</h4>
              <p className="text-xs text-white/50">Meticulous craftsmanship and pure materials only.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 p-4 border-y md:border-y-0 md:border-x border-white/5">
            <ShieldCheck className="text-gold" size={28} />
            <div>
              <h4 className="text-sm font-semibold tracking-wider uppercase mb-1">Secure Authenticated Delivery</h4>
              <p className="text-xs text-white/50">Every package is tracked, sealed, and fully insured.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 p-4">
            <ShoppingBag className="text-gold" size={28} />
            <div>
              <h4 className="text-sm font-semibold tracking-wider uppercase mb-1">Frictionless Atelier Support</h4>
              <p className="text-xs text-white/50">Consult with our luxury fashion advisors 24/7.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Luxury Categories Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold tracking-[0.3em] text-[10px] uppercase font-bold">Curated Portfolios</span>
          <h2 className="font-serif text-3xl md:text-5xl mt-2">Shop by Category</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative aspect-[4/5] overflow-hidden group rounded-lg glass-panel-gold"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-left">
                <span className="text-[10px] text-gold font-mono tracking-widest mb-1">{cat.count}</span>
                <h3 className="font-serif text-2xl text-white mb-4">{cat.name}</h3>
                <Link
                  to={cat.link}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white bg-black/40 backdrop-blur-sm group-hover:bg-gold group-hover:text-black group-hover:border-gold transition-colors duration-300"
                >
                  <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Brand Story Section */}
      <section className="py-24 px-6 border-t border-b border-white/5 bg-charcoal/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80"
              alt="Designer working at Atelier"
              className="w-full rounded-lg opacity-80 shadow-2xl border border-white/5"
            />
            {/* Overlay Small Image */}
            <div className="absolute -bottom-10 -right-6 w-1/2 hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=500&q=80"
                alt="Detail of fabric weave"
                className="w-full rounded-md shadow-2xl border border-white/10 opacity-95"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-left flex flex-col gap-6"
          >
            <span className="text-gold tracking-[0.3em] text-[10px] uppercase font-bold">The Heritage</span>
            <h2 className="font-serif text-3xl md:text-5xl">Where Modernity Meets Custom Craft</h2>
            <p className="text-white/60 leading-relaxed text-sm">
              Founded under the vision of minimalistic modernism, AURA stands as an international designer workshop. We believe that true luxury is not loud. It is heard in the soft drape of double-layered Mongolian cashmere, felt in the solid click of an automatic tourbillon movement, and seen in the absolute alignment of hand-painted calfskin edges.
            </p>
            <p className="text-white/60 leading-relaxed text-sm">
              Every design is meticulously inspected by our creative leads, ensuring it fulfills competitive visual standards, premium durability, and comfortable usability.
            </p>
            <div>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 border-b border-gold text-gold hover:text-white hover:border-white transition-colors pb-1 text-sm tracking-wider uppercase font-semibold"
              >
                Our Philosophy
                <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Featured / Trending Products Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 text-left">
          <div>
            <span className="text-gold tracking-[0.3em] text-[10px] uppercase font-bold">Trending Releases</span>
            <h2 className="font-serif text-3xl md:text-5xl mt-2">The Featured Collection</h2>
          </div>
          <Link
            to="/shop"
            className="text-white/60 hover:text-gold text-xs tracking-widest uppercase font-bold flex items-center gap-2 mt-4 md:mt-0 transition-colors"
          >
            View All Products
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. New Arrivals Block */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center mb-16">
          <span className="text-gold tracking-[0.3em] text-[10px] uppercase font-bold">Just Added</span>
          <h2 className="font-serif text-3xl md:text-5xl mt-2">New Arrivals</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
