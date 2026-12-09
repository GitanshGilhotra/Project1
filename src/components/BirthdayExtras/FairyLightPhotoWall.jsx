import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { maharaniiConfig } from '../../data/config';
import { soundFx } from '../../utils/sound';
import { Lightbulb, Sparkles, RotateCcw } from 'lucide-react';

const STICKERS = ['👑', '🎀', '🍮', '🧿', '💖', '🌸', '🦋', '🎂'];

export const FairyLightPhotoWall = () => {
  const photos = maharaniiConfig.gallery.slice(0, 4);
  const [selectedSticker, setSelectedSticker] = useState('👑');
  const [placedStickers, setPlacedStickers] = useState([
    { id: 1, x: 18, y: 20, emoji: '👑' },
    { id: 2, x: 82, y: 25, emoji: '🎀' }
  ]);

  const placeOnWall = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    soundFx.playPop(640);
    setPlacedStickers((prev) => [...prev.slice(-14), { id: Date.now(), x, y, emoji: selectedSticker }]);
  };

  return (
    <section className="py-16 px-4 max-w-5xl mx-auto text-center">
      <div className="space-y-3 mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/40 text-sm font-semibold">
          <Lightbulb className="w-4 h-4 text-amber-300" />
          <span>Fairy Light Photo Wall & Cute Sticker Studio 🎀✨</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Decorate Her Fairy Light Memory Wall 📸
        </h2>
        <p className="text-pink-200/80 text-sm font-outfit">
          Pick a sticker below & tap anywhere on the wall to decorate her memories!
        </p>
      </div>

      {/* Sticker Picker Bar */}
      <div className="inline-flex flex-wrap items-center justify-center gap-2 p-2 rounded-full bg-white/10 border border-pink-300/30 mb-6">
        {STICKERS.map((st) => (
          <button
            key={st}
            onClick={() => { soundFx.playPop(540); setSelectedSticker(st); }}
            className={`w-10 h-10 rounded-full text-xl flex items-center justify-center cursor-pointer transition-all ${
              selectedSticker === st ? 'bg-pink-500 scale-115 shadow-lg' : 'hover:bg-white/15'
            }`}
          >
            {st}
          </button>
        ))}
        <button
          onClick={() => setPlacedStickers([])}
          className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-pink-100 text-xs font-bold inline-flex items-center gap-1 cursor-pointer ml-1"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Clear</span>
        </button>
      </div>

      {/* Hanging Fairy Lights + Photos Wall */}
      <div
        onClick={placeOnWall}
        className="relative glass-card-glow rounded-3xl p-6 sm:p-10 border border-amber-300/40 overflow-hidden cursor-crosshair select-none"
      >
        {/* Glowing Fairy Light Wire & Bulbs */}
        <div className="relative h-8 mb-4 flex items-center justify-around">
          <div className="absolute inset-x-4 top-2 h-0.5 bg-amber-300/50 rounded-full" />
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.5, 1, 0.5], scale: [0.9, 1.15, 0.9] }}
              transition={{ duration: 1.6, delay: i * 0.18, repeat: Infinity }}
              className="relative z-10 w-3.5 h-3.5 rounded-full bg-amber-300 shadow-[0_0_16px_rgba(252,211,77,0.95)]"
            />
          ))}
        </div>

        {/* Hanging Polaroids */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
          {photos.map((p, idx) => (
            <motion.div
              key={p.id}
              whileHover={{ scale: 1.06, rotate: 0 }}
              style={{ rotate: idx % 2 === 0 ? '-3deg' : '3deg' }}
              className="bg-white p-2.5 pb-4 rounded-xl shadow-2xl border-2 border-rose-100 text-gray-800 relative"
            >
              {/* Wooden Clothespin */}
              <div className="w-2.5 h-6 bg-amber-600 rounded-sm mx-auto -mt-5 mb-2 border border-amber-800 shadow" />
              <div className="aspect-square rounded-lg overflow-hidden bg-rose-50">
                <img src={p.image} alt={p.caption} className="w-full h-full object-cover object-top pointer-events-none" />
              </div>
              <p className="font-cursive font-bold text-lg text-[#9d174d] mt-2 truncate">
                {p.caption}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Placed User Stickers */}
        {placedStickers.map((st) => (
          <motion.span
            key={st.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            style={{ left: `${st.x}%`, top: `${st.y}%` }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-3xl drop-shadow-lg z-20"
          >
            {st.emoji}
          </motion.span>
        ))}

        <p className="text-[11px] text-amber-200/80 font-outfit mt-6 flex items-center justify-center gap-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Selected sticker: {selectedSticker} — click anywhere on the wall to stick it!</span>
        </p>
      </div>
    </section>
  );
};
