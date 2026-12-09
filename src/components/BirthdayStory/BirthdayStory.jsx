import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { maharaniiConfig } from '../../data/config';
import { useRewards } from '../../context/RewardContext';
import { soundFx } from '../../utils/sound';
import {
  BearsWithCake,
  InteractiveCakeSvg,
  RoseBouquetSvg,
  GiftBoxSvg
} from './CuteBearsSvg';
import { Mic, RotateCcw, ArrowRight, ArrowLeft, Heart, PartyPopper } from 'lucide-react';

// Soft floating pastel hearts matching the dreamy video vibe
const FloatingPastelHearts = () => {
  const hearts = [
    { left: '8%', top: '18%', size: 22, dur: 6, delay: 0 },
    { left: '86%', top: '22%', size: 26, dur: 7, delay: 1 },
    { left: '14%', top: '65%', size: 18, dur: 5.5, delay: 0.5 },
    { left: '84%', top: '68%', size: 24, dur: 6.5, delay: 1.4 },
    { left: '25%', top: '82%', size: 20, dur: 7.2, delay: 0.8 },
    { left: '72%', top: '84%', size: 19, dur: 6.2, delay: 2 },
    { left: '48%', top: '12%', size: 16, dur: 8, delay: 0.3 }
  ];
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {hearts.map((h, i) => (
        <motion.div
          key={i}
          style={{ left: h.left, top: h.top, fontSize: h.size }}
          animate={{ y: [-10, 12, -10], opacity: [0.22, 0.45, 0.22], scale: [1, 1.12, 1] }}
          transition={{ duration: h.dur, repeat: Infinity, delay: h.delay, ease: 'easeInOut' }}
          className="absolute text-rose-300 select-none"
        >
          ♥
        </motion.div>
      ))}
    </div>
  );
};

