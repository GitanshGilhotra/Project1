import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { maharaniiConfig } from '../../data/config';
import { soundFx } from '../../utils/sound';
import confetti from 'canvas-confetti';
import { RotateCcw, Heart, Sparkles } from 'lucide-react';

export const MemoryCards = () => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  // Generate cards deck using photos from maharaniiConfig.gallery
  const initGame = () => {
    const galleryItems = maharaniiConfig.gallery.slice(0, 6);
    const deck = [...galleryItems, ...galleryItems]
      .sort(() => Math.random() - 0.5)
      .map((item, uniqueId) => ({
        uniqueId,
        galleryId: item.id,
        image: item.image,
        caption: item.caption
      }));
    setCards(deck);
    setFlipped([]);
    setMatched([]);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCardClick = (idx) => {
    if (flipped.length === 2 || flipped.includes(idx) || matched.includes(idx)) return;
    soundFx.playPop(520);
    const newFlipped = [...flipped, idx];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (cards[first].galleryId === cards[second].galleryId) {
        soundFx.playChime();
        setMatched((prev) => [...prev, first, second]);
        setFlipped([]);
        if (matched.length + 2 === cards.length) {
          confetti({ particleCount: 110, spread: 90, origin: { y: 0.6 } });
        }
      } else {
        setTimeout(() => {
          setFlipped([]);
        }, 900);
      }
    }
  };

  return (
    <div className="glass-card-glow p-6 md:p-8 rounded-3xl border-2 border-pink-400/50 text-center space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold font-cursive text-pink-300 flex items-center gap-2">
          <Heart className="w-5 h-5 text-pink-400 fill-pink-400 animate-pulse" />
          <span>Photo Memory Match 📸💕</span>
        </h3>
        <button
          onClick={initGame}
          className="p-2 rounded-full bg-pink-500/20 text-pink-200 hover:bg-pink-500/40 transition-colors cursor-pointer border border-pink-400/30"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>

      <p className="text-sm font-outfit text-pink-200/90">
        Match pairs of Maharanii photos! ({matched.length / 2} / {cards.length / 2})
      </p>

      {/* Photo Cards Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 md:gap-4 max-w-md mx-auto">
        {cards.map((card, idx) => {
          const isSelected = flipped.includes(idx) || matched.includes(idx);
          return (
            <motion.button
              key={idx}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCardClick(idx)}
              className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all cursor-pointer relative shadow-lg ${
                isSelected
                  ? 'border-pink-400 bg-white'
                  : 'glass-card border-pink-400/30 hover:border-pink-400/70'
              }`}
            >
              {isSelected ? (
                <div className="w-full h-full p-1 bg-white flex flex-col items-center justify-center">
                  <img
                    src={card.image}
                    alt={card.caption}
                    className="w-full h-full object-cover object-top rounded-lg"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&auto=format&fit=crop&q=80";
                    }}
                  />
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-pink-500/30 to-purple-600/30">
                  <Sparkles className="w-6 h-6 text-pink-300 animate-pulse" />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
