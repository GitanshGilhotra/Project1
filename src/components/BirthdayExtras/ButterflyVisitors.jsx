import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { soundFx } from '../../utils/sound';

const INITIAL_BUTTERFLIES = [
  { id: 1, startX: 10, startY: 22, color: '#f472b6', dur: 14 },
  { id: 2, startX: 82, startY: 28, color: '#c084fc', dur: 17 },
  { id: 3, startX: 18, startY: 72, color: '#fb7185', dur: 15 },
  { id: 4, startX: 76, startY: 68, color: '#fde047', dur: 16 }
];

export const ButterflyVisitors = () => {
  const [burstIds, setBurstIds] = useState([]);

  const handleButterflyClick = (id, e) => {
    soundFx.playChime();
    setBurstIds((prev) => [...prev, id]);
    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 25,
      spread: 60,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight
      },
      colors: ['#ff4d8d', '#f9a8d4', '#fde047']
    });

    // Respawn gently after 5s
    setTimeout(() => {
      setBurstIds((prev) => prev.filter((x) => x !== id));
    }, 5000);
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {INITIAL_BUTTERFLIES.map((b, i) => {
        const isBurst = burstIds.includes(b.id);
        return (
          <AnimatePresence key={b.id}>
            {!isBurst && (
              <motion.button
                onClick={(e) => handleButterflyClick(b.id, e)}
                initial={{ left: `${b.startX}vw`, top: `${b.startY}vh`, opacity: 0.85 }}
                animate={{
                  left: [`${b.startX}vw`, `${(b.startX + 24) % 90}vw`, `${b.startX}vw`],
                  top: [`${b.startY}vh`, `${(b.startY + 18) % 85}vh`, `${b.startY}vh`],
                  rotate: [0, 12, -12, 0]
                }}
                exit={{ scale: 1.8, opacity: 0 }}
                transition={{ duration: b.dur, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                className="pointer-events-auto absolute text-2xl sm:text-3xl cursor-pointer select-none filter drop-shadow-md hover:scale-125 transition-transform"
                title="Tap butterfly for hearts! 🦋💖"
              >
                <motion.span
                  animate={{ scaleX: [1, 0.45, 1] }}
                  transition={{ duration: 0.35, repeat: Infinity }}
                  className="inline-block"
                  style={{ textShadow: `0 0 10px ${b.color}` }}
                >
                  🦋
                </motion.span>
              </motion.button>
            )}
          </AnimatePresence>
        );
      })}
    </div>
  );
};
