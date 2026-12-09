import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { maharaniiConfig } from '../../data/config';
import { soundFx } from '../../utils/sound';
import { Film, X } from 'lucide-react';

export const FilmContactSheet = () => {
  const frames = maharaniiConfig.gallery.slice(0, 8);
  const [selected, setSelected] = useState(null);

  const openFrame = (item) => {
    soundFx.playPop(680);
    setSelected(item);
  };

  return (
    <section className="py-16 px-4 max-w-6xl mx-auto text-center">
      <div className="space-y-2 mb-8">
        <p className="font-cursive text-xl text-pink-300">♡ captured on 35mm love film ♡</p>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/40 text-sm font-semibold">
          <Film className="w-4 h-4 text-amber-300" />
          <span>Kodak Maharanii 400 Contact Sheet 🎞️</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Vintage Film Roll Memories 📷
        </h2>
      </div>

      {/* Horizontal Film Strip Container */}
      <div className="bg-[#141115] border-y-4 border-amber-500/40 rounded-2xl p-4 shadow-2xl overflow-x-auto">
        {/* Top Sprocket Holes */}
        <div className="flex justify-between gap-3 px-2 pb-3 min-w-[760px]">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} className="w-5 h-3 rounded-sm bg-white/15 border border-white/10" />
          ))}
        </div>

        {/* Frames */}
        <div className="grid grid-cols-4 lg:grid-cols-8 gap-3 min-w-[760px]">
          {frames.map((item, i) => (
            <motion.button
              key={item.id}
              onClick={() => openFrame(item)}
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="group text-left bg-black p-1.5 rounded-lg border border-amber-400/30 cursor-pointer space-y-1.5"
            >
              <div className="flex items-center justify-between text-[9px] font-mono text-amber-400/90 px-0.5">
                <span>KODAK 400</span>
                <span>0{i + 1}A</span>
              </div>
              <div className="aspect-square rounded overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.caption}
                  className="w-full h-full object-cover object-top group-hover:brightness-110 transition-all"
                />
              </div>
              <p className="text-[10px] font-cursive text-pink-200 truncate px-0.5">
                {item.caption}
              </p>
            </motion.button>
          ))}
        </div>

        {/* Bottom Sprocket Holes */}
        <div className="flex justify-between gap-3 px-2 pt-3 min-w-[760px]">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} className="w-5 h-3 rounded-sm bg-white/15 border border-white/10" />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full bg-[#fffdf8] text-gray-900 p-5 rounded-2xl border-4 border-amber-300 shadow-2xl space-y-3"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-3 -right-3 p-2 rounded-full bg-rose-500 text-white shadow cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="aspect-square rounded-xl overflow-hidden">
                <img src={selected.image} alt={selected.caption} className="w-full h-full object-cover object-top" />
              </div>
              <p className="font-cursive text-2xl font-bold text-[#9d174d]">{selected.caption}</p>
              <p className="font-outfit text-sm text-gray-700">{selected.backNote}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
