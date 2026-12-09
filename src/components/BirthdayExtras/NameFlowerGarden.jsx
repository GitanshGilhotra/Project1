import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { soundFx } from '../../utils/sound';
import { Flower2, Sparkles } from 'lucide-react';

const NAME_LETTERS = [
  { char: 'M', flower: '🌹', word: 'Malika-e-Husn' },
  { char: 'A', flower: '🌸', word: 'Angel From Heaven' },
  { char: 'H', flower: '🌺', word: 'Hamesha Priority' },
  { char: 'A', flower: '🌷', word: 'Aankhon Ka Noor' },
  { char: 'R', flower: '🍮', word: 'Rasmalai Sweetest' },
  { char: 'A', flower: '🌻', word: 'Adorable Cutie Pie' },
  { char: 'N', flower: '🧿', word: 'Noor-e-Nazar' },
  { char: 'I', flower: '💐', word: 'Infinite Love' }
];

export const NameFlowerGarden = () => {
  const [bloomed, setBloomed] = useState([]);
  const [activeNote, setActiveNote] = useState('Tap each flower bud to bloom her royal name! 🌱');

  const bloomLetter = (idx) => {
    soundFx.playPop(540 + idx * 35);
    const item = NAME_LETTERS[idx];
    setActiveNote(`${item.char} — ${item.word} ${item.flower}`);
    if (!bloomed.includes(idx)) {
      const next = [...bloomed, idx];
      setBloomed(next);
      if (next.length === NAME_LETTERS.length) {
        soundFx.playChime();
        confetti({ particleCount: 95, spread: 90, origin: { y: 0.6 } });
      }
    }
  };

  const bloomAll = () => {
    soundFx.playChime();
    setBloomed(NAME_LETTERS.map((_, i) => i));
    setActiveNote('Full Royal Garden Bloomed For Meri Maharanii! 🌸👑✨');
    confetti({ particleCount: 110, spread: 100, origin: { y: 0.6 } });
  };

  return (
    <section className="py-16 px-4 max-w-5xl mx-auto text-center">
      <div className="glass-card-glow rounded-3xl p-7 sm:p-10 border border-pink-400/40 space-y-7">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 text-sm font-semibold">
            <Flower2 className="w-4 h-4 text-pink-300" />
            <span>Name Flower Garden 🌸</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
            Tap Each Letter To Bloom Her Garden ✨
          </h2>
        </div>

        {/* Flower Letters Row */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {NAME_LETTERS.map((item, idx) => {
            const isOpen = bloomed.includes(idx);
            return (
              <motion.button
                key={idx}
                onClick={() => bloomLetter(idx)}
                whileHover={{ scale: 1.1, y: -4 }}
                whileTap={{ scale: 0.9 }}
                className={`w-20 h-24 sm:w-24 sm:h-28 rounded-3xl border-2 flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${
                  isOpen
                    ? 'bg-gradient-to-b from-pink-500/35 to-emerald-500/25 border-pink-300 shadow-[0_0_25px_rgba(244,114,182,0.45)]'
                    : 'bg-white/10 border-white/20 hover:border-pink-300/60'
                }`}
              >
                <motion.span
                  animate={isOpen ? { scale: [0.6, 1.25, 1], rotate: [0, 12, 0] } : {}}
                  className="text-3xl"
                >
                  {isOpen ? item.flower : '🌱'}
                </motion.span>
                <span className="font-romance font-bold text-2xl text-white">
                  {item.char}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Meaning Pill + Bloom All */}
        <div className="space-y-4">
          <div className="inline-block px-6 py-2.5 rounded-full bg-white/10 border border-pink-300/30 text-pink-100 font-outfit font-bold text-sm sm:text-base">
            {activeNote}
          </div>
          <div>
            <button
              onClick={bloomAll}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-emerald-400 text-white font-outfit font-bold text-sm shadow-lg cursor-pointer hover:scale-105 transition-transform"
            >
              <Sparkles className="w-4 h-4" />
              <span>Bloom Whole Garden 🌸</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