export const BirthdayStory = ({ onStartMusic, onEnterWonderland }) => {
  const { awardStamp, incrementBalloons } = useRewards();
  const [step, setStep] = useState(1);

  // Act 1 state (escaping No button)
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const [noAttempt, setNoAttempt] = useState(0);
  const noTexts = ['No', 'Are you sure? 🥺', 'Nope!', 'Click Yes! 💕', 'Nice try 😂'];

  // Act 2 state (4 balloons)
  const [popped, setPopped] = useState([false, false, false, false]);

  // Act 3 state (Candle + Mic blow)
  const [candleBlown, setCandleBlown] = useState(false);
  const [micListening, setMicListening] = useState(false);
  const [blowLevel, setBlowLevel] = useState(0);
  const micCleanupRef = useRef(null);

  // Act 4 state (Bouquet petal shower)
  const [extraPetals, setExtraPetals] = useState(0);

  // Act 5 state (Swipeable Polaroid deck)
  const [cardIndex, setCardIndex] = useState(0);
  const [flippedCard, setFlippedCard] = useState(false);

  // Act 6 state (Envelope + Letter)
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

  // Clean up mic if leaving step 3
  useEffect(() => {
    if (step !== 3 && micCleanupRef.current) {
      micCleanupRef.current();
      micCleanupRef.current = null;
    }
  }, [step]);

  const handleStartYes = () => {
    soundFx.playChime();
    if (onStartMusic) onStartMusic();
    confetti({ particleCount: 70, spread: 80, origin: { y: 0.65 }, colors: ['#f472b6', '#fb7185', '#fde047', '#a78bfa'] });
    setStep(2);
  };

  const dodgeNo = () => {
    soundFx.playSqueak();
    setNoOffset({
      x: Math.random() * 180 - 90,
      y: Math.random() * 100 - 50
    });
    setNoAttempt((n) => (n + 1) % noTexts.length);
  };

  const handlePopBalloon = (idx, e) => {
    if (popped[idx]) return;
    soundFx.playBalloonPop();
    incrementBalloons(1);
    const updated = [...popped];
    updated[idx] = true;
    setPopped(updated);

    const rect = e.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 35,
      spread: 65,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight
      },
      colors: [maharaniiConfig.story.balloonColors[idx].confetti, '#fb7185', '#fde047']
    });

    if (updated.every(Boolean)) {
      awardStamp('story_balloons');
      setTimeout(() => soundFx.playChime(), 250);
    }
  };

  const triggerBlowOut = () => {
    if (candleBlown) return;
    soundFx.playCandleBlow();
    setCandleBlown(true);
    awardStamp('story_candle');
    if (micCleanupRef.current) {
      micCleanupRef.current();
      micCleanupRef.current = null;
    }
    confetti({
      particleCount: 95,
      spread: 110,
      origin: { y: 0.55 },
      colors: ['#fb7185', '#fde047', '#f472b6', '#ffffff']
    });
  };

  const enableMicBlow = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      triggerBlowOut();
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);

      setMicListening(true);
      let active = true;
      let rafId = null;

      const checkVolume = () => {
        if (!active) return;
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        const pct = Math.min(100, Math.round((avg / 65) * 100));
        setBlowLevel(pct);
        if (avg > 45) {
          triggerBlowOut();
          return;
        }
        rafId = requestAnimationFrame(checkVolume);
      };
      checkVolume();

      micCleanupRef.current = () => {
        active = false;
        if (rafId) cancelAnimationFrame(rafId);
        stream.getTracks().forEach((t) => t.stop());
        ctx.close().catch(() => {});
        setMicListening(false);
      };
    } catch {
      // Fallback gracefully if mic permission denied
      triggerBlowOut();
    }
  };

  const nextCard = () => {
    soundFx.playPop(540);
    setFlippedCard(false);
    setCardIndex((prev) => (prev + 1) % maharaniiConfig.gallery.length);
  };

  const prevCard = () => {
    soundFx.playPop(460);
    setFlippedCard(false);
    setCardIndex((prev) => (prev - 1 + maharaniiConfig.gallery.length) % maharaniiConfig.gallery.length);
  };

  const handleOpenEnvelope = () => {
    if (envelopeOpened) return;
    soundFx.playEnvelopeOpen();
    setEnvelopeOpened(true);
  };

  const handleGiftTap = () => {
    soundFx.playChime();
    confetti({ particleCount: 140, spread: 110, origin: { y: 0.6 }, colors: ['#ff4d8d', '#fde047', '#60a5fa', '#34d399', '#a78bfa'] });
    setTimeout(() => {
      confetti({ particleCount: 90, angle: 60, spread: 70, origin: { x: 0.1, y: 0.7 } });
      confetti({ particleCount: 90, angle: 120, spread: 70, origin: { x: 0.9, y: 0.7 } });
    }, 300);
    setTimeout(() => setStep(8), 750);
  };

  const handleReplay = () => {
    soundFx.playPop(500);
    setStep(1);
    setPopped([false, false, false, false]);
    setCandleBlown(false);
    setBlowLevel(0);
    setCardIndex(0);
    setFlippedCard(false);
    setEnvelopeOpened(false);
    setNoOffset({ x: 0, y: 0 });
  };

  const totalSteps = 8;

  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-[#fff5f7] via-[#fde8ef] to-[#fdf2f8] text-[#5b2136] flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      <FloatingPastelHearts />

      <div className="relative z-10 w-full max-w-xl mx-auto">
        <AnimatePresence mode="wait">
          {/* ================= ACT 1: GREETING CARD ================= */}
          {step === 1 && (
            <motion.div
              key="act1"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.96 }}
              transition={{ duration: 0.45 }}
              className="paper-card rounded-[2rem] p-8 sm:p-10 text-center border border-rose-200/80 space-y-5"
            >
              <h1 className="font-romance italic font-bold text-3xl sm:text-5xl text-[#9d174d] tracking-tight">
                {maharaniiConfig.story.greetingTitle}
              </h1>

              <BearsWithCake showBunting={true} />

              <p className="font-romance italic text-xl sm:text-2xl text-[#7f1d3f] pt-1">
                {maharaniiConfig.story.greetingSubtitle}
              </p>

              <div className="flex items-center justify-center gap-4 pt-2 min-h-[64px]">
                <motion.button
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleStartYes}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#e14b6a] to-[#ec4899] text-white font-outfit font-bold text-lg shadow-lg shadow-rose-300/60 cursor-pointer"
                >
                  Yes 💕
                </motion.button>

                <motion.button
                  animate={{ x: noOffset.x, y: noOffset.y }}
                  transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                  onMouseEnter={dodgeNo}
                  onClick={dodgeNo}
                  onTouchStart={dodgeNo}
                  className="px-7 py-3 rounded-xl bg-white text-[#7f1d3f] border border-rose-200 font-outfit font-semibold text-base shadow-sm cursor-pointer"
                >
                  {noTexts[noAttempt]}
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* ================= ACT 2: POP ALL 4 BALLOONS ================= */}
          {step === 2 && (
            <motion.div
              key="act2"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              className="paper-card rounded-[2rem] p-8 sm:p-10 text-center border border-rose-200/80 space-y-6"
            >
              <div className="space-y-1">
                <h2 className="font-romance italic font-bold text-3xl sm:text-4xl text-[#9d174d]">
                  Pop all 4 balloons 🎈
                </h2>
                <p className="text-sm font-outfit text-rose-500/80">
                  Tap each balloon to reveal your secret message!
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 py-4 max-w-sm mx-auto">
                {maharaniiConfig.story.balloonWords.map((word, idx) => {
                  const palette = maharaniiConfig.story.balloonColors[idx];
                  const isPopped = popped[idx];
                  return (
                    <div key={idx} className="h-36 flex items-center justify-center relative">
                      <AnimatePresence mode="wait">
                        {!isPopped ? (
                          <motion.button
                            key="balloon"
                            onClick={(e) => handlePopBalloon(idx, e)}
                            animate={{
                              y: [0, -8 - (idx % 2) * 4, 0],
                              rotate: [-2, 2, -2]
                            }}
                            transition={{
                              duration: 2.5 + idx * 0.3,
                              repeat: Infinity,
                              ease: 'easeInOut'
                            }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.85 }}
                            className="flex flex-col items-center cursor-pointer group focus:outline-none"
                          >
                            {/* Glossy Pastel Balloon */}
                            <div className={`w-20 h-24 rounded-full bg-gradient-to-br ${palette.bg} shadow-lg relative flex items-center justify-center border border-white/50`}>
                              <div className="absolute top-3 left-3.5 w-4 h-7 bg-white/50 rounded-full rotate-[25deg] blur-[1px]" />
                              <span className="text-white/90 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                POP!
                              </span>
                            </div>
                            {/* Knot & Curly String */}
                            <div
                              className="w-2.5 h-2 rotate-45 -mt-1"
                              style={{ backgroundColor: palette.ribbon }}
                            />
                            <svg width="20" height="32" viewBox="0 0 20 32" className="-mt-0.5">
                              <path
                                d="M10 0 Q16 8 8 16 Q2 24 11 32"
                                stroke={palette.ribbon}
                                strokeWidth="1.8"
                                fill="none"
                              />
                            </svg>
                          </motion.button>
                        ) : (
                          <motion.div
                            key="word"
                            initial={{ scale: 0.3, opacity: 0, rotate: -10 }}
                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 14 }}
                            className="px-4 py-2 rounded-2xl bg-rose-50 border border-rose-200 shadow-sm"
                          >
                            <span className="font-romance italic font-bold text-2xl sm:text-3xl text-[#be185d]">
                              {word}
                            </span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {popped.every(Boolean) && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 pt-2"
                >
                  <div className="inline-block px-5 py-2 rounded-full bg-rose-100 text-[#9d174d] font-romance italic font-bold text-xl">
                    "{maharaniiConfig.story.balloonWords.join(' ')}" 💖
                  </div>
                  <div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        soundFx.playPop(580);
                        setStep(3);
                      }}
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#e14b6a] to-[#ec4899] text-white font-outfit font-bold shadow-lg cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* ================= ACT 3: BLOW THE CANDLE ================= */}
          {step === 3 && (
            <motion.div
              key="act3"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              className="paper-card rounded-[2rem] p-8 sm:p-10 text-center border border-rose-200/80 space-y-5"
            >
              <h2 className="font-romance italic font-bold text-3xl sm:text-4xl text-[#9d174d]">
                {maharaniiConfig.story.cakeTitle}
              </h2>

              <div className="py-2 cursor-pointer" onClick={triggerBlowOut}>
                <InteractiveCakeSvg blown={candleBlown} />
              </div>

              {!candleBlown ? (
                <div className="space-y-4">
                  <p className="text-sm font-outfit text-rose-600/80">
                    Blow into your mic or tap the cake to make your birthday wish!
                  </p>

                  {micListening && (
                    <div className="max-w-xs mx-auto space-y-1.5">
                      <div className="w-full h-3 bg-rose-100 rounded-full overflow-hidden border border-rose-200">
                        <div
                          className="h-full bg-gradient-to-r from-pink-400 to-rose-600 transition-all duration-75"
                          style={{ width: `${blowLevel}%` }}
                        />
                      </div>
                      <p className="text-xs font-outfit text-rose-500 animate-pulse">
                        🎤 Listening... Blow gently on your microphone!
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {!micListening && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={enableMicBlow}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-rose-300 text-[#9d174d] font-outfit font-semibold text-sm shadow-sm cursor-pointer"
                      >
                        <Mic className="w-4 h-4 text-rose-500" />
                        <span>Use Mic to Blow</span>
                      </motion.button>
                    )}

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={triggerBlowOut}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#e14b6a] to-[#ec4899] text-white font-outfit font-bold text-sm shadow-md cursor-pointer"
                    >
                      <span>💨 Blow Out Candle</span>
                    </motion.button>
                  </div>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4 pt-2"
                >
                  <p className="font-romance italic font-bold text-2xl sm:text-3xl text-[#be185d]">
                    {maharaniiConfig.story.cakeWishLine} ✨
                  </p>
                  <p className="font-outfit text-sm text-rose-700/80 max-w-sm mx-auto">
                    {maharaniiConfig.story.cakeWishSub}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      soundFx.playPop(580);
                      setStep(4);
                    }}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#e14b6a] to-[#ec4899] text-white font-outfit font-bold shadow-lg cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          )}

          {/* ================= ACT 4: YOUR ROSE BOUQUET ================= */}
          {step === 4 && (
            <motion.div
              key="act4"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              className="paper-card rounded-[2rem] p-8 sm:p-10 text-center border border-rose-200/80 space-y-5 relative overflow-hidden"
            >
              <h2 className="font-romance italic font-bold text-3xl sm:text-4xl text-[#9d174d]">
                {maharaniiConfig.story.bouquetTitle}
              </h2>

              <div
                onClick={() => {
                  soundFx.playPop(620);
                  setExtraPetals((p) => p + 1);
                  confetti({ particleCount: 25, spread: 70, origin: { y: 0.5 }, colors: ['#e11d48', '#fb7185', '#fda4af'] });
                }}
                className="flex justify-center cursor-pointer relative"
                title="Tap for rose petals!"
              >
                <RoseBouquetSvg />
              </div>

              <p className="font-romance italic text-lg sm:text-xl text-[#7f1d3f] max-w-sm mx-auto">
                "{maharaniiConfig.story.bouquetNote}"
              </p>

              <p className="text-xs font-outfit text-rose-400">
                (Tap the roses for petal magic {extraPetals > 0 ? `• ${extraPetals}x 🌹` : '✨'})
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  soundFx.playPop(580);
                  setStep(5);
                }}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#e14b6a] to-[#ec4899] text-white font-outfit font-bold shadow-lg cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          )}

          {/* ================= ACT 5: SOME SWEET MOMENTS (SWIPE DECK) ================= */}
          {step === 5 && (
            <motion.div
              key="act5"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              className="paper-card rounded-[2rem] p-7 sm:p-10 text-center border border-rose-200/80 space-y-5"
            >
              <div>
                <h2 className="font-romance italic font-bold text-3xl sm:text-4xl text-[#9d174d]">
                  {maharaniiConfig.story.momentsTitle}
                </h2>
                <p className="text-xs sm:text-sm font-outfit text-rose-500/80 mt-1">
                  {maharaniiConfig.story.momentsHint} • Tap card to read secret note 💌
                </p>
              </div>

              {/* Stacked Swipeable Polaroid Card */}
              <div className="relative h-[340px] flex items-center justify-center select-none">
                {/* Decorative stacked background cards */}
                <div className="absolute w-64 h-[310px] bg-white rounded-2xl border border-rose-200 shadow-md -rotate-6 translate-x-[-8px]" />
                <div className="absolute w-64 h-[310px] bg-white rounded-2xl border border-rose-200 shadow-md rotate-6 translate-x-[8px]" />

                <AnimatePresence mode="wait">
                  {(() => {
                    const current = maharaniiConfig.gallery[cardIndex];
                    return (
                      <motion.div
                        key={current.id}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.45}
                        onDragEnd={(_, info) => {
                          if (info.offset.x < -70 || info.offset.x > 70) {
                            nextCard();
                          }
                        }}
                        initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, x: 140, rotate: 14 }}
                        transition={{ type: 'spring', stiffness: 240, damping: 20 }}
                        onClick={() => {
                          soundFx.playPop(560);
                          setFlippedCard((f) => !f);
                        }}
                        className="relative z-10 w-64 bg-white p-3.5 pb-5 rounded-2xl shadow-xl border-2 border-rose-100 cursor-grab active:cursor-grabbing"
                      >
                        {!flippedCard ? (
                          <>
                            <div className="aspect-square rounded-xl overflow-hidden bg-rose-50">
                              <img
                                src={current.image}
                                alt={current.caption}
                                className="w-full h-full object-cover object-top pointer-events-none"
                              />
                            </div>
                            <p className="font-romance italic font-bold text-xl text-[#9d174d] mt-3">
                              {current.caption}
                            </p>
                            <p className="text-[11px] font-outfit uppercase tracking-widest text-rose-400">
                              {current.date} • {cardIndex + 1}/{maharaniiConfig.gallery.length}
                            </p>
                          </>
                        ) : (
                          <div className="h-[270px] flex flex-col items-center justify-center p-4 bg-gradient-to-br from-rose-50 to-pink-50 rounded-xl border border-rose-200 space-y-3">
                            <Heart className="w-8 h-8 text-rose-500 fill-rose-500 animate-pulse" />
                            <p className="font-cursive text-2xl text-[#9d174d] leading-snug">
                              {current.backNote}
                            </p>
                            <span className="text-[11px] font-outfit text-rose-400">
                              (Tap to flip back)
                            </span>
                          </div>
                        )}
                      </motion.div>
                    );
                  })()}
                </AnimatePresence>
              </div>

              {/* Deck Navigation + Continue */}
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={prevCard}
                  className="p-2.5 rounded-full bg-white border border-rose-200 text-[#9d174d] hover:bg-rose-50 shadow-sm cursor-pointer"
                  aria-label="Previous card"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    soundFx.playPop(580);
                    setStep(6);
                  }}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#e14b6a] to-[#ec4899] text-white font-outfit font-bold shadow-lg cursor-pointer"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
                <button
                  onClick={nextCard}
                  className="p-2.5 rounded-full bg-white border border-rose-200 text-[#9d174d] hover:bg-rose-50 shadow-sm cursor-pointer"
                  aria-label="Next card"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* ================= ACT 6: MESSAGE FROM MY HEART (3D ENVELOPE) ================= */}
          {step === 6 && (
            <motion.div
              key="act6"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              className="paper-card rounded-[2rem] p-7 sm:p-10 text-center border border-rose-200/80 space-y-6"
            >
              <h2 className="font-romance italic font-bold text-3xl sm:text-4xl text-[#9d174d]">
                {maharaniiConfig.story.envelopeTitle}
              </h2>

              <AnimatePresence mode="wait">
                {!envelopeOpened ? (
                  <motion.div
                    key="closed-env"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 1.05, opacity: 0 }}
                    onClick={handleOpenEnvelope}
                    whileHover={{ scale: 1.04, rotate: -1 }}
                    whileTap={{ scale: 0.96 }}
                    className="mx-auto max-w-xs py-6 cursor-pointer space-y-4"
                  >
                    {/* Gold-trimmed Cream 3D Envelope */}
                    <div className="relative w-72 h-48 mx-auto rounded-2xl bg-gradient-to-br from-[#fffdf7] to-[#f8ead7] border-2 border-[#d4af37]/70 shadow-2xl overflow-hidden flex items-center justify-center">
                      {/* Envelope Flap Lines */}
                      <svg viewBox="0 0 288 192" className="absolute inset-0 w-full h-full">
                        <polygon points="0,0 144,106 288,0" fill="#fbf0de" stroke="#d4af37" strokeWidth="2" />
                        <line x1="0" y1="192" x2="112" y2="90" stroke="#d4af37" strokeWidth="1.5" opacity="0.6" />
                        <line x1="288" y1="192" x2="176" y2="90" stroke="#d4af37" strokeWidth="1.5" opacity="0.6" />
                      </svg>
                      {/* Wax Heart Seal */}
                      <motion.div
                        animate={{ scale: [1, 1.12, 1] }}
                        transition={{ duration: 1.6, repeat: Infinity }}
                        className="relative z-10 mt-6 w-12 h-12 rounded-full bg-gradient-to-br from-rose-500 to-red-700 shadow-lg flex items-center justify-center border-2 border-amber-200 text-white text-xl"
                      >
                        ❤️
                      </motion.div>
                    </div>
                    <p className="text-xs font-outfit tracking-[0.25em] uppercase text-rose-500 font-bold animate-pulse">
                      {maharaniiConfig.story.envelopeHint}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="opened-letter"
                    initial={{ opacity: 0, y: 30, scale: 0.94 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 180, damping: 18 }}
                    className="relative bg-[#fffdfa] border-2 border-rose-200 rounded-2xl p-5 sm:p-7 text-left shadow-inner flex flex-col max-h-[58vh]"
                  >
                    <div className="flex items-center justify-between border-b border-rose-100 pb-3 shrink-0">
                      <div>
                        <span className="font-romance italic font-bold text-xl sm:text-2xl text-[#9d174d] block">
                          {maharaniiConfig.letter.heading}
                        </span>
                        <span className="text-[11px] font-outfit text-rose-400">
                          Scroll down to read full letter ↓
                        </span>
                      </div>
                      <span className="w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center text-sm shadow shrink-0">
                        ♥
                      </span>
                    </div>

                    <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y letter-scroll pr-2.5 py-3 font-outfit text-[15px] sm:text-base font-medium text-[#3d1626] leading-relaxed whitespace-pre-line select-text">
                      {maharaniiConfig.letter.body}
                    </div>

                    <div className="flex items-end justify-between pt-3 border-t border-rose-100 shrink-0">
                      <span className="text-xs font-outfit font-semibold text-rose-500 max-w-[230px]">
                        {maharaniiConfig.letter.ps}
                      </span>
                      <span className="text-3xl sm:text-4xl select-none" title="Cute Bear Sticker">
                        🧸
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {envelopeOpened && (
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    soundFx.playPop(600);
                    setStep(7);
                  }}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#e14b6a] to-[#ec4899] text-white font-outfit font-bold shadow-lg cursor-pointer"
                >
                  <span>One last surprise</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              )}
            </motion.div>
          )}

          {/* ================= ACT 7: ONE LAST THING (TAP THE GIFT) ================= */}
          {step === 7 && (
            <motion.div
              key="act7"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.15 }}
              className="paper-card rounded-[2rem] p-10 sm:p-14 text-center border border-rose-200/80 space-y-6"
            >
              <div className="space-y-1">
                <h2 className="font-romance italic font-bold text-3xl sm:text-5xl text-[#9d174d]">
                  {maharaniiConfig.story.giftTitle}
                </h2>
                <p className="text-sm font-outfit text-rose-500/80">
                  {maharaniiConfig.story.giftHint}
                </p>
              </div>

              <div className="flex justify-center py-4" onClick={handleGiftTap}>
                <GiftBoxSvg />
              </div>

              <p className="text-xs font-outfit text-rose-400">
                (Go ahead, unwrap your big birthday surprise!)
              </p>
            </motion.div>
          )}

          {/* ================= ACT 8: GRAND FINALE + WONDERLAND PORTAL ================= */}
          {step === 8 && (
            <motion.div
              key="act8"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 180, damping: 16 }}
              className="paper-card rounded-[2rem] p-8 sm:p-10 text-center border-2 border-rose-300 space-y-5"
            >
              <div className="w-56 h-56 mx-auto rounded-full bg-gradient-to-br from-rose-100 to-pink-200/70 border-4 border-white shadow-xl flex items-center justify-center overflow-hidden p-2">
                <BearsWithCake showBunting={false} />
              </div>

              <div className="space-y-2">
                <h2 className="font-romance italic font-bold text-3xl sm:text-4xl text-[#9d174d]">
                  {maharaniiConfig.story.finaleTitle}
                </h2>
                <p className="font-cursive text-2xl text-[#be185d]">
                  {maharaniiConfig.story.finaleSubtitle}
                </p>
                <p className="font-outfit text-sm text-rose-700/80">
                  {maharaniiConfig.story.finalePoem}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 12px 30px rgba(225, 29, 72, 0.35)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    soundFx.playChime();
                    if (onEnterWonderland) onEnterWonderland();
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#e11d48] via-[#ec4899] to-[#8b5cf6] text-white font-outfit font-bold text-base shadow-xl cursor-pointer"
                >
                  <PartyPopper className="w-5 h-5 text-amber-200" />
                  <span>Open Birthday Wonderland ✨</span>
                </motion.button>

                <button
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white border border-rose-200 text-[#9d174d] font-outfit font-semibold text-sm hover:bg-rose-50 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Replay</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step Progress Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {Array.from({ length: totalSteps }).map((_, idx) => {
            const s = idx + 1;
            return (
              <button
                key={s}
                onClick={() => {
                  soundFx.playPop(480 + s * 25);
                  setStep(s);
                }}
                title={`Scene ${s}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  step === s
                    ? 'w-8 bg-rose-500 shadow-sm'
                    : s < step
                    ? 'w-2.5 bg-rose-400/70'
                    : 'w-2.5 bg-rose-200 hover:bg-rose-300'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
