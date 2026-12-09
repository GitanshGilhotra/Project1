import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { soundFx } from '../../utils/sound';
import confetti from 'canvas-confetti';

export const CatchHeart = () => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [heartPos, setHeartPos] = useState({ x: 50, y: 50 });

  const startGame = () => {
    soundFx.playChime();
    setScore(0);
    setTimeLeft(15);
    setIsPlaying(true);
    spawnHeart();
  };

  const spawnHeart = () => {
    const x = Math.floor(Math.random() * 70) + 15;
    const y = Math.floor(Math.random() * 60) + 20;
    setHeartPos({ x, y });
  };

  const handleCatch = () => {
    if (!isPlaying) return;
    soundFx.playPop(650);
    setScore((prev) => prev + 1);
    spawnHeart();
  };

  useEffect(() => {
    let timer;
    if (isPlaying && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isPlaying) {
      setIsPlaying(false);
      soundFx.playChime();
      confetti({ particleCount: 70, spread: 70 });
    }
    return () => clearInterval(timer);
  }, [isPlaying, timeLeft]);

  return (
    <div className="glass-card p-6 md:p-8 rounded-3xl border border-pink-400/40 text-center space-y-6 relative overflow-hidden min-h-[300px] flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold font-cursive text-pink-300">
          Catch The Heart 🎯❤️
        </h3>
        <span className="text-sm font-semibold bg-pink-500/20 px-3 py-1 rounded-full text-pink-200 border border-pink-400/30">
          Score: {score} | Time: {timeLeft}s
        </span>
      </div>

      {!isPlaying ? (
        <div className="my-auto space-y-4">
          <p className="text-pink-200/80 font-outfit text-sm">
            Catch as many hearts as you can before the 15s timer runs out!
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={startGame}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold shadow-lg cursor-pointer"
          >
            Start Game ❤️
          </motion.button>
        </div>
      ) : (
        <div className="relative w-full h-48">
          <motion.button
            key={score}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={handleCatch}
            style={{ top: `${heartPos.y}%`, left: `${heartPos.x}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 text-4xl p-2 cursor-pointer filter drop-shadow-[0_0_10px_rgba(255,77,141,0.9)] hover:scale-125 transition-transform"
          >
            💖
          </motion.button>
        </div>
      )}
    </div>
  );
};
