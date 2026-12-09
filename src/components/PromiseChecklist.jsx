import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { maharaniiConfig } from '../data/config';
import { soundFx } from '../utils/sound';
import confetti from 'canvas-confetti';
import { CheckCircle2, ShieldCheck, Heart } from 'lucide-react';

export const PromiseChecklist = () => {
  const [checkedItems, setCheckedItems] = useState(
    maharaniiConfig.promises.map(() => true)
  );

  const toggleCheck = (idx) => {
    soundFx.playPop(550);
    const updated = [...checkedItems];
    updated[idx] = !updated[idx];
    setCheckedItems(updated);

    if (updated.every(Boolean)) {
      soundFx.playChime();
      confetti({ particleCount: 60, spread: 60 });
    }
  };

  return (
    <section className="py-16 px-4 max-w-3xl mx-auto">
      <div className="glass-card p-8 md:p-12 rounded-3xl border border-pink-400/40 space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-pink-500/20 text-pink-300 text-sm font-semibold">
            <ShieldCheck className="w-4 h-4 text-pink-400" />
            <span>My Promises To You 🌸</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-cursive text-white glow-text-pink">
            Forever Checklist 👑
          </h2>
        </div>

        <div className="space-y-4">
          {maharaniiConfig.promises.map((promise, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              onClick={() => toggleCheck(idx)}
              className="glass-card p-4 rounded-xl flex items-center justify-between cursor-pointer border border-pink-400/20 hover:border-pink-400/60 transition-all"
            >
              <span className="text-base md:text-lg font-outfit text-white font-medium flex items-center gap-3">
                <Heart className="w-4 h-4 text-pink-400 fill-pink-400" />
                {promise}
              </span>
              <CheckCircle2
                className={`w-6 h-6 transition-colors ${
                  checkedItems[idx] ? 'text-pink-400 fill-pink-400/20' : 'text-gray-500'
                }`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
