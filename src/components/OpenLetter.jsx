import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { maharaniiConfig } from '../data/config';
import { soundFx } from '../utils/sound';
import { Mail, Heart, Sparkles, X } from 'lucide-react';

export const OpenLetter = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    soundFx.playChime();
    setIsOpen(true);
  };

  return (
    <section className="py-20 px-4 max-w-4xl mx-auto text-center">
      <div className="space-y-4 mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-400/30 text-sm font-semibold">
          <Mail className="w-4 h-4 text-pink-400" />
          <span>Heartfelt Letter For Maharanii 📜</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Open Sealed Letter 💌
        </h2>
      </div>

      {/* Sealed Envelope Graphic */}
      <motion.div
        whileHover={{ scale: 1.05, rotate: 2 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleOpen}
        className="mx-auto max-w-md bg-gradient-to-br from-pink-400 via-rose-500 to-purple-600 p-8 rounded-3xl shadow-2xl border-4 border-white cursor-pointer relative group overflow-hidden"
      >
        <div className="aspect-[4/3] flex flex-col items-center justify-center space-y-4 border-2 border-dashed border-white/50 rounded-2xl p-6">
          <Mail className="w-20 h-20 text-white animate-bounce" />
          <h3 className="text-2xl font-bold font-cursive text-white">
            Click To Unwrap Sealed Letter 💌
          </h3>
          <span className="text-xs px-3 py-1 rounded-full bg-white/20 text-white font-semibold">
            {maharaniiConfig.letter.date}
          </span>
        </div>
      </motion.div>

      {/* Unfolding Paper Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ rotateX: -90, scale: 0.7, opacity: 0 }}
              animate={{ rotateX: 0, scale: 1, opacity: 1 }}
              exit={{ rotateX: 90, scale: 0.7, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 120 }}
              className="relative max-w-2xl w-full max-h-[85vh] flex flex-col bg-[#fffdfa] text-gray-900 p-6 sm:p-10 rounded-3xl shadow-2xl border-4 border-pink-400 text-left overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-pink-500 text-white hover:bg-pink-600 transition-colors shadow-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="border-b-2 border-pink-200 pb-4 pr-10 flex items-center justify-between shrink-0">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold font-romance italic text-pink-600">
                    {maharaniiConfig.letter.heading}
                  </h3>
                  <p className="text-xs font-outfit text-rose-400 mt-0.5">
                    Scroll down to read full letter ↓
                  </p>
                </div>
                <Heart className="w-7 h-7 text-pink-500 fill-pink-500 shrink-0" />
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y letter-scroll pr-3 py-4 text-base md:text-lg font-outfit font-medium leading-relaxed text-gray-800 whitespace-pre-line select-text">
                {maharaniiConfig.letter.body}
              </div>

              <div className="pt-4 border-t border-pink-200 text-pink-500 font-outfit text-sm font-bold shrink-0">
                {maharaniiConfig.letter.ps}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
