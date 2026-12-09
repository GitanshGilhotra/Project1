import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { maharaniiConfig } from '../../data/config';
import { soundFx } from '../../utils/sound';
import { Gift, Sparkles } from 'lucide-react';

export const SpinWheel = () => {
  const prizes = maharaniiConfig.wheelPrizes;
  const sliceAngle = 360 / prizes.length;
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [wonPrize, setWonPrize] = useState(null);

  const spin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setWonPrize(null);

    const winIndex = Math.floor(Math.random() * prizes.length);
    const extraTurns = 360 * 5;
    // Pointer is at top (270deg in standard polar or 0deg with -90 offset)
    const targetSliceCenter = winIndex * sliceAngle + sliceAngle / 2;
    const finalAngle = rotation + extraTurns + (360 - (rotation % 360)) + (360 - targetSliceCenter);

    setRotation(finalAngle);

    // Cute tick sounds while spinning
    [150, 350, 600, 900, 1250, 1650, 2100, 2600].forEach((ms) => {
      setTimeout(() => soundFx.playWheelTick(), ms);
    });

    setTimeout(() => {
      setIsSpinning(false);
      setWonPrize(prizes[winIndex]);
      soundFx.playChime();
      confetti({ particleCount: 90, spread: 85, origin: { y: 0.6 } });
    }, 3200);
  };

  // Helper for SVG slice path
  const polarToCartesian = (cx, cy, r, deg) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };

  const describeSlice = (cx, cy, r, startAngle, endAngle) => {
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
    return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
  };

  return (
    <section className="py-16 px-4 max-w-4xl mx-auto text-center">
      <div className="glass-card-glow p-8 md:p-12 rounded-3xl border-2 border-pink-400/40 space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/20 text-purple-200 border border-purple-400/40 text-sm font-semibold">
            <Gift className="w-4 h-4 text-amber-300" />
            <span>Spin The Birthday Treat Wheel 🎡</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
            Win Instant Birthday Treats! 🎁
          </h2>
        </div>

        <div className="relative flex flex-col items-center justify-center space-y-6">
          {/* Pointer Triangle */}
          <div className="relative flex items-center justify-center">
            <div className="absolute -top-4 z-20 w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-t-[26px] border-t-amber-300 drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]" />

            <motion.svg
              viewBox="0 0 320 320"
              className="w-72 h-72 sm:w-80 sm:h-80 drop-shadow-[0_0_30px_rgba(255,77,141,0.35)]"
              animate={{ rotate: rotation }}
              transition={{ duration: 3.2, ease: [0.15, 0.85, 0.25, 1] }}
            >
              {prizes.map((p, i) => {
                const start = i * sliceAngle;
                const end = start + sliceAngle;
                const mid = start + sliceAngle / 2;
                const labelPos = polarToCartesian(160, 160, 102, mid);
                return (
                  <g key={i}>
                    <path
                      d={describeSlice(160, 160, 150, start, end)}
                      fill={p.color}
                      stroke="#ffffff"
                      strokeWidth="2.5"
                    />
                    <text
                      x={labelPos.x}
                      y={labelPos.y}
                      fill="#ffffff"
                      fontSize="11"
                      fontWeight="bold"
                      fontFamily="Outfit, sans-serif"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${mid}, ${labelPos.x}, ${labelPos.y})`}
                    >
                      {p.label}
                    </text>
                  </g>
                );
              })}
              <circle cx="160" cy="160" r="24" fill="#fff" stroke="#ec4899" strokeWidth="4" />
              <text x="160" y="165" fontSize="18" textAnchor="middle">👑</text>
            </motion.svg>
          </div>

          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            onClick={spin}
            disabled={isSpinning}
            className="px-9 py-3.5 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 text-white font-outfit font-extrabold text-lg shadow-xl cursor-pointer disabled:opacity-60 inline-flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            <span>{isSpinning ? 'Spinning Magic...' : 'SPIN THE WHEEL 🎡'}</span>
          </motion.button>

          {wonPrize && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="px-6 py-3 rounded-2xl bg-white/15 border border-amber-300/50 text-amber-200 font-outfit font-bold text-base sm:text-lg shadow-lg"
            >
              🎉 Maharanii Won: <span className="text-white">{wonPrize.label}</span> — Screenshot & claim your treat anytime! 💖
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
