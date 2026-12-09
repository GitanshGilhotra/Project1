import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useRewards } from '../../context/RewardContext';
import { soundFx } from '../../utils/sound';
import { PartyPopper, RotateCcw } from 'lucide-react';

const REWARDS = [
  '🍬 Unlimited Rasmalai Pass!',
  '💋 1000x Gilli Puchie Coupon!',
  '🫂 First-Meet Tightest Hug!'
];

export const PinataSmash = () => {
  const { awardStamp } = useRewards();
  const [hits, setHits] = useState(0);
  const [wobble, setWobble] = useState(false);
  const maxHits = 6;
  const broken = hits >= maxHits;

  const hitPinata = () => {
    if (broken) return;
    const next = hits + 1;
    setHits(next);
    setWobble(true);
    setTimeout(() => setWobble(false), 320);

    if (next < maxHits) {
      soundFx.playPop(420 + next * 55);
      confetti({ particleCount: 15, spread: 45, origin: { y: 0.6 } });
    } else {
      soundFx.playChime();
      awardStamp('pinata');
      confetti({
        particleCount: 160,
        spread: 130,
        origin: { y: 0.55 },
        colors: ['#ff4d8d', '#fde047', '#34d399', '#60a5fa', '#c084fc']
      });
    }
  };

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto text-center">
      <div className="glass-card-glow rounded-3xl p-8 sm:p-12 border-2 border-pink-400/40 space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/40 text-sm font-semibold">
          <PartyPopper className="w-4 h-4 text-amber-300" />
          <span>Heart-Shaped Birthday Piñata 🪅</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Tap To Smash The Birthday Piñata! 💥
        </h2>

        {/* Progress Bar */}
        <div className="max-w-xs mx-auto space-y-1.5">
          <div className="w-full h-3.5 bg-white/10 rounded-full overflow-hidden border border-pink-300/30">
            <div
              className="h-full bg-gradient-to-r from-amber-400 via-pink-500 to-rose-500 transition-all duration-200"
              style={{ width: `${(hits / maxHits) * 100}%` }}
            />
          </div>
          <p className="text-xs font-outfit text-pink-200">
            {broken ? 'SMASHED! Candies & Gifts Everywhere! 🍬🎉' : `Tap Power: ${hits} / ${maxHits}`}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!broken ? (
            <motion.button
              key="pinata"
              onClick={hitPinata}
              animate={
                wobble
                  ? { rotate: [-18, 18, -12, 12, 0], scale: [1, 1.15, 0.92, 1] }
                  : { rotate: [-4, 4, -4] }
              }
              transition={wobble ? { duration: 0.3 } : { duration: 2.5, repeat: Infinity }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.88 }}
              className="mx-auto block cursor-pointer select-none focus:outline-none"
            >
              {/* Hanging String + Colorful Striped Heart Piñata */}
              <div className="w-1 h-8 bg-amber-300 mx-auto" />
              <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-gradient-to-br from-pink-500 via-amber-400 to-purple-500 border-4 border-white shadow-[0_0_40px_rgba(255,77,141,0.55)] flex flex-col items-center justify-center relative overflow-hidden">
                <span className="text-7xl drop-shadow">🪅</span>
                <span className="text-xs font-bold font-outfit bg-white/25 px-3 py-0.5 rounded-full text-white mt-1">
                  {hits === 0 ? 'TAP ME!' : hits < 4 ? 'CRACKING!' : 'ALMOST! 💥'}
                </span>
              </div>
            </motion.button>
          ) : (
            <motion.div
              key="exploded"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="space-y-5 py-2"
            >
              <div className="text-5xl">🍬🍭🍫🎉💖</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
                {REWARDS.map((r, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-white/15 border border-amber-300/50 text-white font-outfit font-bold text-sm shadow-lg"
                  >
                    {r}
                  </div>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-amber-200 font-bold">
                🏆 "Piñata Smasher" Stamp Unlocked in your Royal Passport! 🪅💖
              </p>
              <button
                onClick={() => setHits(0)}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-pink-100 text-xs font-bold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Hang Another Piñata</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
