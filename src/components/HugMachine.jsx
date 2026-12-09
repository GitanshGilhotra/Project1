import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundFx } from '../utils/sound';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, Smile } from 'lucide-react';

export const HugMachine = () => {
  const [isHugging, setIsHugging] = useState(false);

  const triggerHug = () => {
    soundFx.playHugSound();
    setIsHugging(true);

    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100, 50, 200]);
    }

    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 }
    });

    setTimeout(() => {
      setIsHugging(false);
    }, 4000);
  };

  return (
    <section className="py-12 px-4 max-w-xl mx-auto text-center">
      <motion.button
        whileHover={{ scale: 1.08, boxShadow: "0 0 35px rgba(255, 77, 141, 0.7)" }}
        whileTap={{ scale: 0.94 }}
        onClick={triggerHug}
        className="w-full py-6 px-8 rounded-3xl glass-card-glow border-2 border-pink-400/50 flex items-center justify-center gap-4 text-2xl font-bold font-cursive text-pink-200 cursor-pointer shadow-2xl"
      >
        <Smile className="w-8 h-8 text-pink-400 animate-bounce" />
        <span>Need A Hug? 🤗</span>
        <Sparkles className="w-6 h-6 text-amber-300" />
      </motion.button>

      {/* Hug Full Screen Overlay */}
      <AnimatePresence>
        {isHugging && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-pink-950/80 backdrop-blur-2xl p-6 text-center space-y-6"
            onClick={() => setIsHugging(false)}
          >
            <motion.div
              animate={{ scale: [1, 1.4, 1], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-8xl md:text-9xl"
            >
              🤗🤗🤗
            </motion.div>

            <h2 className="text-3xl md:text-5xl font-extrabold font-cursive text-white glow-text-pink">
              Sending Biggest Huggggggg! 🤗❤️
            </h2>

            <p className="text-xl font-outfit text-pink-200 font-medium">
              Squeezing you tight with endless love! 💕✨
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
