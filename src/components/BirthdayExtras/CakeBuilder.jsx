import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useRewards } from '../../context/RewardContext';
import { soundFx } from '../../utils/sound';
import { Cake, Sparkles, Scissors } from 'lucide-react';

const FLAVORS = [
  { id: 'rasmalai', name: 'Rasmalai Cream 🍮', base: '#fde68a' },
  { id: 'strawberry', name: 'Strawberry Velvet 🍓', base: '#fda4af' },
  { id: 'chocolate', name: 'Belgian Choco 🍫', base: '#5c3a21' },
  { id: 'redvelvet', name: 'Red Velvet ❤️', base: '#9f1239' }
];

const FROSTINGS = [
  { id: 'pink', name: 'Blush Pink', color: '#f9a8d4' },
  { id: 'cream', name: 'Vanilla Cream', color: '#fff7ed' },
  { id: 'lavender', name: 'Lavender', color: '#ddd6fe' },
  { id: 'gold', name: 'Rose Gold', color: '#fbbf24' }
];

export const CakeBuilder = () => {
  const { awardStamp } = useRewards();
  const [shape, setShape] = useState('tier');
  const [flavor, setFlavor] = useState(FLAVORS[0]);
  const [frosting, setFrosting] = useState(FROSTINGS[0]);
  const [toppings, setToppings] = useState({ strawberry: true, cherry: true, sprinkles: true, crown: true });
  const [candles, setCandles] = useState(3);
  const [cakeName, setCakeName] = useState('Meri Maharanii');
  const [isCut, setIsCut] = useState(false);

  const toggleTopping = (key) => {
    soundFx.playPop(540);
    setToppings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const celebrateCake = () => {
    soundFx.playCandleBlow();
    setIsCut(true);
    awardStamp('cake_builder');
    confetti({ particleCount: 130, spread: 100, origin: { y: 0.6 }, colors: ['#f472b6', '#fde047', '#fb7185', '#ffffff'] });
  };

  return (
    <section className="py-16 px-4 max-w-5xl mx-auto">
      <div className="text-center space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 text-pink-200 border border-pink-400/30 text-sm font-semibold">
          <Cake className="w-4 h-4 text-amber-300" />
          <span>Build Your Own Royal Birthday Cake 🎂</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Custom Cake Studio For Madam Ji ✨
        </h2>
      </div>

      <div className="glass-card-glow rounded-3xl p-6 sm:p-10 border border-pink-400/40 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Live Cake Preview */}
        <div className="flex flex-col items-center justify-center bg-gradient-to-b from-pink-950/50 to-purple-950/50 rounded-3xl p-6 border border-white/15 space-y-4">
          <motion.svg
            viewBox="0 0 300 260"
            className="w-64 sm:w-72 drop-shadow-2xl"
            animate={isCut ? { scale: [1, 1.06, 1] } : {}}
          >
            {/* Plate */}
            <ellipse cx="150" cy="232" rx="120" ry="15" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />

            {/* Bottom Tier */}
            <rect
              x={shape === 'square' ? 58 : 50}
              y="156"
              width={shape === 'square' ? 184 : 200}
              height="68"
              rx={shape === 'square' ? 8 : 22}
              fill={flavor.base}
              stroke={frosting.color}
              strokeWidth="4"
            />
            {/* Bottom Frosting Drips */}
            <path
              d="M50 172 Q70 192 90 172 Q110 194 130 172 Q150 194 170 172 Q190 194 210 172 Q230 192 250 172 L250 156 L50 156 Z"
              fill={frosting.color}
            />

            {/* Optional Top Tier */}
            {shape === 'tier' && (
              <g>
                <rect x="85" y="102" width="130" height="54" rx="16" fill={flavor.base} stroke={frosting.color} strokeWidth="3.5" />
                <path
                  d="M85 116 Q102 132 118 116 Q134 132 150 116 Q166 132 182 116 Q198 132 215 116 L215 102 L85 102 Z"
                  fill={frosting.color}
                />
              </g>
            )}

            {/* Heart Topper if heart shape */}
            {shape === 'heart' && (
              <text x="150" y="138" fontSize="54" textAnchor="middle">💖</text>
            )}

            {/* Crown Topper */}
            {toppings.crown && (
              <text x="150" y={shape === 'tier' ? 92 : 142} fontSize="28" textAnchor="middle">👑</text>
            )}

            {/* Candles */}
            {Array.from({ length: candles }).map((_, idx) => {
              const baseY = shape === 'tier' ? 68 : 122;
              const startX = 150 - ((candles - 1) * 22) / 2;
              const cx = startX + idx * 22;
              return (
                <g key={idx}>
                  <rect x={cx - 3.5} y={baseY} width="7" height="28" rx="2" fill="#fb7185" />
                  {!isCut && (
                    <motion.ellipse
                      cx={cx}
                      cy={baseY - 6}
                      rx="4"
                      ry="6.5"
                      fill="#facc15"
                      animate={{ scaleY: [1, 1.25, 0.9, 1] }}
                      transition={{ duration: 0.65, repeat: Infinity }}
                    />
                  )}
                </g>
              );
            })}

            {/* Toppings */}
            {toppings.strawberry && (
              <g fontSize="18">
                <text x="72" y="164">🍓</text>
                <text x="210" y="164">🍓</text>
              </g>
            )}
            {toppings.cherry && (
              <g fontSize="17">
                <text x="108" y="164">🍒</text>
                <text x="176" y="164">🍒</text>
              </g>
            )}
            {toppings.sprinkles && (
              <g>
                <circle cx="95" cy="195" r="3" fill="#ff4d8d" />
                <circle cx="132" cy="202" r="3" fill="#60a5fa" />
                <circle cx="170" cy="196" r="3" fill="#34d399" />
                <circle cx="208" cy="204" r="3" fill="#facc15" />
              </g>
            )}

            {/* Custom Cake Name Banner */}
            <rect x="78" y="182" width="144" height="26" rx="13" fill="rgba(255,255,255,0.9)" />
            <text
              x="150"
              y="199"
              fontSize="12"
              fontWeight="bold"
              fontFamily="Outfit, sans-serif"
              fill="#9d174d"
              textAnchor="middle"
            >
              {cakeName || 'Happy Birthday 👑'}
            </text>
          </motion.svg>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={celebrateCake}
            className="px-7 py-3 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 text-white font-outfit font-bold shadow-xl cursor-pointer inline-flex items-center gap-2"
          >
            <Scissors className="w-4 h-4" />
            <span>{isCut ? 'Cake Cut & Wish Celebrated! 🎉' : 'Blow Candles & Cut Cake 🎂'}</span>
          </motion.button>
        </div>

        {/* Customization Controls */}
        <div className="space-y-5 text-left">
          {/* Shape */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-pink-200 mb-2">1. Cake Style</p>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'tier', label: 'Royal 2-Tier 👑' },
                { id: 'heart', label: 'Heart Special 💖' },
                { id: 'square', label: 'Classic Square 🍰' }
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => { soundFx.playPop(500); setShape(s.id); setIsCut(false); }}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold cursor-pointer transition-all ${
                    shape === s.id ? 'bg-pink-500 text-white shadow' : 'bg-white/10 text-pink-100 hover:bg-white/20'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Flavor */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-pink-200 mb-2">2. Flavour</p>
            <div className="grid grid-cols-2 gap-2">
              {FLAVORS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => { soundFx.playPop(540); setFlavor(f); }}
                  className={`px-3 py-2 rounded-xl text-xs font-bold cursor-pointer border text-left ${
                    flavor.id === f.id ? 'bg-pink-500/30 border-pink-300 text-white' : 'bg-white/5 border-white/15 text-pink-100'
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>
          </div>

          {/* Frosting */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-pink-200 mb-2">3. Frosting Colour</p>
            <div className="flex flex-wrap gap-2">
              {FROSTINGS.map((fr) => (
                <button
                  key={fr.id}
                  onClick={() => { soundFx.playPop(560); setFrosting(fr); }}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer flex items-center gap-2 border ${
                    frosting.id === fr.id ? 'border-white bg-white/20 text-white' : 'border-white/15 bg-white/5 text-pink-100'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full border border-white/40" style={{ backgroundColor: fr.color }} />
                  <span>{fr.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Toppings */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-pink-200 mb-2">4. Toppings & Candles</p>
            <div className="flex flex-wrap gap-2 items-center">
              {[
                { key: 'strawberry', label: '🍓 Strawberry' },
                { key: 'cherry', label: '🍒 Cherries' },
                { key: 'sprinkles', label: '✨ Sprinkles' },
                { key: 'crown', label: '👑 Crown' }
              ].map((t) => (
                <button
                  key={t.key}
                  onClick={() => toggleTopping(t.key)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                    toppings[t.key] ? 'bg-emerald-500/30 border border-emerald-300 text-white' : 'bg-white/10 text-pink-200'
                  }`}
                >
                  {t.label}
                </button>
              ))}
              <select
                value={candles}
                onChange={(e) => { setCandles(Number(e.target.value)); setIsCut(false); }}
                className="px-3 py-1.5 rounded-full bg-slate-900 border border-pink-300/40 text-xs font-bold text-white cursor-pointer"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n} Candles 🕯️</option>
                ))}
              </select>
            </div>
          </div>

          {/* Custom Name */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-pink-200 mb-2">5. Write Name On Cake</p>
            <input
              type="text"
              maxLength={22}
              value={cakeName}
              onChange={(e) => setCakeName(e.target.value)}
              placeholder="Meri Maharanii"
              className="w-full px-4 py-2.5 rounded-full bg-white/10 border border-pink-300/40 text-white text-sm font-outfit focus:outline-none focus:border-pink-400"
            />
          </div>

          {isCut && (
            <div className="p-3 rounded-xl bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>Cake MasterChef Stamp Unlocked in your Royal Passport! 🛂</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
