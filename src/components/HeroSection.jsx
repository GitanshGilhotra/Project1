import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { maharaniiConfig } from '../data/config';
import { soundFx } from '../utils/sound';
import { Heart, Sparkles, Crown, Cake, BookOpen } from 'lucide-react';

export const HeroSection = ({ onEnterHeart, onOpenStory, timeOfDay, setTimeOfDay }) => {
  const [subIndex, setSubIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSubIndex((prev) => (prev + 1) % maharaniiConfig.subtitles.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const handleEnter = () => {
    soundFx.playChime();
    confetti({ particleCount: 90, spread: 90, origin: { y: 0.6 } });
    if (onEnterHeart) onEnterHeart();
    const firstEl = document.getElementById('scratch-section') || document.getElementById('gallery-section');
    if (firstEl) {
      firstEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-24 pb-16 overflow-hidden">
      {/* Time of Day Cycle Switcher floating top right */}
      <div className="absolute top-20 right-4 sm:top-6 sm:right-6 z-30 flex items-center gap-1.5 glass-card px-3 py-1.5 rounded-full border border-white/20">
        <button
          onClick={() => setTimeOfDay('day')}
          className={`px-2.5 py-1 text-xs rounded-full transition-all cursor-pointer ${timeOfDay === 'day' ? 'bg-pink-500 text-white font-bold' : 'text-pink-200'}`}
        >
          ☀️ Day
        </button>
        <button
          onClick={() => setTimeOfDay('sunset')}
          className={`px-2.5 py-1 text-xs rounded-full transition-all cursor-pointer ${timeOfDay === 'sunset' ? 'bg-purple-600 text-white font-bold' : 'text-purple-200'}`}
        >
          🌅 Sunset
        </button>
        <button
          onClick={() => setTimeOfDay('night')}
          className={`px-2.5 py-1 text-xs rounded-full transition-all cursor-pointer ${timeOfDay === 'night' ? 'bg-indigo-900 text-white font-bold' : 'text-indigo-200'}`}
        >
          🌙 Night
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="max-w-4xl w-full mx-auto"
      >
        {/* Main Glass Card */}
        <div className="glass-card-glow p-8 md:p-14 rounded-3xl border-2 border-pink-400/40 relative overflow-hidden backdrop-blur-xl">
          {/* Top Floating Badge */}
          <motion.div
            animate={{ scale: [1, 1.07, 1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-pink-500/20 border border-pink-300/40 text-pink-200 text-sm md:text-base font-semibold mb-6 shadow-lg"
          >
            <Cake className="w-5 h-5 text-amber-300 animate-bounce" />
            <span>Birthday Wonderland 🎂👑</span>
            <Sparkles className="w-4 h-4 text-pink-300" />
          </motion.div>

          {/* Heading with Kinetic Wave Letters & Hand-Drawn Wavy Underline */}
          <div className="mb-3 inline-block">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-wide leading-tight flex flex-wrap justify-center gap-x-3">
              {'Happy Birthday!'.split(' ').map((word, wi) => (
                <span key={wi} className="inline-flex">
                  {word.split('').map((ch, ci) => (
                    <motion.span
                      key={ci}
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 2.2, delay: (wi * 6 + ci) * 0.06, repeat: Infinity, ease: 'easeInOut' }}
                      className="inline-block"
                    >
                      {ch}
                    </motion.span>
                  ))}
                </span>
              ))}
              <span>🎉🎂</span>
            </h1>
            <motion.svg viewBox="0 0 320 16" className="w-56 sm:w-72 mx-auto mt-1">
              <motion.path
                d="M5 10 Q45 2 85 10 T165 10 T245 10 T315 10"
                stroke="#f9a8d4"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.4, ease: 'easeOut' }}
              />
            </motion.svg>
          </div>

          <p className="text-2xl md:text-3xl font-cursive text-pink-200 mb-3">
            Welcome {maharaniiConfig.name} ({maharaniiConfig.petName})
          </p>

          <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-amber-200 glow-text-pink mb-6">
            {maharaniiConfig.title}
          </h2>

          {/* Rotating Subtitle */}
          <div className="h-14 flex items-center justify-center mb-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={subIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="text-xl md:text-3xl font-cursive font-bold text-pink-300 flex items-center gap-2"
              >
                <Crown className="w-6 h-6 text-amber-300" />
                <span>{maharaniiConfig.subtitles[subIndex]}</span>
                <Heart className="w-6 h-6 text-pink-400 fill-pink-400 animate-pulse" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Tagline */}
          <p className="text-base md:text-xl text-purple-200/90 font-outfit max-w-xl mx-auto mb-9 leading-relaxed">
            "{maharaniiConfig.heroTagline}"
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <motion.button
              onClick={handleEnter}
              whileHover={{ scale: 1.06, boxShadow: '0 0 40px rgba(255, 77, 141, 0.8)' }}
              whileTap={{ scale: 0.95 }}
              className="group relative inline-flex items-center gap-3 px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 rounded-full shadow-2xl overflow-hidden cursor-pointer border border-pink-300/40"
            >
              <span className="absolute inset-0 bg-white/20 group-hover:translate-x-full transition-transform duration-700 ease-out -skew-x-12" />
              <Heart className="w-6 h-6 text-white fill-white group-hover:scale-125 transition-transform" />
              <span>{maharaniiConfig.enterButtonText}</span>
              <Sparkles className="w-5 h-5 text-amber-200" />
            </motion.button>

            {onOpenStory && (
              <motion.button
                onClick={onOpenStory}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-6 py-4 text-base font-bold text-pink-100 bg-white/10 hover:bg-white/20 rounded-full border border-pink-300/40 cursor-pointer"
              >
                <BookOpen className="w-5 h-5 text-amber-300" />
                <span>Replay Birthday Story 📖</span>
              </motion.button>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
