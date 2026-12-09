import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { maharaniiConfig } from '../../data/config';
import { soundFx } from '../../utils/sound';
import { Sparkles, Stars } from 'lucide-react';

export const ConstellationMap = () => {
  const [selectedStar, setSelectedStar] = useState(maharaniiConfig.constellationStars[0]);
  const stars = maharaniiConfig.constellationStars;

  // Background ambient twinkle stars
  const bgStars = Array.from({ length: 36 }).map((_, i) => ({
    x: (i * 29 + 11) % 96 + 2,
    y: (i * 43 + 7) % 92 + 4,
    r: (i % 3) + 1
  }));

  // Connect constellation stars into a crown-heart shape
  const edges = [
    [0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 6], [5, 6], [1, 2]
  ];

  return (
    <section className="py-16 px-4 max-w-5xl mx-auto">
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/40 text-sm font-semibold">
          <Stars className="w-4 h-4 text-amber-300" />
          <span>Constellation Of Us 🌌</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Click Any Star To Read Our Sky ✨
        </h2>
      </div>

      <div className="glass-card-glow rounded-3xl p-5 md:p-8 border border-indigo-400/40 grid grid-cols-1 lg:grid-cols-5 gap-6 items-center">
        {/* Interactive Night Sky Map */}
        <div className="lg:col-span-3 relative aspect-[4/3] rounded-2xl bg-gradient-to-b from-[#07091a] via-[#131136] to-[#290f2e] border border-white/15 overflow-hidden shadow-inner">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {/* Ambient background stars */}
            {bgStars.map((s, idx) => (
              <circle
                key={idx}
                cx={s.x}
                cy={s.y}
                r={s.r * 0.25}
                fill="#ffffff"
                opacity={0.35 + (idx % 4) * 0.15}
              />
            ))}

            {/* Glowing Constellation Lines */}
            {edges.map(([a, b], i) => (
              <line
                key={i}
                x1={stars[a].x}
                y1={stars[a].y}
                x2={stars[b].x}
                y2={stars[b].y}
                stroke="rgba(244, 114, 182, 0.45)"
                strokeWidth="0.45"
                strokeDasharray="1.5 1"
              />
            ))}

            {/* Interactive Milestone Stars */}
            {stars.map((star) => {
              const isSelected = selectedStar?.id === star.id;
              return (
                <g
                  key={star.id}
                  onClick={() => {
                    soundFx.playPop(580 + star.id * 30);
                    setSelectedStar(star);
                  }}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <circle
                      cx={star.x}
                      cy={star.y}
                      r="6"
                      fill="none"
                      stroke="#fde047"
                      strokeWidth="0.5"
                      opacity="0.8"
                    />
                  )}
                  <circle
                    cx={star.x}
                    cy={star.y}
                    r={isSelected ? '3.3' : '2.3'}
                    fill={isSelected ? '#fde047' : '#f9a8d4'}
                  />
                  <circle
                    cx={star.x}
                    cy={star.y}
                    r="5.5"
                    fill="transparent"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Star Memory Card */}
        <div className="lg:col-span-2">
          <AnimatePresence mode="wait">
            {selectedStar && (
              <motion.div
                key={selectedStar.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="glass-card p-6 rounded-2xl border border-pink-400/30 text-left space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30 font-semibold">
                    {selectedStar.date}
                  </span>
                  <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold font-cursive text-pink-300">
                  {selectedStar.label}
                </h3>
                <p className="text-purple-100/90 font-outfit text-base leading-relaxed">
                  {selectedStar.note}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {stars.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        soundFx.playPop(540);
                        setSelectedStar(s);
                      }}
                      className={`w-7 h-7 rounded-full text-xs font-bold cursor-pointer transition-all ${
                        selectedStar.id === s.id
                          ? 'bg-amber-400 text-slate-900 scale-110'
                          : 'bg-white/10 text-pink-200 hover:bg-white/20'
                      }`}
                    >
                      {s.id}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
