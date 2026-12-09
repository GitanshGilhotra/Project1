import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { soundFx } from '../../utils/sound';
import { Mail, Stamp } from 'lucide-react';

const POSTCARDS = [
  {
    id: 1,
    place: 'Paris Coquette Avenue 🎀',
    stamp: '🇫🇷 BOWS',
    color: 'from-rose-100 to-pink-200',
    message: 'Sending pastel bows, macarons & a million kisses across every mile to Meri Maharani Saheba! 💋✨'
  },
  {
    id: 2,
    place: 'Chandni Chowk Rasmalai Stand 🍮',
    stamp: '🇮🇳 SWEET',
    color: 'from-amber-100 to-rose-100',
    message: 'Duniya ki saari meethai ek taraf, aur Meri Pyari Rasmalai ki ek smile ek taraf! Happy Birthday! 👑'
  },
  {
    id: 3,
    place: 'Celestial Starlight Villa 🌙',
    stamp: '✨ NOOR',
    color: 'from-purple-100 to-pink-100',
    message: 'Aaj taaron aur chand ne bhi letter bheja hai: "Noor-e-Nazar ki beauty se hum sab jealous hain!" 🧿💖'
  },
  {
    id: 4,
    place: 'Future Raat Ki Gedi Lane 🚗',
    stamp: '♾️ SOON',
    color: 'from-sky-100 to-rose-100',
    message: '8 months ka intezaar jald khatam hoga — car rides, dancing while cooking & tight hugs loading! 🫂❤️'
  }
];

export const BirthdayPostcards = () => {
  const [flippedIds, setFlippedIds] = useState([]);

  const toggleFlip = (id) => {
    soundFx.playPop(580);
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <section className="py-16 px-4 max-w-5xl mx-auto text-center">
      <div className="space-y-2 mb-10">
        <p className="font-cursive text-xl text-pink-300">♡ airmail stamped with love ♡</p>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 text-pink-200 border border-pink-400/30 text-sm font-semibold">
          <Mail className="w-4 h-4 text-amber-300" />
          <span>Birthday Postcard World 💌</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Tap Any Postcard To Flip & Read ✨
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {POSTCARDS.map((pc, idx) => {
          const isFlipped = flippedIds.includes(pc.id);
          return (
            <motion.button
              key={pc.id}
              onClick={() => toggleFlip(pc.id)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ scale: 1.03, rotate: idx % 2 === 0 ? -1 : 1 }}
              className={`text-left rounded-2xl p-6 bg-gradient-to-br ${pc.color} text-[#5b2136] border-4 border-white shadow-2xl cursor-pointer min-h-[180px] flex flex-col justify-between relative holo-hover`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-rose-500 font-bold">
                    {isFlipped ? 'POSTCARD MESSAGE' : 'GREETINGS FROM'}
                  </span>
                  <h3 className="font-romance italic font-bold text-2xl text-[#9d174d]">
                    {pc.place}
                  </h3>
                </div>
                <div className="px-2.5 py-1.5 rounded border-2 border-dashed border-rose-400 bg-white/70 text-[10px] font-mono font-bold text-rose-700 flex items-center gap-1 rotate-6">
                  <Stamp className="w-3 h-3" />
                  <span>{pc.stamp}</span>
                </div>
              </div>

              {isFlipped ? (
                <p className="font-cursive text-2xl text-[#4a1d2f] leading-snug pt-3">
                  "{pc.message}"
                </p>
              ) : (
                <p className="text-xs font-outfit font-bold text-rose-600/80 pt-6">
                  💌 Tap postcard to read handwritten birthday airmail note →
                </p>
              )}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};
