import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundFx } from '../../utils/sound';
import confetti from 'canvas-confetti';
import { Sparkles, HelpCircle, RotateCcw, Check, Heart, Laugh } from 'lucide-react';

const RIDDLES = [
  {
    id: 1,
    question: "What sweet Indian dessert is my favourite nickname for you?",
    answer: "RASMALAI",
    hint: "Meri pyariii meethi... 🍮💕"
  },
  {
    id: 2,
    question: "Who is the cutest, prettiest, most beautiful Maharanii in the entire universe?",
    answer: "YOU",
    hint: "Three letters... starts with Y and ends with U! 💕"
  },
  {
    id: 3,
    question: "What morning routine with your shehed-jaisi awaaz do I miss the most?",
    answer: "WALK",
    hint: "Subah ki fresh hawa aur... 🌅"
  },
  {
    id: 4,
    question: "Who always wins every argument, Truth & Dare & Drawing game on VC?",
    answer: "MAHARANII",
    hint: "The Queen of my heart! 👑"
  },
  {
    id: 5,
    question: "What cute role do you take when I explain things to you?",
    answer: "STUDENT",
    hint: "Meri pyari ___ Sahebaa! 📚✨"
  }
];

export const GuessTheWord = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userGuess, setUserGuess] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);

  const currentRiddle = RIDDLES[currentIdx];

  const handleGuessSubmit = (e) => {
    e.preventDefault();
    const cleanGuess = userGuess.trim().toUpperCase();
    const cleanAns = currentRiddle.answer.toUpperCase();

    if (cleanGuess === cleanAns || cleanGuess.includes(cleanAns) || cleanAns.includes(cleanGuess)) {
      soundFx.playChime();
      setIsCorrect(true);
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
    } else {
      soundFx.playSqueak();
      setIsCorrect(false);
    }
  };

  const handleNextRiddle = () => {
    soundFx.playPop(520);
    setUserGuess('');
    setShowHint(false);
    setIsCorrect(null);
    setCurrentIdx((prev) => (prev + 1) % RIDDLES.length);
  };

  return (
    <div className="glass-card-glow p-6 md:p-8 rounded-3xl border-2 border-pink-400/50 text-center space-y-6 max-w-lg mx-auto">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold font-cursive text-pink-300 flex items-center gap-2">
          <Laugh className="w-6 h-6 text-amber-300" />
          <span>Guess The Word 🧠💕</span>
        </h3>
        <span className="text-xs px-3 py-1 rounded-full bg-pink-500/20 text-pink-200 border border-pink-400/30 font-semibold">
          Question {currentIdx + 1} / {RIDDLES.length}
        </span>
      </div>

      {/* Question Card */}
      <div className="glass-card p-6 rounded-2xl border border-pink-400/30 space-y-4">
        <p className="text-lg md:text-xl font-bold font-outfit text-white leading-relaxed">
          "{currentRiddle.question}"
        </p>

        {showHint && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-pink-500/20 rounded-xl border border-pink-400/30 text-xs md:text-sm text-pink-200"
          >
            💡 Hint: {currentRiddle.hint}
          </motion.div>
        )}
      </div>

      {/* Form */}
      <form onSubmit={handleGuessSubmit} className="space-y-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={userGuess}
            onChange={(e) => setUserGuess(e.target.value)}
            placeholder="Type your guess here..."
            className="flex-1 px-4 py-3 rounded-full bg-black/40 border-2 border-pink-400/40 text-white placeholder-pink-200/50 text-center text-lg font-bold font-outfit focus:outline-none focus:border-pink-400"
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold cursor-pointer hover:scale-105 transition-transform"
          >
            Submit
          </button>
        </div>

        <div className="flex justify-center gap-3 text-xs">
          <button
            type="button"
            onClick={() => setShowHint(!showHint)}
            className="px-3 py-1.5 rounded-full bg-white/10 text-pink-200 hover:bg-white/20 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 text-amber-300" />
            <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
          </button>

          <button
            type="button"
            onClick={handleNextRiddle}
            className="px-3 py-1.5 rounded-full bg-white/10 text-pink-200 hover:bg-white/20 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-pink-300" />
            <span>Skip / Next</span>
          </button>
        </div>
      </form>

      {/* Feedback Alert */}
      <AnimatePresence>
        {isCorrect !== null && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className={`p-4 rounded-2xl border font-bold text-lg font-cursive ${
              isCorrect
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                : 'bg-rose-500/20 border-rose-400 text-rose-300'
            }`}
          >
            {isCorrect ? (
              <div className="space-y-2">
                <p>Correct answer! Hayeeee 😭💕 Answer was: {currentRiddle.answer}</p>
                <button
                  onClick={handleNextRiddle}
                  className="px-4 py-1 text-sm bg-emerald-500 text-white rounded-full font-sans cursor-pointer"
                >
                  Next Question 🎉
                </button>
              </div>
            ) : (
              <p>Wrong guess! 😂 Try again or open the hint! 💡</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
