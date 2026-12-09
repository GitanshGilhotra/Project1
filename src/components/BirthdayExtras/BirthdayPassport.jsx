import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useRewards, PASSPORT_MISSIONS } from '../../context/RewardContext';
import { soundFx } from '../../utils/sound';
import { Award, Crown, Lock, Sparkles, Gift, CheckCircle2 } from 'lucide-react';

export const BirthdayPassport = () => {
  const { progress } = useRewards();
  const [showVault, setShowVault] = useState(false);

  const completed = progress.stamps.length;
  const total = PASSPORT_MISSIONS.length;
  const remaining = Math.max(0, 4 - completed);

  const openUltimateVault = () => {
    if (!progress.ultimateUnlocked) {
      soundFx.playSqueak();
      return;
    }
    soundFx.playChime();
    confetti({ particleCount: 150, spread: 120, origin: { y: 0.55 } });
    setShowVault(true);
  };

  return (
    <section className="py-14 px-4 max-w-5xl mx-auto">
      <div className="glass-card-glow rounded-3xl p-6 sm:p-10 border-2 border-amber-300/45 space-y-8 relative overflow-hidden">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-pink-300/20 pb-6">
          <div className="space-y-2 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/40 text-xs font-bold">
              <Crown className="w-4 h-4 text-amber-300" />
              <span>ROYAL BIRTHDAY PASSPORT 🛂</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-outfit text-white glow-text-pink">
              Malkin Ji's Celebration Passport 👑
            </h2>
            <p className="text-sm text-pink-200/80 font-outfit">
              Play experiences below to collect stamps & unlock the Secret Royal Crown Vault!
            </p>
          </div>

          {/* Live Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            {[
              { label: 'Stamps', val: `${completed}/${total}` },
              { label: 'Balloons', val: progress.balloonsPopped },
              { label: 'Gifts Opened', val: progress.giftsUnlocked },
              { label: 'Plushies', val: progress.plushiesWon.length }
            ].map((s, idx) => (
              <div key={idx} className="px-3 py-2 rounded-2xl bg-white/10 border border-white/15">
                <p className="text-lg sm:text-xl font-extrabold text-amber-300 font-outfit">{s.val}</p>
                <p className="text-[11px] text-pink-100/80">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stamps Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {PASSPORT_MISSIONS.map((m) => {
            const hasStamp = progress.stamps.includes(m.id);
            return (
              <motion.div
                key={m.id}
                whileHover={{ scale: 1.03 }}
                className={`p-4 rounded-2xl border text-center space-y-2 transition-all ${
                  hasStamp
                    ? 'bg-gradient-to-br from-pink-500/25 to-amber-400/20 border-amber-300/60 shadow-lg'
                    : 'bg-white/5 border-white/10 opacity-70'
                }`}
              >
                <div className={`text-3xl ${hasStamp ? '' : 'grayscale opacity-50'}`}>{m.icon}</div>
                <p className="text-sm font-bold text-white font-outfit flex items-center justify-center gap-1">
                  <span>{m.title}</span>
                  {hasStamp && <CheckCircle2 className="w-4 h-4 text-emerald-300" />}
                </p>
                <p className="text-[11px] text-pink-200/75">{m.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Ultimate Secret Vault Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-amber-500/20 border border-amber-300/40">
          <div className="text-left space-y-1">
            <p className="font-bold text-white font-outfit flex items-center gap-2">
              {progress.ultimateUnlocked ? (
                <>
                  <Sparkles className="w-5 h-5 text-amber-300 animate-spin-slow" />
                  <span>Ultimate Maharani Crown Gift UNLOCKED! 🎉</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 text-pink-300" />
                  <span>Secret Royal Gift Vault ({remaining} more stamps needed to unlock!)</span>
                </>
              )}
            </p>
            <p className="text-xs text-pink-100/80">
              Complete any 4 birthday missions to unlock the golden surprise vault.
            </p>
          </div>

          <motion.button
            whileHover={progress.ultimateUnlocked ? { scale: 1.06 } : {}}
            whileTap={progress.ultimateUnlocked ? { scale: 0.95 } : {}}
            onClick={openUltimateVault}
            className={`px-6 py-3 rounded-full font-outfit font-bold text-sm inline-flex items-center gap-2 shrink-0 transition-all ${
              progress.ultimateUnlocked
                ? 'bg-gradient-to-r from-amber-400 to-pink-500 text-slate-950 shadow-xl cursor-pointer'
                : 'bg-white/10 text-pink-200/60 border border-white/15 cursor-not-allowed'
            }`}
          >
            <Gift className="w-4 h-4" />
            <span>{progress.ultimateUnlocked ? 'Open Secret Crown Vault 👑' : 'Locked 🔒'}</span>
          </motion.button>
        </div>
      </div>

      {/* Ultimate Secret Vault Modal */}
      <AnimatePresence>
        {showVault && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowVault(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full glass-card-glow p-8 rounded-3xl border-2 border-amber-300 text-center space-y-5"
            >
              <div className="text-6xl animate-bounce">👑🏆💖</div>
              <h3 className="text-3xl font-extrabold font-cursive text-amber-300 glow-text-gold">
                Official Queen's Ultimate Reward!
              </h3>
              <p className="text-base font-outfit text-white/90 leading-relaxed">
                Congratulations Meri Maharani Saheba! You unlocked the Royal Crown Vault! Your reward:
                <span className="block mt-2 text-pink-300 font-bold text-lg">
                  "Lifetime VIP Pass: Unlimited Pampering, Rasmalai Dates, First-Meet Tightest Hug & Forever Priority Status — jab main aapse milne aaunga na, tab har ek gift pyaar se claim kar lena!" ♾️🧿
                </span>
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/40 text-xs font-bold">
                <Award className="w-4 h-4" />
                <span>Verified By Aapka Gitu • Pati & Bestie Forever ❤️</span>
              </div>
              <div>
                <button
                  onClick={() => setShowVault(false)}
                  className="px-7 py-2.5 rounded-full bg-pink-500 text-white font-bold text-sm cursor-pointer"
                >
                  Claim & Close ✨
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
