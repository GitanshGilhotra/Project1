import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { maharaniiConfig } from '../data/config';
import { soundFx } from '../utils/sound';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, X } from 'lucide-react';

export const DoYouLoveMe = () => {
  const [noIndex, setNoIndex] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [noRotate, setNoRotate] = useState(0);
  const [noScale, setNoScale] = useState(1);
  const [showYesModal, setShowYesModal] = useState(false);

  const handleNoHover = () => {
    soundFx.playSqueak();
    // Random position within offset bounds
    const randomX = (Math.random() * 260 - 130);
    const randomY = (Math.random() * 200 - 100);
    const randomRot = Math.random() * 30 - 15;
    const randomSc = Math.random() * 0.4 + 0.8;

    setNoPos({ x: randomX, y: randomY });
    setNoRotate(randomRot);
    setNoScale(randomSc);
    setNoIndex((prev) => (prev + 1) % maharaniiConfig.noButtonStages.length);
  };

  const handleYesClick = () => {
    soundFx.playChime();
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 }
    });
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 120,
        origin: { y: 0.4 }
      });
    }, 400);

    setShowYesModal(true);
  };

  return (
    <section className="py-20 px-4 max-w-3xl mx-auto text-center relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass-card-glow p-8 md:p-14 rounded-3xl border-2 border-pink-400/50 space-y-8 relative overflow-hidden"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-400/30 text-sm font-semibold">
          <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
          <span>The Ultimate Question 🥹❤️</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold font-cursive text-white glow-text-pink">
          Do You Love Me? 🥹❤️
        </h2>

        <p className="text-pink-200/80 font-outfit text-base md:text-lg">
          (Choose wisely, my Maharanii Sahebaa! 😉)
        </p>

        {/* Buttons Container */}
        <div className="relative flex flex-wrap items-center justify-center gap-6 pt-4 min-h-[120px]">
          {/* YES Button */}
          <motion.button
            whileHover={{ scale: 1.15, boxShadow: "0 0 40px rgba(255, 77, 141, 0.9)" }}
            whileTap={{ scale: 0.9 }}
            onClick={handleYesClick}
            className="px-10 py-4 text-2xl font-extrabold text-white bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 rounded-full shadow-2xl border-2 border-pink-300/60 cursor-pointer flex items-center gap-3 z-10"
          >
            <Heart className="w-7 h-7 text-white fill-white animate-pulse" />
            <span>YES 💖</span>
          </motion.button>

          {/* ESCAPING NO Button */}
          <motion.button
            animate={{
              x: noPos.x,
              y: noPos.y,
              rotate: noRotate,
              scale: noScale
            }}
            transition={{ type: 'spring', damping: 15, stiffness: 200 }}
            onMouseEnter={handleNoHover}
            onClick={handleNoHover}
            onTouchStart={handleNoHover}
            className="px-6 py-3 text-lg font-bold text-gray-200 bg-white/10 hover:bg-white/20 rounded-full border border-white/20 shadow-lg cursor-pointer transition-colors"
          >
            {maharaniiConfig.noButtonStages[noIndex]}
          </motion.button>
        </div>
      </motion.div>

      {/* Celebration YES Modal */}
      <AnimatePresence>
        {showYesModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
            onClick={() => setShowYesModal(false)}
          >
            <motion.div
              initial={{ scale: 0.7, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.7, y: 30 }}
              className="relative max-w-lg w-full glass-card-glow p-8 md:p-12 rounded-3xl border-2 border-pink-400 text-center space-y-6"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowYesModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-pink-500/20 text-pink-200 hover:bg-pink-500/40 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <motion.div
                animate={{ scale: [1, 1.25, 1], rotate: [0, 10, -10, 0] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="text-7xl"
              >
                😭💕💕💕
              </motion.div>

              <h3 className="text-3xl md:text-4xl font-extrabold font-cursive glow-text-pink text-pink-300">
                {maharaniiConfig.yesResponse.title}
              </h3>

              <p className="text-xl font-bold font-outfit text-amber-200 glow-text-gold">
                {maharaniiConfig.yesResponse.subtitle}
              </p>

              <p className="text-base md:text-lg font-outfit text-white/90 leading-relaxed">
                {maharaniiConfig.yesResponse.description}
              </p>

              <div className="inline-block px-5 py-2 rounded-full bg-pink-500/30 text-pink-200 font-bold border border-pink-400/40">
                {maharaniiConfig.yesResponse.badge}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
