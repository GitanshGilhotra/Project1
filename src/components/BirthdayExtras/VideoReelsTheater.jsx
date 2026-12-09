import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundFx } from '../../utils/sound';
import { Film, Volume2, VolumeX, Maximize2, X, Play, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

const REELS = [
  {
    id: 1,
    src: '/videos/reel_04.mp4',
    title: 'VC Half-Hearts & Flying Kisses 💕',
    tag: 'Couple VC Special',
    rotateClass: ''
  },
  {
    id: 2,
    src: '/videos/reel_08.mp4',
    title: 'Red Roses & Pink Bows 🌹🎀',
    tag: 'Birthday Queen',
    rotateClass: ''
  },
  {
    id: 3,
    src: '/videos/reel_01_fairylights.mp4',
    title: 'Fairy Lights & Silver Saree ✨',
    tag: 'Sundarta Ki Devi',
    rotateClass: 'rotate-90 scale-[1.38]'
  },
  {
    id: 4,
    src: '/videos/reel_02_pinkbow.mp4',
    title: 'I Love You Twirl & Kisses 😚🎀',
    tag: 'Cutie Pieeeee',
    rotateClass: ''
  },
  {
    id: 5,
    src: '/videos/reel_03.mp4',
    title: 'Cute Glasses & Shy Smile 🤓💖',
    tag: 'Noor-e-Nazar',
    rotateClass: ''
  },
  {
    id: 6,
    src: '/videos/reel_05.mp4',
    title: 'Dreamy Eyes & Ring Sparkle 💍✨',
    tag: 'Malika-e-Husn',
    rotateClass: '-rotate-90 scale-[1.38]'
  },
  {
    id: 7,
    src: '/videos/reel_06.mp4',
    title: 'Cozy Winter Earmuffs Smile ❄️💕',
    tag: 'Meri Rasmalai',
    rotateClass: ''
  },
  {
    id: 8,
    src: '/videos/reel_07.mp4',
    title: 'Hair Tuck & Sweetest Look 🌸',
    tag: 'Madam Ji',
    rotateClass: ''
  }
];

export const VideoReelsTheater = () => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'cinema'
  const [cinemaIndex, setCinemaIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [lightboxReel, setLightboxReel] = useState(null);
  const cinemaVideoRef = useRef(null);

  const nextCinema = () => {
    soundFx.playPop(580);
    setCinemaIndex((i) => (i + 1) % REELS.length);
  };

  const prevCinema = () => {
    soundFx.playPop(500);
    setCinemaIndex((i) => (i - 1 + REELS.length) % REELS.length);
  };

  const currentCinema = REELS[cinemaIndex];

  return (
    <section className="py-16 px-4 max-w-6xl mx-auto text-center">
      <div className="space-y-3 mb-8">
        <p className="font-cursive text-xl text-pink-300">♡ living memories playing on endless loop ♡</p>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 text-pink-200 border border-pink-400/40 text-sm font-semibold">
          <Film className="w-4 h-4 text-amber-300" />
          <span>Maharanii Endless Loop Reels Theater 🎬✨</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Her Cutest Moments On Loop 💖
        </h2>

        {/* Mode & Sound Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <button
            onClick={() => { soundFx.playPop(540); setViewMode('grid'); }}
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-outfit font-bold cursor-pointer transition-all ${
              viewMode === 'grid'
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg'
                : 'bg-white/10 text-pink-100 border border-pink-300/30'
            }`}
          >
            🎞️ All 8 Looping Together
          </button>
          <button
            onClick={() => { soundFx.playPop(560); setViewMode('cinema'); }}
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-outfit font-bold cursor-pointer transition-all ${
              viewMode === 'cinema'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'bg-white/10 text-pink-100 border border-pink-300/30'
            }`}
          >
            🎬 Auto-Chain Cinema Mode
          </button>
          <button
            onClick={() => setMuted((m) => !m)}
            className="px-4 py-2 rounded-full text-xs sm:text-sm font-outfit font-bold bg-white/10 hover:bg-white/20 text-amber-200 border border-amber-300/40 inline-flex items-center gap-1.5 cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{muted ? 'Unmute Sound' : 'Sound On'}</span>
          </button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        /* ALL 8 REELS AUTO-LOOPING SIMULTANEOUSLY */
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {REELS.map((reel, idx) => (
            <motion.div
              key={reel.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              whileHover={{ scale: 1.04, y: -4 }}
              onClick={() => {
                soundFx.playPop(620);
                setLightboxReel(reel);
              }}
              className="group relative bg-[#fffdf9] p-2.5 pb-4 rounded-2xl shadow-2xl border-2 border-pink-200 cursor-pointer holo-hover text-left"
            >
              {/* Washi Tape Pin */}
              <div className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 rounded-sm -rotate-2 z-10" />

              <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-950">
                <video
                  src={reel.src}
                  autoPlay
                  loop
                  muted={muted}
                  playsInline
                  preload="metadata"
                  className={`w-full h-full object-cover ${reel.rotateClass}`}
                />
                <div className="absolute top-2 right-2 p-1.5 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
                <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-sm text-[10px] font-bold text-pink-200 border border-white/15">
                  {reel.tag}
                </span>
              </div>

              <p className="font-cursive font-bold text-base sm:text-lg text-[#9d174d] mt-2.5 px-1 truncate">
                {reel.title}
              </p>
            </motion.div>
          ))}
        </div>
      ) : (
        /* AUTO-CHAIN CONTINUOUS CINEMA MODE */
        <div className="glass-card-glow max-w-xl mx-auto p-5 sm:p-7 rounded-3xl border-2 border-pink-400/50 space-y-4">
          <div className="flex items-center justify-between text-xs font-outfit text-pink-200">
            <span className="px-3 py-1 rounded-full bg-pink-500/25 border border-pink-400/40 font-bold">
              Reel {cinemaIndex + 1} / {REELS.length} • {currentCinema.tag}
            </span>
            <span className="text-amber-300 font-semibold flex items-center gap-1">
              <Play className="w-3.5 h-3.5 fill-amber-300" />
              <span>Continuous Auto-Loop</span>
            </span>
          </div>

          <div className="relative aspect-square max-h-[430px] mx-auto rounded-2xl overflow-hidden bg-black border-2 border-white/25 shadow-2xl">
            <video
              ref={cinemaVideoRef}
              key={currentCinema.src}
              src={currentCinema.src}
              autoPlay
              muted={muted}
              playsInline
              onEnded={nextCinema}
              className={`w-full h-full object-cover ${currentCinema.rotateClass}`}
            />
          </div>

          <h3 className="font-cursive text-2xl sm:text-3xl font-bold text-white glow-text-pink">
            {currentCinema.title}
          </h3>

          <div className="flex items-center justify-center gap-3">
            <button
              onClick={prevCinema}
              className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
              aria-label="Previous Reel"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-1.5">
              {REELS.map((r, i) => (
                <button
                  key={r.id}
                  onClick={() => setCinemaIndex(i)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === cinemaIndex ? 'w-6 bg-pink-400' : 'w-2 bg-white/30'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={nextCinema}
              className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
              aria-label="Next Reel"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Fullscreen Reel Modal */}
      <AnimatePresence>
        {lightboxReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxReel(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full glass-card-glow p-5 rounded-3xl border-2 border-pink-400 text-center space-y-4"
            >
              <button
                onClick={() => setLightboxReel(null)}
                className="absolute -top-3 -right-3 p-2.5 rounded-full bg-rose-500 text-white shadow-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-square rounded-2xl overflow-hidden bg-black">
                <video
                  src={lightboxReel.src}
                  autoPlay
                  loop
                  controls
                  playsInline
                  className={`w-full h-full object-cover ${lightboxReel.rotateClass}`}
                />
              </div>

              <h3 className="font-cursive text-2xl sm:text-3xl font-bold text-pink-200">
                {lightboxReel.title}
              </h3>
              <p className="text-xs text-amber-200 flex items-center justify-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{lightboxReel.tag} • Looping Forever 💖</span>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
