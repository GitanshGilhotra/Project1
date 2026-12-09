import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundFx } from '../../utils/sound';
import { Sparkles } from 'lucide-react';

const MIRROR_WHISPERS = [
  'Aaj chand bhi aapse permission lekar nikla hai! 🌙👑',
  'Mirror report: Nazar utarni padegi bhyii — Sundarta Ki Devi! 🧿✨',
  'Alert: Cutie Pieeeee ke outfits dekh ke temperature badh gaya hai! 🔥😚',
  'Chand bhi aapse sundarta udhar maange aur kahe — aaj main itni pyari lag rahi hoon! 💖',
  'Bemisaal, Lajawaab, Noor-e-Nazar — literally pure universe mein #1! 🌟',
  'Mirror says: Meri Malkin Ji ki ek smile hi poora sukoon hai! 💕🍮'
];

export const MagicMirror = () => {
  const [idx, setIdx] = useState(0);
  const [sparkling, setSparkling] = useState(false);

  const tapMirror = () => {
    soundFx.playChime();
    setSparkling(true);
    setIdx((prev) => (prev + 1) % MIRROR_WHISPERS.length);
    setTimeout(() => setSparkling(false), 700);
  };

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto text-center">
      <div className="space-y-3 mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/40 text-sm font-semibold">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Magic Compliment Mirror 🪞</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Tap The Royal Mirror, Sundarta Ki Devi ✨
        </h2>
      </div>

      <motion.div
        onClick={tapMirror}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="mx-auto max-w-sm rounded-[50%_50%_46%_46%] p-4 bg-gradient-to-br from-amber-300 via-yellow-500 to-amber-600 shadow-[0_0_55px_rgba(251,191,36,0.4)] cursor-pointer relative"
      >
        {/* Coquette Bow Top */}
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-4xl drop-shadow">🎀</div>

        {/* Glass Surface */}
        <div className="rounded-[50%_50%_46%_46%] bg-gradient-to-b from-pink-100 via-rose-50 to-purple-100 p-8 sm:p-10 min-h-[340px] flex flex-col items-center justify-center space-y-4 border-4 border-amber-100 relative overflow-hidden text-[#6b1839]">
          {/* Shimmer sweep */}
          <motion.div
            animate={sparkling ? { x: ['-120%', '160%'] } : {}}
            transition={{ duration: 0.65 }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/80 to-transparent -skew-x-12 pointer-events-none"
          />

          <div className="text-4xl">🪞👑✨</div>

          <AnimatePresence mode="wait">
            <motion.p
              key={idx}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              className="font-romance italic font-bold text-2xl sm:text-3xl leading-snug"
            >
              "{MIRROR_WHISPERS[idx]}"
            </motion.p>
          </AnimatePresence>

          <span className="text-xs font-outfit font-bold uppercase tracking-widest text-rose-500 pt-2">
            Tap Mirror For More Magic 🪄
          </span>
        </div>
      </motion.div>
    </section>
  );
};
