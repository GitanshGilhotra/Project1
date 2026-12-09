import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const HeartCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [sparkles, setSparkles] = useState([]);
  const [hoverLabel, setHoverLabel] = useState('');

  useEffect(() => {
    let lastTime = 0;
    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });

      const now = Date.now();
      if (now - lastTime > 65) {
        lastTime = now;
        const symbols = ['✨', '💖', '🧚‍♀️', '🌸', '⭐'];
        const newSparkle = {
          id: now + Math.random(),
          x: e.clientX + (Math.random() * 14 - 7),
          y: e.clientY + (Math.random() * 14 - 7),
          size: Math.random() * 10 + 7,
          symbol: symbols[Math.floor(Math.random() * symbols.length)]
        };
        setSparkles((prev) => [...prev.slice(-14), newSparkle]);
      }
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      if (target.tagName === 'IMG') {
        setHoverLabel('so pretty! ✨');
      } else if (target.tagName === 'BUTTON' || target.closest('button') || target.getAttribute('role') === 'button') {
        setHoverLabel('open me 💕');
      } else {
        setHoverLabel('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  const isHovering = Boolean(hoverLabel);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden hidden sm:block">
      {/* Trailing Fairy Sparkles */}
      {sparkles.map((sp) => (
        <motion.div
          key={sp.id}
          initial={{ opacity: 0.95, scale: 1, x: sp.x, y: sp.y }}
          animate={{ opacity: 0, scale: 0.2, y: sp.y - 26 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="absolute select-none"
          style={{ fontSize: `${sp.size}px` }}
        >
          {sp.symbol}
        </motion.div>
      ))}

      {/* Main Fairy-Wing + Heart Cursor */}
      <motion.div
        className="absolute flex items-center gap-1.5 select-none"
        animate={{
          x: pos.x - 12,
          y: pos.y - 12,
          scale: isHovering ? 1.25 : 1
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 350, mass: 0.2 }}
      >
        <span className="text-xl filter drop-shadow-[0_0_8px_rgba(255,77,141,0.9)]">
          {isHovering ? '👑' : '🧚‍♀️'}
        </span>
        <AnimatePresence>
          {hoverLabel && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="px-2 py-0.5 rounded-full bg-white/95 text-[#9d174d] text-[10px] font-outfit font-bold shadow-md border border-rose-200 whitespace-nowrap"
            >
              {hoverLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
