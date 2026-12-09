import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Page Progress Flower that blooms as she scrolls down Wonderland + Rainbow Light Leak
export const ScrollProgressFlower = () => {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total > 0) {
        setPct(Math.min(100, Math.round((window.scrollY / total) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const icon = pct < 25 ? '🌱' : pct < 60 ? '🌷' : pct < 90 ? '🌺' : '🌸';

  return (
    <>
      {/* Subtle Rainbow Pastel Light Leak Sweep */}
      <motion.div
        animate={{ opacity: [0.12, 0.24, 0.12], x: ['-15%', '15%', '-15%'] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none fixed inset-0 z-10 bg-gradient-to-tr from-pink-400/10 via-amber-200/10 to-purple-400/10 mix-blend-screen"
      />

      {/* Floating Scroll Progress Flower Pill */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-center gap-2 p-2 rounded-full bg-slate-900/70 backdrop-blur-md border border-pink-300/35 shadow-xl">
        <span className="text-xl" title="Blooming as you scroll!">
          {icon}
        </span>
        <div className="w-1.5 h-24 rounded-full bg-white/15 overflow-hidden">
          <div
            className="w-full bg-gradient-to-b from-pink-400 to-amber-300 rounded-full transition-all duration-150"
            style={{ height: `${pct}%` }}
          />
        </div>
        <span className="text-[10px] font-mono font-bold text-pink-200">{pct}%</span>
      </div>
    </>
  );
};
