import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { maharaniiConfig } from '../../data/config';
import { soundFx } from '../../utils/sound';
import { Sparkles, Star, Plus } from 'lucide-react';

export const WishJar = () => {
  const [notes, setNotes] = useState(maharaniiConfig.wishJarNotes);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeNote, setActiveNote] = useState(null);
  const [shaking, setShaking] = useState(false);
  const [customWish, setCustomWish] = useState('');
  const [collectedCount, setCollectedCount] = useState(0);

  const pullStar = () => {
    soundFx.playChime();
    setShaking(true);
    setTimeout(() => setShaking(false), 450);

    const nextIdx = (currentIndex + 1) % notes.length;
    setCurrentIndex(nextIdx);
    setActiveNote(notes[currentIndex]);
    setCollectedCount((c) => c + 1);
  };

  const addCustomWish = (e) => {
    e.preventDefault();
    const trimmed = customWish.trim();
    if (!trimmed) return;
    soundFx.playPop(640);
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
    setNotes((prev) => [trimmed, ...prev]);
    setActiveNote(`Your Wish Dropped In Jar: "${trimmed}" ✨`);
    setCustomWish('');
  };

  const jarStars = [
    { x: 24, y: 68, color: '#f472b6' },
    { x: 52, y: 74, color: '#fde047' },
    { x: 74, y: 64, color: '#a78bfa' },
    { x: 35, y: 50, color: '#60a5fa' },
    { x: 64, y: 48, color: '#34d399' },
    { x: 48, y: 34, color: '#fb7185' }
  ];

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto text-center">
      <div className="glass-card-glow p-8 md:p-12 rounded-3xl border-2 border-pink-400/40 space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 text-pink-200 border border-pink-400/30 text-sm font-semibold">
            <Star className="w-4 h-4 text-amber-300 fill-amber-300" />
            <span>Glowing Birthday Wish Jar 🫙</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
            Reasons You're Unforgettable ⭐
          </h2>
          <p className="text-pink-200/80 font-outfit text-sm sm:text-base">
            Tap the glowing jar to pull out a paper star • Stars pulled: <span className="text-amber-300 font-bold">{collectedCount}</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Interactive Glass Jar */}
          <div className="flex flex-col items-center space-y-4">
            <motion.div
              animate={
                shaking
                  ? { rotate: [0, -10, 10, -8, 8, 0], scale: [1, 1.06, 1] }
                  : { y: [0, -6, 0] }
              }
              transition={shaking ? { duration: 0.4 } : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              onClick={pullStar}
              className="relative w-44 h-56 cursor-pointer group select-none"
            >
              {/* Cork Lid */}
              <div className="w-24 h-6 mx-auto rounded-t-lg bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 border border-amber-300/60 shadow-md" />
              <div className="w-28 h-3 mx-auto rounded-full bg-white/30 backdrop-blur-md border border-white/50" />

              {/* Jar Body */}
              <div className="relative w-44 h-44 rounded-[2rem] bg-gradient-to-b from-white/15 to-pink-500/15 backdrop-blur-md border-2 border-white/40 shadow-[0_0_40px_rgba(255,77,141,0.3)] overflow-hidden">
                {/* Highlight streak */}
                <div className="absolute top-4 left-3 w-3 h-28 rounded-full bg-white/25 blur-[1px]" />
                {/* Bobbing Glowing Stars Inside */}
                {jarStars.map((st, i) => (
                  <motion.div
                    key={i}
                    style={{ left: `${st.x}%`, top: `${st.y}%`, color: st.color }}
                    animate={{ y: [-5, 5, -5], rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 2.2 + i * 0.3, repeat: Infinity }}
                    className="absolute text-2xl drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                  >
                    ★
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={pullStar}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-amber-400 text-white font-outfit font-bold shadow-lg cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Pull A Star ✨</span>
            </motion.button>
          </div>

          {/* Unfolded Paper Star Note + Add Custom Wish */}
          <div className="space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNote || 'empty'}
                initial={{ opacity: 0, scale: 0.88, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.88 }}
                className="min-h-[160px] rounded-2xl bg-[#fffdf8] text-[#5b2136] p-6 border-2 border-amber-200 shadow-xl flex flex-col items-center justify-center space-y-3"
              >
                <span className="text-3xl">⭐</span>
                <p className="font-cursive text-2xl sm:text-3xl font-bold leading-snug">
                  {activeNote || 'Tap the Wish Jar to unfold your first glowing star note! ✨'}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Drop Your Own Birthday Wish */}
            <form onSubmit={addCustomWish} className="flex gap-2">
              <input
                type="text"
                value={customWish}
                onChange={(e) => setCustomWish(e.target.value)}
                placeholder="Write a birthday wish to drop inside..."
                className="flex-1 px-4 py-2.5 rounded-full bg-white/10 border border-pink-300/30 text-white placeholder-pink-200/50 text-sm font-outfit focus:outline-none focus:border-pink-400"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-full bg-pink-500 hover:bg-pink-600 text-white font-semibold text-sm inline-flex items-center gap-1.5 cursor-pointer shadow"
              >
                <Plus className="w-4 h-4" />
                <span>Drop</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
