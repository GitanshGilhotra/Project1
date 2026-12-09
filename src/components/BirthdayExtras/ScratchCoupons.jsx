import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { maharaniiConfig } from '../../data/config';
import { useRewards } from '../../context/RewardContext';
import { soundFx } from '../../utils/sound';
import { Ticket, Sparkles, CheckCircle2 } from 'lucide-react';

const ScratchCard = ({ coupon }) => {
  const { awardStamp, incrementGifts } = useRewards();
  const canvasRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const isDrawingRef = useRef(false);
  const checkCounterRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    // Rose-gold glittery metallic foil gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#f9a8d4');
    grad.addColorStop(0.5, '#fbcfe8');
    grad.addColorStop(1, '#fde68a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle shimmer dots
    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.45 + 0.15})`;
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 2.5 + 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Foil label
    ctx.fillStyle = '#831843';
    ctx.font = 'bold 16px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ SCRATCH HERE ✨', w / 2, h / 2 - 4);
    ctx.font = '12px Poppins, sans-serif';
    ctx.fillStyle = '#9d174d';
    ctx.fillText('Drag to reveal your birthday gift', w / 2, h / 2 + 18);
  }, []);

  const scratchAt = (clientX, clientY) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    // Check cleared ratio every few strokes
    checkCounterRef.current += 1;
    if (checkCounterRef.current % 8 === 0) {
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      for (let i = 3; i < pixels.length; i += 16) {
        if (pixels[i] < 128) transparent += 1;
      }
      const ratio = transparent / (pixels.length / 16);
      if (ratio > 0.42) {
        setRevealed(true);
        soundFx.playChime();
        awardStamp('scratch_card');
        incrementGifts(1);
        confetti({ particleCount: 55, spread: 70, origin: { y: 0.6 } });
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card-glow rounded-3xl p-4 border border-pink-400/40 relative overflow-hidden"
    >
      {/* Revealed Coupon Underneath */}
      <div className="relative h-44 rounded-2xl bg-gradient-to-br from-slate-900/90 to-pink-950/90 border border-pink-300/30 p-5 flex flex-col items-center justify-center text-center space-y-2 select-none">
        <div className="text-3xl">{coupon.emoji}</div>
        <h3 className="font-outfit font-extrabold text-lg sm:text-xl text-white">
          {coupon.title}
        </h3>
        <p className="text-xs text-pink-200/85 leading-snug max-w-xs">
          {coupon.desc}
        </p>
        <div className="pt-1 flex items-center gap-2">
          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/10 text-amber-200 border border-amber-300/30">
            {coupon.code}
          </span>
          {revealed && (
            <button
              onClick={() => {
                soundFx.playPop(620);
                setClaimed(true);
              }}
              className={`text-xs font-bold px-3 py-1 rounded-full transition-all cursor-pointer inline-flex items-center gap-1 ${
                claimed
                  ? 'bg-emerald-500/30 text-emerald-200 border border-emerald-400/50'
                  : 'bg-pink-500 text-white hover:bg-pink-600 shadow'
              }`}
            >
              {claimed ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Reserved With Love ❤️</span>
                </>
              ) : (
                <span>Save For Our Meet 💌</span>
              )}
            </button>
          )}
        </div>

        {/* Interactive Scratch Canvas Layer */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            width={320}
            height={176}
            onMouseDown={(e) => {
              isDrawingRef.current = true;
              scratchAt(e.clientX, e.clientY);
            }}
            onMouseMove={(e) => {
              if (isDrawingRef.current) scratchAt(e.clientX, e.clientY);
            }}
            onMouseUp={() => { isDrawingRef.current = false; }}
            onMouseLeave={() => { isDrawingRef.current = false; }}
            onTouchStart={(e) => {
              isDrawingRef.current = true;
              const t = e.touches[0];
              if (t) scratchAt(t.clientX, t.clientY);
            }}
            onTouchMove={(e) => {
              if (!isDrawingRef.current) return;
              const t = e.touches[0];
              if (t) scratchAt(t.clientX, t.clientY);
            }}
            onTouchEnd={() => { isDrawingRef.current = false; }}
            className="absolute inset-0 w-full h-full rounded-2xl cursor-crosshair touch-none"
          />
        )}
      </div>
    </motion.div>
  );
};

export const ScratchCoupons = () => (
  <section className="py-16 px-4 max-w-5xl mx-auto">
    <div className="text-center space-y-3 mb-10">
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/40 text-sm font-semibold">
        <Ticket className="w-4 h-4 text-amber-300" />
        <span>Scratch-Off Birthday Vouchers 🎟️</span>
        <Sparkles className="w-4 h-4 text-pink-300" />
      </div>
      <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
        Scratch To Unlock Your Gifts ✨
      </h2>
      <p className="text-pink-200/85 font-cursive text-xl">
        Foil scratch karke apna gift dekho — aur jab main aapse milne aaunga na, tab har ek gift pyaar se claim kar lena! 🤗❤️
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {maharaniiConfig.scratchCoupons.map((c) => (
        <ScratchCard key={c.id} coupon={c} />
      ))}
    </div>
  </section>
);
