import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const LoadingScreen = ({ isLoading, onFinished }) => {
  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => {
        if (onFinished) onFinished();
      }, 2400); // Plays for 2.4s
      return () => clearTimeout(timer);
    }
  }, [isLoading, onFinished]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            y: -100,
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black"
        >
          {/* Decorative background grid */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]"></div>

          <div className="relative flex flex-col items-center">
            {/* Elegant outer geometric shape */}
            <motion.div 
              initial={{ rotate: 0, scale: 0.8, opacity: 0 }}
              animate={{ rotate: 360, scale: 1, opacity: 1 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="w-24 h-24 border border-luxury-gold/20 rounded-full flex items-center justify-center relative mb-6"
            >
              {/* Rotating Gold Accent Ring */}
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: -360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-t-2 border-r-2 border-transparent border-t-luxury-gold border-r-luxury-gold rounded-full"
              ></motion.div>
              
              <span className="font-display font-light text-2xl text-luxury-gold tracking-widest">A</span>
            </motion.div>

            {/* Glowing Brand Name */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-4xl md:text-5xl font-display font-extralight tracking-[0.5em] text-white uppercase text-center pl-[0.5em]"
            >
              Aurum
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="text-xs uppercase tracking-[0.3em] text-luxury-gold mt-3 font-sans"
            >
              Haute Couture
            </motion.p>
          </div>

          {/* Luxury loading bar indicator */}
          <div className="w-48 h-[1px] bg-white/10 mt-16 rounded-full overflow-hidden relative">
            <motion.div
              initial={{ left: "-100%" }}
              animate={{ left: "100%" }}
              transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
              className="absolute top-0 bottom-0 w-2/3 bg-gradient-to-r from-transparent via-luxury-gold to-transparent"
            ></motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
