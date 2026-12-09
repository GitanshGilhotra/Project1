import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundFx } from '../../utils/sound';

const MOODS = [
  { id: 'happy', emoji: '😺', label: 'Happy Kitty', line: 'Happy Birthday Malkin Ji! 🎉' },
  { id: 'blush', emoji: '😻', label: 'Blushing', line: 'Chand bhi sharma jaaye aapse! 😚' },
  { id: 'shy', emoji: '🙈', label: 'Peek-a-Boo', line: 'Hayee itni cuteness! 💕' },
  { id: 'sleepy', emoji: '😴', label: 'Sleepy Bunny', line: 'Zzz... dreaming of Rasmalai 🍮' },
  { id: 'party', emoji: '🐰', label: 'Dance Party', line: 'Bunny + Teddy Birthday Party! 🎶' }
];

export const CuteCompanions = () => {
  const [moodIdx, setMoodIdx] = useState(0);
  const [showBubble, setShowBubble] = useState(false);

  // Idle sleepy transition every 25s unless tapped
  useEffect(() => {
    const t = setInterval(() => {
      setMoodIdx((m) => (m === 0 ? 3 : m));
    }, 25000);
    return () => clearInterval(t);
  }, []);

  const cycleMood = () => {
    soundFx.playPop(620);
    setMoodIdx((prev) => (prev + 1) % MOODS.length);
    setShowBubble(true);
    setTimeout(() => setShowBubble(false), 3200);
  };

  const mood = MOODS[moodIdx];

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      <AnimatePresence>
        {showBubble && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            className="max-w-[210px] px-3.5 py-2 rounded-2xl rounded-br-sm bg-white text-[#831843] text-xs font-outfit font-bold shadow-xl border border-rose-200"
          >
            {mood.line}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={cycleMood}
        animate={
          mood.id === 'party'
            ? { y: [0, -10, 0], rotate: [-8, 8, -8] }
            : { y: [0, -4, 0] }
        }
        transition={{ duration: mood.id === 'party' ? 0.65 : 2.6, repeat: Infinity }}
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.9 }}
        className="px-3.5 py-2 rounded-full bg-slate-900/80 backdrop-blur-xl border border-pink-300/50 shadow-2xl flex items-center gap-2 cursor-pointer"
        title="Tap Mood Kitty & Bunny Companion!"
      >
        <span className="text-2xl">{mood.emoji}</span>
        <span className="hidden sm:inline text-xs font-outfit font-bold text-pink-100">
          {mood.label}
        </span>
      </motion.button>
    </div>
  );
};
