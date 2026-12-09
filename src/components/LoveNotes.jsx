import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { maharaniiConfig } from '../data/config';
import { soundFx } from '../utils/sound';
import { Heart, Sparkles, RefreshCw, MessageCircleHeart } from 'lucide-react';

export const LoveNotes = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % maharaniiConfig.compliments.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    soundFx.playPop(580);
    setIndex((prev) => (prev + 1) % maharaniiConfig.compliments.length);
  };

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto text-center">
      <div className="glass-card-glow p-8 md:p-12 rounded-3xl border-2 border-pink-400/40 relative overflow-hidden">
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-400/30 text-sm font-semibold mb-6">
          <MessageCircleHeart className="w-4 h-4 text-pink-400" />
          <span>Love Notes & Daily Compliments 💌</span>
        </div>

        {/* Dynamic Note Display */}
        <div className="min-h-[120px] flex items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -10 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <p className="text-2xl md:text-4xl font-cursive font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-200 via-rose-300 to-amber-200 glow-text-pink leading-relaxed">
                "{maharaniiConfig.compliments[index]}"
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Action Button */}
        <button
          onClick={handleNext}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-pink-500/30 hover:bg-pink-500/50 text-pink-200 font-semibold border border-pink-400/40 transition-all cursor-pointer hover:scale-105 active:scale-95"
        >
          <RefreshCw className="w-4 h-4 animate-spin-slow text-pink-300" />
          <span>Next Cute Note</span>
          <Sparkles className="w-4 h-4 text-amber-300" />
        </button>
      </div>
    </section>
  );
};
