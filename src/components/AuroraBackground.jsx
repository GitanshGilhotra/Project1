import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const AuroraBackground = ({ children, timeOfDay = 'night' }) => {
  // Time of day modes: 'day' | 'sunset' | 'night'
  const gradients = {
    day: 'from-pink-300 via-purple-200 to-indigo-300',
    sunset: 'from-rose-500 via-purple-600 to-indigo-900',
    night: 'from-slate-950 via-purple-950 to-pink-950'
  };

  return (
    <div className={`relative min-h-screen w-full overflow-hidden bg-gradient-to-br ${gradients[timeOfDay]} transition-colors duration-1000`}>
      {/* Aurora Beams */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <motion.div
          animate={{
            x: [0, 80, -80, 0],
            y: [0, -50, 50, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 -left-40 w-96 h-96 bg-pink-500 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -100, 60, 0],
            y: [0, 60, -60, 0],
            scale: [1, 1.3, 1, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 -right-20 w-[30rem] h-[30rem] bg-purple-600 rounded-full blur-[140px]"
        />
        <motion.div
          animate={{
            x: [0, 60, -60, 0],
            y: [0, -80, 80, 0],
            scale: [1.1, 0.9, 1.2, 1.1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-30 left-1/4 w-[35rem] h-[35rem] bg-rose-600 rounded-full blur-[150px]"
        />
      </div>

      {/* Grid subtle pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.3) 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
};
