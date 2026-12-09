import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { soundFx } from '../../utils/sound';
import { Sparkles } from 'lucide-react';

const ANNOUNCEMENTS = [
  'Attention Everyone! Our Maharani Saheba Has Arrived! 👑🎉',
  'Malkin Ji, a special teddy delivery of hugs & Rasmalai has arrived! 🧸🍮',
  'Madam Ji, your royal birthday cake & unlimited pampering are ready! 🎂✨',
  'Cutie Pieeeee, you officially won the Cutest Girl in the Universe Award! 🏆💖',
  'Your Highness, tap the dancing teddy bear for a bonus birthday kiss! 😚💋'
];

export const TeddyDelivery = () => {
  const [msgIndex, setMsgIndex] = useState(0);
  const [deliveries, setDeliveries] = useState(0);
  const [dancing, setDancing] = useState(false);

  const tapTeddy = () => {
    soundFx.playChime();
    setDancing(true);
    setDeliveries((d) => d + 1);
    setMsgIndex((i) => (i + 1) % ANNOUNCEMENTS.length);
    confetti({ particleCount: 35, spread: 70, origin: { y: 0.7 } });
    setTimeout(() => setDancing(false), 1200);
  };

  return (
    <section className="py-6 px-4 max-w-4xl mx-auto">
      <div className="glass-card-glow rounded-3xl p-5 sm:p-6 border border-pink-400/45 flex flex-col sm:flex-row items-center justify-between gap-4 overflow-hidden">
        <div className="flex items-center gap-4">
          <motion.button
            onClick={tapTeddy}
            animate={
              dancing
                ? { rotate: [0, -18, 18, -14, 14, 0], scale: [1, 1.25, 1] }
                : { y: [0, -6, 0], rotate: [-3, 3, -3] }
            }
            transition={{ duration: dancing ? 0.8 : 2.2, repeat: dancing ? 0 : Infinity }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-200/30 to-pink-500/30 border border-amber-300/50 flex items-center justify-center text-4xl shadow-lg cursor-pointer shrink-0"
            title="Tap Teddy For Delivery!"
          >
            🧸
          </motion.button>

          <div className="text-left space-y-1">
            <span className="text-[11px] uppercase tracking-widest text-amber-300 font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Teddy Bear Delivery Service • Delivered: {deliveries} 🎁</span>
            </span>
            <AnimatePresence mode="wait">
              <motion.p
                key={msgIndex}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="text-sm sm:text-base font-bold font-outfit text-white"
              >
                "{ANNOUNCEMENTS[msgIndex]}"
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <button
          onClick={tapTeddy}
          className="px-5 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-amber-400 text-white font-outfit font-bold text-xs sm:text-sm shadow cursor-pointer shrink-0 hover:scale-105 transition-transform"
        >
          Accept Delivery 🎁
        </button>
      </div>
    </section>
  );
};
