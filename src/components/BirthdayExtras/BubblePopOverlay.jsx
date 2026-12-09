import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundFx } from '../../utils/sound';

const BUBBLES = [
  { id: 1, left: '6%', size: 42, dur: 11, delay: 0 },
  { id: 2, left: '22%', size: 32, dur: 13, delay: 2 },
  { id: 3, left: '78%', size: 38, dur: 12, delay: 1 },
  { id: 4, left: '90%', size: 46, dur: 14, delay: 3 },
  { id: 5, left: '54%', size: 28, dur: 10, delay: 4 }
];

export const BubblePopOverlay = () => {
  const [poppedHearts, setPoppedHearts] = useState([]);

  const popBubble = (b, e) => {
    soundFx.playPop(720);
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setPoppedHearts((prev) => [
      ...prev.slice(-8),
      { id, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
    ]);
    setTimeout(() => {
      setPoppedHearts((prev) => prev.filter((h) => h.id !== id));
    }, 900);
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {BUBBLES.map((b) => (
        <motion.button
          key={b.id}
          onClick={(e) => popBubble(b, e)}
          initial={{ y: '108vh', x: b.left }}
          animate={{ y: '-12vh' }}
          transition={{ duration: b.dur, repeat: Infinity, delay: b.delay, ease: 'linear' }}
          whileTap={{ scale: 1.5, opacity: 0 }}
          style={{ width: b.size, height: b.size, left: b.left }}
          className="pointer-events-auto absolute rounded-full border border-white/60 bg-gradient-to-br from-white/35 via-pink-200/20 to-purple-200/20 backdrop-blur-[2px] shadow-[inset_0_2px_6px_rgba(255,255,255,0.8)] cursor-pointer hover:scale-110 transition-transform"
          title="Pop bubble! 🫧💖"
        >
          <span className="block w-2.5 h-2.5 rounded-full bg-white/75 ml-2 mt-1.5" />
        </motion.button>
      ))}

      <AnimatePresence>
        {poppedHearts.map((h) => (
          <motion.div
            key={h.id}
            initial={{ opacity: 1, scale: 0.6, x: h.x - 12, y: h.y - 12 }}
            animate={{ opacity: 0, scale: 1.7, y: h.y - 55 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75 }}
            className="fixed text-xl select-none"
          >
            💖✨
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
