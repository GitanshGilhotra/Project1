import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { getImageById } from '../../data/images';
import { useRewards } from '../../context/RewardContext';
import { soundFx } from '../../utils/sound';
import { Gift, X, Sparkles } from 'lucide-react';

const BOXES = [
  {
    id: 1,
    color: 'from-pink-500 to-rose-500',
    label: 'Box #1: Portrait 📸',
    title: 'A Surprise Royal Portrait!',
    type: 'photo',
    imageId: 'gift-portrait',
    text: 'Nazar na lage Meri Sundarta Ki Devi Ji ko 🧿❤️ Sunlit glow & pink flowers — literally angel!'
  },
  {
    id: 2,
    color: 'from-amber-400 to-orange-500',
    label: 'Box #2: Compliment 💖',
    title: 'Royal Compliment Scroll',
    type: 'text',
    emoji: '👑✨',
    text: 'Chand bhi aapse sundarta udhar maange aur kahe — aaj main itni pyari lag rahi hoon! Bemisaal, Lajawaab — Meri Malkin Sahebaa!'
  },
  {
    id: 3,
    color: 'from-purple-500 to-indigo-600',
    label: 'Box #3: Music Wish 🎵',
    title: 'Birthday Chime & Voice Wish',
    type: 'sound',
    emoji: '🎶🎂',
    text: 'Happy Birthday Meri Pyaari Cutie Pieeeee! Subah ki fresh hawa mein aapki shehed-jaisi awaaz sunne ka jaldi wait hai 💕'
  },
  {
    id: 4,
    color: 'from-rose-500 to-red-600',
    label: 'Box #4: Bouquet 🌹',
    title: 'Endless Virtual Roses',
    type: 'text',
    emoji: '💐🌹',
    text: '1000 red roses for my Malika-e-Husn, Sultana & Noor-e-Nazar — har ek rose aapki har smile ke naam!'
  },
  {
    id: 5,
    color: 'from-emerald-400 to-teal-500',
    label: 'Box #5: Funny Meme 😂',
    title: 'Malkin Ji Supremacy Card 🙏',
    type: 'photo',
    imageId: 'gift-meme',
    text: 'POV: Trying to win Truth & Dare, Question games ya Drawing battles on VC against Maharani Saheba... Result: Haath jod ke surrender! 👑😂'
  },
  {
    id: 6,
    color: 'from-sky-400 to-blue-600',
    label: 'Box #6: Tight Hug 🫂',
    title: 'Giant First-Meet Hug Preview',
    type: 'hug',
    emoji: '🫂💋',
    text: 'Sending the tightest hugggggg! Aur jab milenge tab utha ke twirl + face pe gilli puchie pakki hai!'
  },
  {
    id: 7,
    color: 'from-fuchsia-500 to-amber-400',
    label: 'Box #7: Ultimate Gift 👑',
    title: 'The Ultimate Birthday Promise',
    type: 'text',
    emoji: '♾️💍',
    text: '8 months se bhi zyada mazboot yeh bachpan-jaisa bond hamesha badhta rahega! Future mein sath cooking, dance, office pickup & raat ki gedi — forever yours! ❤️'
  }
];

export const SevenGiftBoxes = () => {
  const { awardStamp, incrementGifts } = useRewards();
  const [openedIds, setOpenedIds] = useState([]);
  const [activeBox, setActiveBox] = useState(null);

  const openBox = (box) => {
    if (box.type === 'hug') soundFx.playHugSound();
    else soundFx.playChime();

    if (!openedIds.includes(box.id)) {
      const next = [...openedIds, box.id];
      setOpenedIds(next);
      incrementGifts(1);
      if (next.length >= 3) {
        awardStamp('seven_boxes');
      }
    }
    confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
    setActiveBox(box);
  };

  return (
    <section className="py-16 px-4 max-w-5xl mx-auto text-center">
      <div className="space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 text-pink-200 border border-pink-400/30 text-sm font-semibold">
          <Gift className="w-4 h-4 text-amber-300" />
          <span>Seven Mystery Birthday Gift Boxes 🎁</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Unwrap All 7 Royal Surprises ✨
        </h2>
        <p className="text-pink-200/80 text-sm font-outfit">
          Opened: <span className="text-amber-300 font-bold">{openedIds.length} / 7</span> (Open 3+ for Gift Explorer Stamp!)
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {BOXES.map((b, idx) => {
          const isOpen = openedIds.includes(b.id);
          return (
            <motion.button
              key={b.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              whileHover={{ scale: 1.06, rotate: [-1, 2, -1] }}
              whileTap={{ scale: 0.94 }}
              onClick={() => openBox(b)}
              className={`p-5 rounded-3xl bg-gradient-to-br ${b.color} border-2 border-white/60 shadow-2xl text-white cursor-pointer flex flex-col items-center justify-center gap-2 relative overflow-hidden ${
                idx === 6 ? 'col-span-2 sm:col-span-1 lg:col-span-2' : ''
              }`}
            >
              <span className="text-4xl drop-shadow">{isOpen ? '🎊' : '🎁'}</span>
              <span className="font-outfit font-bold text-sm">{b.label}</span>
              <span className="text-[11px] bg-black/25 px-2.5 py-0.5 rounded-full">
                {isOpen ? 'Opened ✓' : 'Tap to unwrap'}
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {activeBox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveBox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.85, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full glass-card-glow p-7 rounded-3xl border-2 border-pink-400 text-center space-y-4"
            >
              <button
                onClick={() => setActiveBox(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-pink-500 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {activeBox.type === 'photo' ? (() => {
                const imgObj = getImageById(activeBox.imageId || 'gift-portrait');
                return (
                  <div className="w-56 h-56 mx-auto rounded-2xl overflow-hidden border-2 border-amber-300 bg-white/10">
                    <img
                      src={imgObj.src}
                      alt={imgObj.caption}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = imgObj.fallback;
                      }}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                );
              })() : (
                <div className="text-6xl">{activeBox.emoji}</div>
              )}

              <h3 className="text-2xl font-extrabold font-cursive text-amber-300">
                {activeBox.title}
              </h3>
              <p className="font-outfit text-sm sm:text-base text-white/90 leading-relaxed">
                {activeBox.text}
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs text-pink-200">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>For My Maharani Saheba 👑</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
