import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useRewards } from '../../context/RewardContext';
import { soundFx } from '../../utils/sound';
import { ArrowLeft, ArrowRight, ArrowDown, Gamepad2 } from 'lucide-react';

const PLUSHIES = [
  { id: 1, x: 18, emoji: '🧸', name: 'Cuddle Teddy' },
  { id: 2, x: 38, emoji: '🍮', name: 'Sweet Rasmalai' },
  { id: 3, x: 56, emoji: '👑', name: 'Royal Crown' },
  { id: 4, x: 76, emoji: '🎂', name: 'Mini Cake' },
  { id: 5, x: 88, emoji: '💖', name: 'Love Cushion' }
];

export const ClawMachine = () => {
  const { progress, addPlushie, awardStamp } = useRewards();
  const [clawX, setClawX] = useState(50);
  const [dropping, setDropping] = useState(false);
  const [lastWon, setLastWon] = useState(null);

  const moveClaw = (delta) => {
    if (dropping) return;
    soundFx.playWheelTick();
    setClawX((x) => Math.max(12, Math.min(88, x + delta)));
  };

  const dropClaw = () => {
    if (dropping) return;
    setDropping(true);
    setLastWon(null);
    soundFx.playPop(480);

    setTimeout(() => {
      // Find closest plushie
      let closest = PLUSHIES[0];
      let minDist = 999;
      for (const p of PLUSHIES) {
        const d = Math.abs(p.x - clawX);
        if (d < minDist) {
          minDist = d;
          closest = p;
        }
      }
      soundFx.playChime();
      addPlushie(`${closest.emoji} ${closest.name}`);
      awardStamp('claw_machine');
      setLastWon(closest);
      confetti({ particleCount: 70, spread: 75, origin: { y: 0.65 } });
      setDropping(false);
    }, 1150);
  };

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto text-center">
      <div className="glass-card-glow rounded-3xl p-6 sm:p-10 border-2 border-pink-400/40 space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/40 text-sm font-semibold">
          <Gamepad2 className="w-4 h-4 text-amber-300" />
          <span>Playable Royal Claw Machine 🧸</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Grab Birthday Plushies, Cutie Pie! ✨
        </h2>

        {/* Arcade Cabinet Window */}
        <div className="relative max-w-lg mx-auto h-64 rounded-3xl bg-gradient-to-b from-slate-900/95 via-purple-950/90 to-pink-950/90 border-4 border-pink-300/60 shadow-2xl overflow-hidden">
          {/* Top Neon Bar */}
          <div className="h-6 bg-gradient-to-r from-pink-500 via-amber-400 to-purple-500 text-[11px] font-extrabold text-slate-950 flex items-center justify-center tracking-widest uppercase">
            ★ MAHARANII CLAW ARCADE ★
          </div>

          {/* Moving Claw */}
          <motion.div
            animate={{ left: `${clawX}%` }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="absolute top-6 -translate-x-1/2 flex flex-col items-center pointer-events-none"
          >
            <motion.div
              animate={{ height: dropping ? 132 : 34 }}
              transition={{ duration: 0.55, repeat: dropping ? 1 : 0, repeatType: 'reverse' }}
              className="w-1 bg-slate-300"
            />
            <div className="text-2xl -mt-1">🪝</div>
          </motion.div>

          {/* Plushies Shelf Inside Cabinet */}
          <div className="absolute bottom-3 inset-x-0 h-16">
            {PLUSHIES.map((p) => (
              <motion.div
                key={p.id}
                style={{ left: `${p.x}%` }}
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2 + p.id * 0.2, repeat: Infinity }}
                className="absolute bottom-2 -translate-x-1/2 text-4xl select-none"
                title={p.name}
              >
                {p.emoji}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Arcade Controls */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => moveClaw(-14)}
            disabled={dropping}
            className="p-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 cursor-pointer disabled:opacity-50"
            aria-label="Move Claw Left"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={dropClaw}
            disabled={dropping}
            className="px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-pink-500 text-slate-950 font-outfit font-extrabold text-sm shadow-xl cursor-pointer inline-flex items-center gap-2 disabled:opacity-60"
          >
            <ArrowDown className="w-4 h-4" />
            <span>{dropping ? 'Grabbing...' : 'DROP CLAW!'}</span>
          </motion.button>

          <button
            onClick={() => moveClaw(14)}
            disabled={dropping}
            className="p-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 cursor-pointer disabled:opacity-50"
            aria-label="Move Claw Right"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {lastWon && (
          <motion.p
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-amber-300 font-outfit font-bold text-sm sm:text-base"
          >
            🎉 You caught {lastWon.emoji} {lastWon.name}! Added to your plushie shelf! ✨
          </motion.p>
        )}

        {progress.plushiesWon.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <span className="text-xs text-pink-200/80 font-semibold">Won Shelf:</span>
            {progress.plushiesWon.map((pl, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full bg-white/10 border border-pink-300/30 text-xs font-bold text-white"
              >
                {pl}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
