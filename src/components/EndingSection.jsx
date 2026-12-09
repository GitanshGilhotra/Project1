import React from 'react';
import { motion } from 'framer-motion';
import { soundFx } from '../utils/sound';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Crown } from 'lucide-react';

export const EndingSection = () => {
  const handleHeartRain = () => {
    soundFx.playChime();
    confetti({
      particleCount: 100,
      spread: 120,
      origin: { y: 0.2 },
      colors: ['#ff4d8d', '#cfa7ff', '#ffd700', '#ffffff']
    });
  };

  return (
    <section className="py-24 px-4 max-w-4xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass-card-glow p-10 md:p-16 rounded-3xl border-2 border-pink-400/50 space-y-8 relative overflow-hidden"
      >
        <div className="flex items-center justify-center gap-2">
          <Crown className="w-8 h-8 text-amber-300 animate-bounce" />
          <Heart className="w-8 h-8 text-pink-400 fill-pink-400 animate-pulse" />
          <Crown className="w-8 h-8 text-amber-300 animate-bounce" />
        </div>

        <h2 className="text-4xl md:text-6xl font-extrabold font-cursive text-white glow-text-pink leading-tight">
          Happy Birthday & Thank You ❤️
        </h2>

        <p className="text-2xl md:text-3xl font-cursive text-pink-200 leading-relaxed max-w-xl mx-auto">
          Meri life ke inn 8 months ko itna peaceful, pyara aur yaadgar banane ke liye. Aaj aapka Birthday hai — hamesha aise hi haste rehna, Meri Maharanii, Meri Cutie Pie & Meri Pyari Rasmalai ❤️🧿♾️
        </p>

        <div className="pt-4">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={handleHeartRain}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold text-lg shadow-xl cursor-pointer inline-flex items-center gap-2 border border-pink-300/40"
          >
            <Sparkles className="w-5 h-5 text-amber-300" />
            <span>Trigger Heart Rain 💖</span>
          </motion.button>
        </div>

        <div className="pt-8 border-t border-pink-400/30 text-pink-200/70 font-outfit text-sm flex items-center justify-center gap-2">
          <span>Made With Infinite Love ❤️</span>
          <span>•</span>
          <span>Aapka Gitu • Husband & Bestie Forever</span>
        </div>
      </motion.div>
    </section>
  );
};
