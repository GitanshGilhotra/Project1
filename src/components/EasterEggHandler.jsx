import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { maharaniiConfig } from '../data/config';
import { soundFx } from '../utils/sound';

export const EasterEggHandler = () => {
  const [typedBuffer, setTypedBuffer] = useState('');
  const [activeSurprise, setActiveSurprise] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // ignore modifier keys
      if (e.key.length !== 1) return;
      const char = e.key.toLowerCase();
      const updated = (typedBuffer + char).slice(-20);
      setTypedBuffer(updated);

      // Check easter egg triggers
      Object.keys(maharaniiConfig.easterEggs).forEach((key) => {
        if (updated.includes(key)) {
          soundFx.playChime();
          const message = maharaniiConfig.easterEggs[key];
          setActiveSurprise({ key, message });

          // Confetti celebration
          confetti({
            particleCount: 100,
            spread: 90,
            origin: { y: 0.6 }
          });

          // Clear buffer so it doesn't trigger repeatedly
          setTypedBuffer('');

          setTimeout(() => {
            setActiveSurprise(null);
          }, 4500);
        }
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [typedBuffer]);

  return (
    <AnimatePresence>
      {activeSurprise && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -50 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md pointer-events-auto"
          onClick={() => setActiveSurprise(null)}
        >
          <div className="glass-card-glow p-8 md:p-12 rounded-3xl max-w-lg text-center border-2 border-pink-400/50 space-y-6">
            <motion.div
              animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-6xl"
            >
              👑✨💖
            </motion.div>
            <h2 className="text-3xl md:text-4xl font-bold font-cursive glow-text-pink text-pink-300">
              Hidden Easter Egg Unlocked!
            </h2>
            <p className="text-xl md:text-2xl font-outfit text-white font-medium">
              {activeSurprise.message}
            </p>
            <p className="text-sm text-pink-200/70">
              (Click anywhere to close this secret message)
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
