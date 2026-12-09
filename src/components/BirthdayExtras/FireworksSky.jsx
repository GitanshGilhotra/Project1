import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { soundFx } from '../../utils/sound';
import { Sparkles, Flame, Send, Pencil } from 'lucide-react';

export const FireworksSky = () => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const skyTextRef = useRef({ text: '', alpha: 0 });
  const drawingRef = useRef({ active: false, points: [] });
  const [burstCount, setBurstCount] = useState(0);
  const [wishInput, setWishInput] = useState('');

  const colors = ['#ff4d8d', '#fde047', '#60a5fa', '#34d399', '#c084fc', '#fb7185', '#ffffff'];

  const spawnBurst = (x, y, heartMode = false) => {
    soundFx.playFirework();
    setBurstCount((c) => c + 1);
    const baseColor = colors[Math.floor(Math.random() * colors.length)];
    const count = heartMode ? 48 : 56;

    for (let i = 0; i < count; i++) {
      let vx, vy;
      if (heartMode) {
        const t = (i / count) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        vx = hx * 0.22;
        vy = hy * 0.22;
      } else {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
        const speed = Math.random() * 4.5 + 1.5;
        vx = Math.cos(angle) * speed;
        vy = Math.sin(angle) * speed;
      }
      particlesRef.current.push({
        x,
        y,
        vx,
        vy,
        alpha: 1,
        color: Math.random() > 0.35 ? baseColor : colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 2.5 + 1.5
      });
    }
  };

  const burstDrawnShape = (points) => {
    soundFx.playFirework();
    setBurstCount((c) => c + 1);
    const step = Math.max(1, Math.floor(points.length / 45));
    for (let i = 0; i < points.length; i += step) {
      const pt = points[i];
      const col = colors[i % colors.length];
      for (let k = 0; k < 5; k++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = Math.random() * 2.2 + 0.5;
        particlesRef.current.push({
          x: pt.x,
          y: pt.y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          alpha: 1,
          color: col,
          size: Math.random() * 2.5 + 1.8
        });
      }
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;

    const render = () => {
      ctx.fillStyle = 'rgba(10, 8, 28, 0.22)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Live glowing stroke preview while user draws in the sky
      if (drawingRef.current.active && drawingRef.current.points.length > 1) {
        const pts = drawingRef.current.points;
        ctx.save();
        ctx.strokeStyle = '#fde68a';
        ctx.shadowColor = '#ff4d8d';
        ctx.shadowBlur = 14;
        ctx.lineWidth = 3.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          ctx.lineTo(pts[i].x, pts[i].y);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Render glowing animated Wish Text in the night sky
      if (skyTextRef.current.alpha > 0.02 && skyTextRef.current.text) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, skyTextRef.current.alpha);
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.shadowColor = '#ff4d8d';
        ctx.shadowBlur = 24;
        ctx.fillStyle = '#fde68a';
        ctx.fillText(`✨ ${skyTextRef.current.text} ✨`, canvas.width / 2, canvas.height / 2);
        ctx.restore();
        skyTextRef.current.alpha = Math.max(0, skyTextRef.current.alpha - 0.004);
      }

      const next = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.vx *= 0.985;
        p.alpha -= 0.015;
        if (p.alpha > 0.02) {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          next.push(p);
        }
      }
      ctx.globalAlpha = 1;
      particlesRef.current = next;
      rafId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(rafId);
  }, []);

  const getCoords = (clientX, clientY) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height
    };
  };

  const startDraw = (clientX, clientY) => {
    if (!canvasRef.current) return;
    drawingRef.current = { active: true, points: [getCoords(clientX, clientY)] };
  };

  const moveDraw = (clientX, clientY) => {
    if (!drawingRef.current.active || !canvasRef.current) return;
    drawingRef.current.points.push(getCoords(clientX, clientY));
  };

  const endDraw = () => {
    if (!drawingRef.current.active) return;
    const pts = drawingRef.current.points;
    drawingRef.current = { active: false, points: [] };
    if (pts.length > 5) {
      burstDrawnShape(pts);
    } else if (pts.length >= 1) {
      spawnBurst(pts[0].x, pts[0].y, Math.random() > 0.45);
    }
  };

  const launchShow = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    skyTextRef.current = { text: 'Happy Birthday, My Beautiful Queen! 👑', alpha: 1.7 };
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        const x = 90 + Math.random() * (canvas.width - 180);
        const y = 60 + Math.random() * (canvas.height - 150);
        spawnBurst(x, y, i % 2 === 0);
      }, i * 280);
    }
  };

  const launchWishToSky = (e) => {
    e.preventDefault();
    const text = wishInput.trim();
    if (!text || !canvasRef.current) return;
    skyTextRef.current = { text, alpha: 1.8 };
    setWishInput('');
    const canvas = canvasRef.current;
    [0, 1, 2, 3].forEach((i) => {
      setTimeout(() => {
        const x = 140 + (i * (canvas.width - 280)) / 3;
        const y = 90 + (i % 2) * 70;
        spawnBurst(x, y, true);
      }, i * 220);
    });
  };

  return (
    <section className="py-16 px-4 max-w-5xl mx-auto text-center">
      <div className="space-y-3 mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/40 text-sm font-semibold">
          <Flame className="w-4 h-4 text-amber-300" />
          <span>Draw In Sky & Wish Fireworks 🎆</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Draw A Heart Or Wish In The Sky! ✨
        </h2>
        <p className="text-pink-200/80 font-outfit text-sm sm:text-base">
          Drag to draw a heart/star (turns into fireworks!), tap for bursts, or type a glowing sky wish • Bursts: <span className="text-amber-300 font-bold">{burstCount}</span>
        </p>
      </div>

      <div className="glass-card-glow rounded-3xl p-4 border border-pink-400/40 space-y-4">
        <form onSubmit={launchWishToSky} className="flex flex-col sm:flex-row gap-2 max-w-xl mx-auto">
          <input
            type="text"
            maxLength={38}
            value={wishInput}
            onChange={(e) => setWishInput(e.target.value)}
            placeholder="Type your birthday wish to glow in the sky..."
            className="flex-1 px-4 py-2.5 rounded-full bg-white/10 border border-pink-300/40 text-white placeholder-pink-200/60 text-sm font-outfit focus:outline-none focus:border-amber-300"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-pink-500 text-slate-950 font-outfit font-extrabold text-sm cursor-pointer inline-flex items-center justify-center gap-1.5 shadow"
          >
            <Send className="w-4 h-4" />
            <span>Launch Wish 🎆</span>
          </button>
        </form>

        <div className="relative rounded-2xl overflow-hidden bg-[#0a081c]">
          <canvas
            ref={canvasRef}
            width={860}
            height={360}
            onMouseDown={(e) => startDraw(e.clientX, e.clientY)}
            onMouseMove={(e) => moveDraw(e.clientX, e.clientY)}
            onMouseUp={endDraw}
            onMouseLeave={endDraw}
            onTouchStart={(e) => {
              const t = e.touches[0];
              if (t) startDraw(t.clientX, t.clientY);
            }}
            onTouchMove={(e) => {
              const t = e.touches[0];
              if (t) moveDraw(t.clientX, t.clientY);
            }}
            onTouchEnd={endDraw}
            className="w-full h-64 sm:h-80 cursor-crosshair block touch-none"
          />
          <div className="pointer-events-none absolute top-3 left-4 text-xs text-pink-200/75 font-outfit flex items-center gap-1.5">
            <Pencil className="w-3.5 h-3.5 text-amber-300" />
            <span>Drag to draw in the sky, or tap for heart fireworks!</span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={launchShow}
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-outfit font-bold shadow-lg cursor-pointer"
        >
          <Sparkles className="w-5 h-5 text-amber-300" />
          <span>Launch Grand Finale Show 🎆</span>
        </motion.button>
      </div>
    </section>
  );
};
