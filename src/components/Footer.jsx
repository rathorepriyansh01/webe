import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, ArrowUp } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/5 bg-black text-white/70 py-16 px-6 relative mt-auto">
      {/* Scroll To Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-black border border-white/10 hover:border-gold hover:text-gold rounded-full flex items-center justify-center transition-all duration-300 shadow-xl z-20 group"
        aria-label="Scroll to top"
      >
        <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
      </button>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Story Column */}
        <div className="flex flex-col gap-4 text-left">
          <Link to="/" className="text-2xl font-serif tracking-[0.2em] font-semibold text-gold-gradient mb-2">
            AURA
          </Link>
          <p className="text-xs leading-relaxed text-white/50 max-w-sm">
            Crafting the future of luxury wear. We curate premium sneakers, jackets, watches, and accessories from global designers. Designed to embody clean aesthetics and unparalleled craft.
          </p>
        </div>

        {/* Categories Column */}
        <div className="flex flex-col gap-4 text-left">
          <h4 className="text-[10px] tracking-[0.25em] text-white uppercase font-bold">Collections</h4>
          <ul className="flex flex-col gap-2.5 text-xs">
            <li><Link to="/shop?category=Clothing" className="hover:text-gold transition-colors duration-200">Clothing & Apparel</Link></li>
            <li><Link to="/shop?category=Watches" className="hover:text-gold transition-colors duration-200">Luxury Watches</Link></li>
            <li><Link to="/shop?category=Perfumes" className="hover:text-gold transition-colors duration-200">Fragrances & Colognes</Link></li>
            <li><Link to="/shop?category=Sunglasses" className="hover:text-gold transition-colors duration-200">Acetate Sunglasses</Link></li>
          </ul>
        </div>

        {/* Customer Care Column */}
        <div className="flex flex-col gap-4 text-left">
          <h4 className="text-[10px] tracking-[0.25em] text-white uppercase font-bold">Customer Care</h4>
          <ul className="flex flex-col gap-2.5 text-xs">
            <li><Link to="/profile" className="hover:text-gold transition-colors duration-200">Order Tracking</Link></li>
            <li><a href="#returns" className="hover:text-gold transition-colors duration-200">Returns & Exchanges</a></li>
            <li><a href="#sizing" className="hover:text-gold transition-colors duration-200">Sizing Guides</a></li>
            <li><a href="#support" className="hover:text-gold transition-colors duration-200">Contact Atelier</a></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="flex flex-col gap-4 text-left">
          <h4 className="text-[10px] tracking-[0.25em] text-white uppercase font-bold">Newsletter</h4>
          <p className="text-xs text-white/50">Subscribe to receive exclusive access to early campaigns and collection drops.</p>
          
          {submitted ? (
            <div className="p-3 bg-gold/10 border border-gold/20 text-gold text-xs rounded-md">
              Welcome to the AURA Atelier. Check your inbox soon.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <div className="relative border-b border-white/20 hover:border-white/55 transition-colors pb-1.5 flex items-center">
                <input
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent border-none text-xs text-white focus:outline-none focus:ring-0 placeholder-white/30 flex-grow"
                />
                <button type="submit" className="text-white/60 hover:text-gold transition-colors p-1" aria-label="Subscribe font">
                  <Send size={12} />
                </button>
              </div>
              {error && <span className="text-[10px] text-red-500">{error}</span>}
            </form>
          )}

          {/* Social Icons */}
          <div className="flex gap-4 mt-2">
            <a href="#instagram" className="text-white/40 hover:text-gold transition-colors" aria-label="Instagram page link">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a href="#twitter" className="text-white/40 hover:text-gold transition-colors" aria-label="Twitter handle page link">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>
            <a href="#facebook" className="text-white/40 hover:text-gold transition-colors" aria-label="Facebook handle page link">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
          </div>
        </div>

      </div>

      {/* Copyright Footer */}
      <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] tracking-widest text-white/30 gap-4">
        <span>© 2026 AURA ATELIER. ALL RIGHTS RESERVED.</span>
        <div className="flex gap-6">
          <a href="#privacy" className="hover:text-white transition-colors">PRIVACY POLICY</a>
          <a href="#terms" className="hover:text-white transition-colors">TERMS & CONDITIONS</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
