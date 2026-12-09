import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { maharaniiConfig } from '../../data/config';
import { soundFx } from '../../utils/sound';
import { MailOpen, Lock, X, Heart } from 'lucide-react';

export const OpenWhenVault = () => {
  const [activeEnv, setActiveEnv] = useState(null);
  const [openedIds, setOpenedIds] = useState([]);

  const openEnvelope = (env) => {
    soundFx.playEnvelopeOpen();
    setActiveEnv(env);
    if (!openedIds.includes(env.id)) {
      setOpenedIds((prev) => [...prev, env.id]);
    }
  };

  return (
    <section className="py-16 px-4 max-w-5xl mx-auto text-center">
      <div className="space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/30 text-sm font-semibold">
          <MailOpen className="w-4 h-4 text-rose-300" />
          <span>The "Open When..." Vault 💌</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Secret Envelopes For Every Mood ✨
        </h2>
        <p className="text-pink-200/80 font-cursive text-xl">
          Tap any sealed envelope whenever your heart needs a little magic
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {maharaniiConfig.openWhenEnvelopes.map((env, idx) => {
          const isOpened = openedIds.includes(env.id);
          return (
            <motion.button
              key={env.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => openEnvelope(env)}
              className={`text-left p-6 rounded-2xl bg-gradient-to-br ${env.color} backdrop-blur-xl border border-pink-300/35 shadow-xl cursor-pointer space-y-3 relative overflow-hidden`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs px-3 py-1 rounded-full bg-white/15 text-white font-semibold">
                  {env.badge}
                </span>
                {isOpened ? (
                  <MailOpen className="w-5 h-5 text-amber-300" />
                ) : (
                  <Lock className="w-4 h-4 text-pink-200/80" />
                )}
              </div>
              <h3 className="text-lg sm:text-xl font-bold font-outfit text-white leading-snug">
                {env.label}
              </h3>
              <p className="text-xs text-pink-100/75">
                {isOpened ? 'Opened • Tap to read again 💕' : 'Tap to break wax seal ♥'}
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* Modal Letter */}
      <AnimatePresence>
        {activeEnv && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveEnv(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.85, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full max-h-[84vh] flex flex-col bg-[#fffdfa] text-[#4a1d2f] p-6 sm:p-8 rounded-3xl border-4 border-pink-400 shadow-2xl text-center overflow-hidden"
            >
              <button
                onClick={() => setActiveEnv(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-pink-500 text-white hover:bg-pink-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="shrink-0 space-y-2 pb-3 border-b border-pink-100">
                <Heart className="w-9 h-9 text-rose-500 fill-rose-500 mx-auto animate-pulse" />
                <h3 className="text-2xl font-romance italic font-bold text-[#9d174d]">
                  {activeEnv.label}
                </h3>
              </div>

              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y letter-scroll pr-2 py-4 font-outfit text-base sm:text-lg font-medium leading-relaxed text-gray-800 whitespace-pre-line text-left select-text">
                {activeEnv.message}
              </div>

              <span className="inline-block text-xs font-outfit font-bold uppercase tracking-widest text-rose-500 pt-3 border-t border-pink-100 shrink-0">
                — Aapka Gitu • Pati & Bestie 👑❤️
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
