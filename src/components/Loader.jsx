import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const ScreenLoader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 600);
          return 100;
        }
        // Random increments for authentic feel
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-black z-[9999] flex flex-col items-center justify-center">
      {/* Background Subtle Accent Lights */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-navy/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative flex flex-col items-center max-w-md w-full px-6">
        {/* Brand Name Logo */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl font-serif tracking-[0.2em] text-white mb-2"
        >
          A U R A
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xs tracking-[0.4em] uppercase text-gold mb-16"
        >
          Modern Luxury Atelier
        </motion.p>

        {/* Premium Loading Progress Bar */}
        <div className="w-full h-[1px] bg-white/10 relative overflow-hidden mb-6">
          <motion.div
            className="h-full bg-gradient-to-r from-gold/50 via-gold to-white"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut" }}
          />
        </div>

        {/* Counter */}
        <div className="flex items-baseline justify-between w-full text-white/40 font-mono text-sm">
          <span>INITIALIZING EXPERIENCE</span>
          <span className="text-gold font-semibold text-lg">{progress}%</span>
        </div>
      </div>
    </div>
  );
};

export const SkeletonCard = () => {
  return (
    <div className="w-full flex flex-col gap-4 p-4 border border-white/5 bg-white/2 animate-pulse rounded-lg">
      <div className="w-full aspect-[3/4] bg-white/5 rounded-md shimmer" />
      <div className="h-4 w-2/3 bg-white/10 rounded-full shimmer" />
      <div className="h-3 w-1/3 bg-white/5 rounded-full shimmer" />
      <div className="flex justify-between items-center mt-2">
        <div className="h-5 w-1/4 bg-white/10 rounded-full shimmer" />
        <div className="h-8 w-1/3 bg-white/10 rounded-md shimmer" />
      </div>
    </div>
  );
};

export const PageTransitionLoader = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-md z-[999] flex items-center justify-center"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-16 h-16">
          {/* Custom Luxury Spinning Loader */}
          <div className="absolute inset-0 border border-gold/10 rounded-full" />
          <div className="absolute inset-0 border-t-2 border-r-2 border-gold rounded-full animate-spin" />
        </div>
        <p className="text-xs uppercase tracking-[0.3em] text-gold animate-pulse">Loading Collection</p>
      </div>
    </motion.div>
  );
};
