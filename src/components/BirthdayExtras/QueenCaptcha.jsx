import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useRewards } from '../../context/RewardContext';
import { soundFx } from '../../utils/sound';
import { ShieldCheck, Check, AlertCircle } from 'lucide-react';

const TILES = [
  { id: 1, emoji: '👑', label: 'Meri Maharani' },
  { id: 2, emoji: '🍮', label: 'Pyari Rasmalai' },
  { id: 3, emoji: '🧿', label: 'Sundarta Devi' },
  { id: 4, emoji: '📸', label: 'Slay Snaps' },
  { id: 5, emoji: '🌅', label: 'Morning Walks' },
  { id: 6, emoji: '🎨', label: 'VC Games Pro' },
  { id: 7, emoji: '🥺', label: 'Cutie Pieeeee' },
  { id: 8, emoji: '💖', label: 'Madam Ji' },
  { id: 9, emoji: '🎂', label: 'Birthday Girl' }
];

export const QueenCaptcha = () => {
  const { awardStamp } = useRewards();
  const [selected, setSelected] = useState([]);
  const [verified, setVerified] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const toggleTile = (id) => {
    if (verified) return;
    soundFx.playPop(560);
    setErrorMsg('');
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleVerify = () => {
    if (selected.length < TILES.length) {
      soundFx.playSqueak();
      setErrorMsg(
        `Error: Malkin Ji, aapne sirf ${selected.length}/9 select kiye! Aapki har ek cheez royal pampering deserve karti hai — select ALL 9! 😤💕`
      );
      return;
    }
    soundFx.playChime();
    setVerified(true);
    setErrorMsg('');
    awardStamp('captcha');
    confetti({ particleCount: 95, spread: 90, origin: { y: 0.6 } });
  };

  return (
    <section className="py-14 px-4 max-w-xl mx-auto text-center">
      <div className="glass-card-glow rounded-3xl p-6 sm:p-8 border-2 border-pink-400/40 space-y-5">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/40 text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-300" />
          <span>FUNNY QUEEN CAPTCHA 🤖👑</span>
        </div>

        <div className="bg-gradient-to-r from-rose-500 to-pink-600 rounded-2xl p-4 text-left text-white shadow-lg">
          <p className="text-xs uppercase tracking-wider opacity-85 font-semibold">
            Security Check For Madam Ji:
          </p>
          <h3 className="text-lg sm:text-xl font-extrabold font-outfit mt-1">
            Select ALL squares that deserve unlimited Rasmalai, tight hugs & pampering today!
          </h3>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {TILES.map((t) => {
            const isPicked = selected.includes(t.id);
            return (
              <motion.button
                key={t.id}
                whileTap={{ scale: 0.94 }}
                onClick={() => toggleTile(t.id)}
                className={`relative p-3 sm:p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                  isPicked
                    ? 'bg-pink-500/35 border-emerald-300 shadow-[0_0_18px_rgba(52,211,153,0.4)]'
                    : 'bg-white/10 border-white/15 hover:bg-white/15'
                }`}
              >
                <span className="text-3xl">{t.emoji}</span>
                <span className="text-[11px] sm:text-xs font-bold text-white font-outfit">
                  {t.label}
                </span>
                {isPicked && (
                  <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-emerald-400 text-slate-950 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>

        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 rounded-xl bg-rose-500/25 border border-rose-400/50 text-rose-100 text-xs sm:text-sm font-outfit flex items-center gap-2 text-left"
          >
            <AlertCircle className="w-5 h-5 text-amber-300 shrink-0" />
            <span>{errorMsg}</span>
          </motion.div>
        )}

        {!verified ? (
          <button
            onClick={handleVerify}
            className="w-full py-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-outfit font-bold shadow-lg cursor-pointer hover:scale-[1.02] transition-transform"
          >
            Verify I'm The Birthday Queen ✅
          </button>
        ) : (
          <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 font-outfit font-bold text-sm">
            🎉 Verified 100%: Meri Pyaari Cutie Pieeeee & Malkin Ji! ("Verified Queen" Stamp Added 🛂)
          </div>
        )}
      </div>
    </section>
  );
};
