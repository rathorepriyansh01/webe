import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Send, Instagram, Twitter, Facebook, ArrowUp } from "lucide-react";

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setEmail("");
    }, 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/[0.05] pt-20 pb-8 px-6 md:px-12 mt-auto">
      {/* Upper Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 max-w-7xl mx-auto mb-16">
        {/* Brand Story Column */}
        <div className="lg:col-span-4 space-y-6">
          <Link to="/" className="inline-block">
            <span className="font-display font-light text-2xl tracking-[0.4em] text-white uppercase">
              Aurum
            </span>
          </Link>
          <p className="text-xs text-white/50 leading-relaxed font-light font-sans max-w-sm">
            A tribute to fine artistry, structured silhouettes, and curated textures. 
            Aurum is a world-class luxury atelier crafted for those who define style through silence, substance, and symmetry.
          </p>
          {/* Socials */}
          <div className="flex gap-4 text-white/50">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-luxury-gold transition-colors duration-200">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-luxury-gold transition-colors duration-200">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-luxury-gold transition-colors duration-200">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Categories Navigation Links */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-luxury-gold font-sans">
            Categories
          </h4>
          <ul className="space-y-2.5 text-xs text-white/60 font-sans">
            <li><Link to="/shop?category=Clothing" className="hover:text-white transition-colors">Clothing</Link></li>
            <li><Link to="/shop?category=Sneakers" className="hover:text-white transition-colors">Sneakers</Link></li>
            <li><Link to="/shop?category=Watches" className="hover:text-white transition-colors">Watches</Link></li>
            <li><Link to="/shop?category=Accessories" className="hover:text-white transition-colors">Accessories</Link></li>
            <li><Link to="/shop?category=Perfumes" className="hover:text-white transition-colors">Fragrances</Link></li>
          </ul>
        </div>

        {/* Customer Assistance Column */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-luxury-gold font-sans">
            Assistance
          </h4>
          <ul className="space-y-2.5 text-xs text-white/60 font-sans">
            <li><Link to="/profile" className="hover:text-white transition-colors">My Account</Link></li>
            <li><Link to="/cart" className="hover:text-white transition-colors">Shopping Bag</Link></li>
            <li><Link to="/wishlist" className="hover:text-white transition-colors">Wishlist</Link></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Shipping & Returns</span></li>
            <li><span className="hover:text-white transition-colors cursor-pointer">Contact Atelier</span></li>
          </ul>
        </div>

        {/* Newsletter Subscription */}
        <div className="lg:col-span-4 space-y-4">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-semibold text-luxury-gold font-sans">
            Newsletter Subscription
          </h4>
          <p className="text-xs text-white/50 font-sans leading-relaxed font-light">
            Receive exclusive early access to seasonal capsule collections, atelier journals, and private member events.
          </p>

          <form onSubmit={handleSubscribe} className="relative mt-4 flex items-center">
            <input
              type="email"
              placeholder="ENTER EMAIL ADDRESS"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/5 border border-white/10 py-3 pl-4 pr-12 text-xs text-white focus:outline-none focus:border-luxury-gold uppercase tracking-wider font-sans"
            />
            <button
              type="submit"
              className="absolute right-2 text-white/60 hover:text-luxury-gold transition-colors duration-200 p-2"
              aria-label="Subscribe"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {success && (
            <p className="text-[10px] text-luxury-gold uppercase tracking-widest font-semibold mt-2 animate-pulse font-sans">
              Welcome to the Aurum inner circle.
            </p>
          )}
        </div>
      </div>

      {/* Divider */}
      <hr className="border-white/[0.05] max-w-7xl mx-auto my-8" />

      {/* Footer Bottom Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto gap-4 text-[10px] uppercase tracking-[0.2em] text-white/40 font-sans">
        <p>© 2026 Aurum Atelier. All rights reserved.</p>
        <div className="flex gap-6">
          <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
        </div>
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1.5 hover:text-luxury-gold transition-all duration-300 group"
        >
          Scroll to Top
          <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
};
