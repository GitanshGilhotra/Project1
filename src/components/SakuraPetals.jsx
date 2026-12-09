import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const SakuraPetals = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const symbols = ['🌸', '🌸', '💖', '✨', '👑', '💕', '🌺'];
    const generated = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      left: Math.random() * 100,
      size: Math.random() * 1.4 + 0.8,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 8,
      rotate: Math.random() * 360
    }));
    setItems(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {items.map((item) => (
        <motion.div
          key={item.id}
          initial={{
            y: '-10vh',
            x: `${item.left}vw`,
            opacity: 0,
            rotate: 0
          }}
          animate={{
            y: '110vh',
            x: [`${item.left}vw`, `${item.left + (Math.random() * 15 - 7.5)}vw`, `${item.left}vw`],
            opacity: [0, 0.9, 0.9, 0],
            rotate: item.rotate + 360
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: 'linear'
          }}
          style={{ fontSize: `${item.size}rem` }}
          className="absolute select-none filter drop-shadow-md"
        >
          {item.symbol}
        </motion.div>
      ))}
    </div>
  );
};
