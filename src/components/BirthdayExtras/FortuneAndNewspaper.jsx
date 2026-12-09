import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { soundFx } from '../../utils/sound';
import { Newspaper, Sparkles, RotateCcw } from 'lucide-react';

const FORTUNES = [
  'Prediction: Bahut jald aapka first-meet tightest hug & twirl hone wala hai! 🫂✨',
  'Warning: Aapki snaps se kisi ka dil phir se hang hone wala hai aaj! 📸🔥',
  'Lucky Treat: Jab main aapse milne aaunga tab double Rasmalai & raat ki gedi pakki! 🍮🚗',
  'VC Forecast: Agli Truth & Dare & Drawing battle mein bhi aap hi 100% jeetoge! 🎨👑',
  'Cosmic Sign: Bhagwan ji ne milvaya hai — har manifestation sach hogi! 🧿♾️'
];

export const FortuneAndNewspaper = () => {
  const [cracked, setCracked] = useState(false);
  const [fortuneIdx, setFortuneIdx] = useState(0);

  const crackCookie = () => {
    soundFx.playBalloonPop();
    setTimeout(() => soundFx.playChime(), 120);
    setCracked(true);
    setFortuneIdx((i) => (i + 1) % FORTUNES.length);
    confetti({ particleCount: 55, spread: 70, origin: { y: 0.6 } });
  };

  return (
    <section className="py-16 px-4 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* 1. Interactive Fortune Cookie */}
        <div className="glass-card-glow rounded-3xl p-7 border border-amber-300/40 flex flex-col items-center justify-between text-center space-y-5">
          <div className="space-y-1">
            <span className="text-xs px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30 font-bold">
              🥠 BIRTHDAY FORTUNE COOKIE
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-outfit text-white pt-2">
              Crack For A Cute Prediction ✨
            </h3>
          </div>

          <AnimatePresence mode="wait">
            {!cracked ? (
              <motion.button
                key="whole"
                onClick={crackCookie}
                whileHover={{ scale: 1.1, rotate: [-3, 3, -3] }}
                whileTap={{ scale: 0.9 }}
                className="py-6 cursor-pointer focus:outline-none space-y-2"
              >
                <div className="text-8xl drop-shadow-[0_10px_20px_rgba(251,191,36,0.4)]">🥠</div>
                <p className="text-xs font-outfit text-amber-200 font-bold uppercase tracking-widest animate-pulse">
                  Tap Cookie To Crack!
                </p>
              </motion.button>
            ) : (
              <motion.div
                key="opened"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full space-y-4 py-3"
              >
                <div className="flex justify-center gap-6 text-5xl">
                  <motion.span initial={{ x: 12 }} animate={{ x: -6, rotate: -15 }}>🥐</motion.span>
                  <motion.span initial={{ x: -12 }} animate={{ x: 6, rotate: 15 }}>🥐</motion.span>
                </div>
                <div className="bg-[#fffdf8] text-[#5b2136] p-5 rounded-xl border-2 border-amber-300 shadow-lg font-romance italic font-bold text-xl leading-snug">
                  "{FORTUNES[fortuneIdx]}"
                </div>
                <button
                  onClick={() => setCracked(false)}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white/15 hover:bg-white/25 text-amber-200 text-xs font-bold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Crack Another Cookie</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="text-xs text-pink-200/70 font-outfit">
            Powered by 100% Pure Rasmalai Luck 🍮
          </div>
        </div>

        {/* 2. Breaking News: Birthday Newspaper */}
        <motion.div
          whileHover={{ y: -4 }}
          className="bg-[#f7f2e7] text-[#27171d] rounded-3xl p-6 sm:p-7 border-4 border-[#d6c7b2] shadow-2xl text-left flex flex-col justify-between space-y-4"
        >
          <div className="border-b-4 border-double border-[#27171d] pb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-rose-700" />
              <span className="font-romance font-extrabold text-xl sm:text-2xl tracking-wider uppercase">
                THE MAHARANI TIMES
              </span>
            </div>
            <span className="text-[10px] font-mono font-bold bg-rose-700 text-white px-2 py-0.5 rounded">
              SPECIAL EDITION
            </span>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-widest text-rose-700">
              ★ BREAKING BIRTHDAY NEWS ★
            </p>
            <h3 className="font-romance font-bold text-2xl sm:text-3xl leading-tight">
              "World's Cutest Girl & Undefeated Malkin Ji Turns Another Year More Adorable!"
            </h3>
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#d6c7b2] text-xs font-outfit leading-relaxed">
              <p>
                <strong className="text-rose-800">MOON ISSUES STATEMENT:</strong> Chand ne maana ki woh aaj bhi Sundarta Ki Devi se sundarta udhar maang raha hai. Nazar utarna mandatory ghoshit! 🧿
              </p>
              <p>
                <strong className="text-rose-800">8 MONTHS RECORD:</strong> Bina mile bhi bachpan-jaisa bond & VC games streak unbeaten! Future raat ki gedi & Rasmalai treats officially reserved! 🚗🍮
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-[#d6c7b2] flex items-center justify-between text-[11px] font-bold text-rose-800">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Price: 1 Tight Hug & Smile</span>
            </span>
            <span>Rated 10/10 Cutie Pie 👑</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
