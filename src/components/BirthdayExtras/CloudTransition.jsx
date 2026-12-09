import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Soft Kawaii Pastel Clouds + Sleeping Bunny on Cloud parting curtain
export const CloudTransition = ({ active }) => (
  <AnimatePresence>
    {active && (
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45 }}
        className="fixed inset-0 z-50 pointer-events-none flex overflow-hidden"
      >
        {/* Left Pastel Cloud Curtain */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: '-105%' }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="w-1/2 h-full bg-gradient-to-r from-[#ffe4f0] via-[#fbcfe8] to-[#fff5f7] relative flex items-center justify-end shadow-2xl"
        >
          <div className="w-32 h-32 rounded-full bg-white/70 -mr-14 blur-md" />
          <div className="absolute top-1/4 -right-12 w-40 h-40 rounded-full bg-[#fff1f2] blur-sm" />
          <div className="absolute bottom-1/4 -right-10 w-36 h-36 rounded-full bg-[#fce7f3] blur-sm" />
        </motion.div>

        {/* Right Pastel Cloud Curtain */}
        <motion.div
          initial={{ x: '0%' }}
          animate={{ x: '105%' }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="w-1/2 h-full bg-gradient-to-l from-[#ffe4f0] via-[#fbcfe8] to-[#fff5f7] relative flex items-center justify-start shadow-2xl"
        >
          <div className="w-32 h-32 rounded-full bg-white/70 -ml-14 blur-md" />
          <div className="absolute top-1/3 -left-12 w-40 h-40 rounded-full bg-[#fff1f2] blur-sm" />
          <div className="absolute bottom-1/3 -left-10 w-36 h-36 rounded-full bg-[#fce7f3] blur-sm" />
        </motion.div>

        {/* Center Sleeping Bunny on Cloud Badge */}
        <motion.div
          initial={{ opacity: 1, scale: 0.92 }}
          animate={{ opacity: 0, scale: 1.15 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2"
        >
          <div className="text-4xl animate-bounce">🐰☁️💖</div>
          <span className="px-6 py-2.5 rounded-full bg-white/95 text-[#9d174d] font-romance italic font-bold text-xl sm:text-2xl shadow-xl border border-rose-200">
            ✨ Padhariye Maharani Saheba 👑 ✨
          </span>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);
