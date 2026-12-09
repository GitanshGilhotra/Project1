import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { maharaniiConfig } from '../data/config';
import { soundFx } from '../utils/sound';
import { Camera, X, Heart, Sparkles, ZoomIn } from 'lucide-react';

export const PolaroidGallery = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  const handleCardClick = (item) => {
    soundFx.playPop(520);
    setSelectedImg(item);
  };

  return (
    <section id="gallery-section" className="relative py-20 px-4 max-w-6xl mx-auto">
      {/* Section Title */}
      <div className="text-center mb-16 space-y-3">
        <p className="font-cursive text-xl text-pink-300">♡ a little corner of happiness ♡</p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-400/30 text-sm font-semibold"
        >
          <Camera className="w-4 h-4 text-pink-400" />
          <span>Coquette Scrapbook Polaroids 🎀</span>
        </motion.div>
        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Our Special Moments 📸
        </h2>
        <p className="text-pink-200/80 font-cursive text-xl md:text-2xl">
          Washi-taped with love • Click any Polaroid to read & enlarge 💖
        </p>
      </div>

      {/* Grid of Coquette Washi-Taped Polaroid Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        {maharaniiConfig.gallery.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            whileHover={{
              scale: 1.05,
              rotate: 0,
              zIndex: 20,
              boxShadow: "0 20px 40px rgba(255, 77, 141, 0.4)"
            }}
            onClick={() => handleCardClick(item)}
            style={{ rotate: item.rotate }}
            className="cursor-pointer group relative bg-[#fffdf9] paper-grain p-4 rounded-xl shadow-2xl transition-all duration-300 border-4 border-white transform-gpu holo-hover"
          >
            {/* Washi Tape Pin at Top */}
            <div className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 rounded-sm -rotate-2 group-hover:rotate-2 transition-transform z-10" />
            {/* Tiny Coquette Bow Corner */}
            <span className="absolute -top-2 -right-2 text-xl z-10 drop-shadow">🎀</span>

            {/* Image Box */}
            <div className="relative aspect-square overflow-hidden rounded-lg bg-pink-900/20">
              <img
                src={item.image}
                alt={item.caption}
                className="w-full h-full object-cover object-top animate-breath transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600&auto=format&fit=crop&q=80";
                }}
              />
              {/* Overlay Zoom Icon */}
              <div className="absolute inset-0 bg-pink-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-bold">
                <ZoomIn className="w-8 h-8 text-pink-300 animate-bounce" />
              </div>
            </div>

            {/* Polaroid Bottom Caption */}
            <div className="pt-4 text-center space-y-1">
              <h3 className="font-cursive text-2xl font-bold text-gray-800 group-hover:text-pink-600 transition-colors">
                {item.caption}
              </h3>
              <p className="text-xs font-semibold text-pink-500 tracking-wider uppercase">
                {item.date}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-lg"
            onClick={() => setSelectedImg(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 30 }}
              className="relative max-w-2xl w-full bg-white p-6 md:p-8 rounded-2xl shadow-2xl border-4 border-pink-400 text-gray-900"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImg(null)}
                className="absolute -top-4 -right-4 p-3 rounded-full bg-pink-500 text-white hover:bg-pink-600 transition-colors shadow-lg cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="aspect-square overflow-hidden rounded-xl bg-pink-100 mb-6">
                <img
                  src={selectedImg.image}
                  alt={selectedImg.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-center space-y-2">
                <h3 className="text-3xl md:text-4xl font-bold font-cursive text-pink-600">
                  {selectedImg.caption}
                </h3>
                <p className="text-sm font-semibold text-purple-600 tracking-widest uppercase">
                  {selectedImg.date}
                </p>
                <p className="text-xs text-gray-400 font-outfit pt-2">
                  (You can replace this image in <code className="bg-gray-100 px-2 py-1 rounded text-pink-600 font-mono">public/images/</code>!)
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
