import React from 'react';
import { motion } from 'framer-motion';

// Adorable Two Bears Holding a Birthday Cake (Video Act 1 & Act 8 style!)
export const BearsWithCake = ({ showBunting = true }) => (
  <div className="relative flex flex-col items-center justify-center select-none">
    {showBunting && (
      <svg viewBox="0 0 360 55" className="w-64 sm:w-80 -mb-2 drop-shadow-sm">
        <path d="M10 10 Q180 42 350 10" stroke="#d9778a" strokeWidth="2.5" fill="none" />
        {[
          { x: 35, y: 16, c: '#f9a8d4' },
          { x: 75, y: 22, c: '#fde68a' },
          { x: 115, y: 27, c: '#93c5fd' },
          { x: 155, y: 29, c: '#a7f3d0' },
          { x: 195, y: 29, c: '#ddd6fe' },
          { x: 235, y: 27, c: '#fbcfe8' },
          { x: 275, y: 22, c: '#fde68a' },
          { x: 315, y: 16, c: '#93c5fd' }
        ].map((f, i) => (
          <polygon
            key={i}
            points={`${f.x - 14},${f.y} ${f.x + 14},${f.y} ${f.x},${f.y + 24}`}
            fill={f.c}
            stroke="#fff"
            strokeWidth="1.5"
          />
        ))}
      </svg>
    )}

    <motion.svg
      viewBox="0 0 340 230"
      className="w-64 sm:w-80 drop-shadow-md"
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Left Bear (Warm Caramel Brown) */}
      <g>
        {/* Party Hat */}
        <polygon points="88,48 112,10 132,52" fill="#f472b6" stroke="#fff" strokeWidth="2" />
        <circle cx="112" cy="9" r="5" fill="#fde047" />
        {/* Ears */}
        <circle cx="72" cy="68" r="18" fill="#8b5a4a" />
        <circle cx="72" cy="68" r="9" fill="#f5c6b8" />
        <circle cx="138" cy="68" r="18" fill="#8b5a4a" />
        <circle cx="138" cy="68" r="9" fill="#f5c6b8" />
        {/* Head & Body */}
        <ellipse cx="105" cy="148" rx="42" ry="42" fill="#9c6655" />
        <ellipse cx="105" cy="98" rx="46" ry="40" fill="#a8705e" />
        <ellipse cx="105" cy="108" rx="18" ry="13" fill="#fff3ea" />
        {/* Eyes & Blush */}
        <circle cx="87" cy="94" r="4.5" fill="#2d1b18" />
        <circle cx="123" cy="94" r="4.5" fill="#2d1b18" />
        <circle cx="85.5" cy="92.5" r="1.5" fill="#fff" />
        <circle cx="121.5" cy="92.5" r="1.5" fill="#fff" />
        <ellipse cx="77" cy="105" rx="8" ry="4.5" fill="#ff7aa8" opacity="0.6" />
        <ellipse cx="133" cy="105" rx="8" ry="4.5" fill="#ff7aa8" opacity="0.6" />
        <ellipse cx="105" cy="103" rx="4.5" ry="3.5" fill="#2d1b18" />
        <path d="M98 111 Q105 117 112 111" stroke="#2d1b18" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </g>

      {/* Right Bear (Cream Panda) */}
      <g>
        {/* Party Hat */}
        <polygon points="208,52 228,10 252,48" fill="#60a5fa" stroke="#fff" strokeWidth="2" />
        <circle cx="228" cy="9" r="5" fill="#fde047" />
        {/* Ears */}
        <circle cx="202" cy="68" r="18" fill="#5b4b53" />
        <circle cx="268" cy="68" r="18" fill="#5b4b53" />
        {/* Head & Body */}
        <ellipse cx="235" cy="148" rx="42" ry="42" fill="#fffaf5" stroke="#ead8d0" strokeWidth="2.5" />
        <ellipse cx="235" cy="98" rx="46" ry="40" fill="#fffaf5" stroke="#ead8d0" strokeWidth="2.5" />
        {/* Eyes & Blush */}
        <circle cx="217" cy="94" r="4.5" fill="#2d1b18" />
        <circle cx="253" cy="94" r="4.5" fill="#2d1b18" />
        <circle cx="215.5" cy="92.5" r="1.5" fill="#fff" />
        <circle cx="251.5" cy="92.5" r="1.5" fill="#fff" />
        <ellipse cx="207" cy="105" rx="8" ry="4.5" fill="#ff7aa8" opacity="0.6" />
        <ellipse cx="263" cy="105" rx="8" ry="4.5" fill="#ff7aa8" opacity="0.6" />
        <ellipse cx="235" cy="103" rx="4.5" ry="3.5" fill="#2d1b18" />
        <path d="M228 111 Q235 117 242 111" stroke="#2d1b18" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </g>

      {/* Shared Birthday Cake in Center */}
      <g>
        <ellipse cx="170" cy="196" rx="64" ry="11" fill="#e5e7eb" />
        <rect x="122" y="148" width="96" height="46" rx="10" fill="#fff1f2" stroke="#f9a8d4" strokeWidth="2.5" />
        <path d="M122 162 Q138 176 154 162 Q170 176 186 162 Q202 176 218 162 L218 148 L122 148 Z" fill="#ff7aa8" />
        <circle cx="145" cy="153" r="4" fill="#ef4444" />
        <circle cx="170" cy="150" r="4.5" fill="#ef4444" />
        <circle cx="195" cy="153" r="4" fill="#ef4444" />
        {/* Candles */}
        <rect x="152" y="128" width="6" height="20" rx="2" fill="#93c5fd" />
        <rect x="167" y="124" width="6" height="24" rx="2" fill="#fde047" />
        <rect x="182" y="128" width="6" height="20" rx="2" fill="#a7f3d0" />
        {/* Flames */}
        <motion.ellipse
          cx="155" cy="122" rx="4" ry="6.5" fill="#fb923c"
          animate={{ scaleY: [1, 1.25, 0.9, 1], opacity: [0.9, 1, 0.85, 0.9] }}
          transition={{ duration: 0.7, repeat: Infinity }}
        />
        <motion.ellipse
          cx="170" cy="118" rx="4.5" ry="7" fill="#fb923c"
          animate={{ scaleY: [1.1, 0.9, 1.2, 1.1] }}
          transition={{ duration: 0.6, repeat: Infinity }}
        />
        <motion.ellipse
          cx="185" cy="122" rx="4" ry="6.5" fill="#fb923c"
          animate={{ scaleY: [0.9, 1.2, 1, 0.9] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
      </g>
    </motion.svg>
  </div>
);

// Interactive Blow-Out Cake SVG (Act 3)
export const InteractiveCakeSvg = ({ blown }) => (
  <div className="relative flex flex-col items-center justify-center">
    {/* Warm candle glow aura */}
    {!blown && (
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 1.4, repeat: Infinity }}
        className="absolute -top-6 w-28 h-28 rounded-full bg-amber-300/40 blur-2xl pointer-events-none"
      />
    )}

    <svg viewBox="0 0 260 240" className="w-56 sm:w-64 drop-shadow-xl">
      {/* Smoke wisps when blown out */}
      {blown && (
        <g>
          <motion.path
            d="M130 68 Q120 48 134 32 Q144 18 128 5"
            stroke="#cbd5e1"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0.9, y: 10 }}
            animate={{ pathLength: 1, opacity: [0.9, 0.6, 0], y: -18 }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
          />
          <motion.path
            d="M133 66 Q146 50 132 34"
            stroke="#e2e8f0"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            initial={{ pathLength: 0, opacity: 0.8 }}
            animate={{ pathLength: 1, opacity: [0.8, 0], y: -14 }}
            transition={{ duration: 1.5, delay: 0.15 }}
          />
        </g>
      )}

      {/* Candle */}
      <rect x="122" y="72" width="16" height="48" rx="4" fill="#fb7185" stroke="#fff" strokeWidth="2" />
      <path d="M122 86 L138 78 M122 100 L138 92 M122 114 L138 106" stroke="#fecdd3" strokeWidth="3" />
      <line x1="130" y1="72" x2="130" y2="63" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />

      {/* Flickering Flame */}
      {!blown && (
        <motion.g
          animate={{ scale: [1, 1.12, 0.94, 1.05, 1], rotate: [-2, 3, -3, 2, 0] }}
          transition={{ duration: 0.9, repeat: Infinity }}
          style={{ transformOrigin: '130px 62px' }}
        >
          <path d="M130 30 Q145 48 130 64 Q115 48 130 30 Z" fill="#f97316" />
          <path d="M130 40 Q138 52 130 62 Q122 52 130 40 Z" fill="#fde047" />
        </motion.g>
      )}

      {/* Cake Top Tier */}
      <rect x="52" y="116" width="156" height="58" rx="16" fill="#4a2c2a" />
      {/* Cream Frosting */}
      <path
        d="M52 132 Q68 152 84 134 Q100 156 116 135 Q132 155 148 135 Q164 156 180 134 Q196 150 208 132 L208 118 Q208 110 194 110 L66 110 Q52 110 52 118 Z"
        fill="#fff8f1"
      />
      {/* Cute Sprinkles */}
      <circle cx="80" cy="122" r="3" fill="#fb7185" />
      <circle cx="105" cy="126" r="3" fill="#60a5fa" />
      <circle cx="155" cy="125" r="3" fill="#34d399" />
      <circle cx="182" cy="121" r="3" fill="#facc15" />

      {/* Cake Base */}
      <rect x="42" y="168" width="176" height="32" rx="12" fill="#6b3e3b" />
      <ellipse cx="130" cy="204" rx="108" ry="14" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="2" />
    </svg>
  </div>
);

// Lush Rose Bouquet SVG (Act 4)
export const RoseBouquetSvg = () => (
  <motion.svg
    viewBox="0 0 280 290"
    className="w-60 sm:w-72 drop-shadow-xl"
    animate={{ rotate: [-1.2, 1.2, -1.2] }}
    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
  >
    {/* Leaves */}
    <ellipse cx="82" cy="122" rx="34" ry="18" transform="rotate(-35 82 122)" fill="#15803d" />
    <ellipse cx="198" cy="122" rx="34" ry="18" transform="rotate(35 198 122)" fill="#15803d" />
    <ellipse cx="140" cy="70" rx="22" ry="34" fill="#16a34a" />
    <ellipse cx="70" cy="155" rx="26" ry="14" transform="rotate(-20 70 155)" fill="#22c55e" />
    <ellipse cx="210" cy="155" rx="26" ry="14" transform="rotate(20 210 155)" fill="#22c55e" />

    {/* Wrapping Paper Cone */}
    <polygon points="62,140 218,140 140,270" fill="#f5e6d3" stroke="#e5ceb4" strokeWidth="3" />
    <polygon points="75,140 205,140 140,262" fill="#fff7ed" opacity="0.7" />

    {/* Cluster of Roses */}
    {[
      { cx: 140, cy: 90, r: 26, c1: '#e11d48', c2: '#fb7185' },
      { cx: 102, cy: 105, r: 24, c1: '#be123c', c2: '#f43f5e' },
      { cx: 178, cy: 105, r: 24, c1: '#be123c', c2: '#f43f5e' },
      { cx: 82, cy: 132, r: 22, c1: '#e11d48', c2: '#fda4af' },
      { cx: 198, cy: 132, r: 22, c1: '#e11d48', c2: '#fda4af' },
      { cx: 120, cy: 130, r: 25, c1: '#f43f5e', c2: '#fecdd3' },
      { cx: 160, cy: 130, r: 25, c1: '#f43f5e', c2: '#fecdd3' },
      { cx: 140, cy: 148, r: 23, c1: '#be123c', c2: '#fb7185' }
    ].map((rose, i) => (
      <g key={i}>
        <circle cx={rose.cx} cy={rose.cy} r={rose.r} fill={rose.c1} />
        <circle cx={rose.cx - 3} cy={rose.cy - 3} r={rose.r * 0.72} fill={rose.c2} opacity="0.65" />
        <path
          d={`M${rose.cx - 8} ${rose.cy} Q${rose.cx} ${rose.cy - 10} ${rose.cx + 8} ${rose.cy} Q${rose.cx} ${rose.cy + 10} ${rose.cx - 5} ${rose.cy + 2}`}
          stroke="#881337"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    ))}

    {/* Satin Red Ribbon Bow */}
    <path d="M114 214 Q92 200 100 225 Q114 228 136 218 Z" fill="#e11d48" />
    <path d="M166 214 Q188 200 180 225 Q166 228 144 218 Z" fill="#e11d48" />
    <path d="M136 220 L122 260 L134 252 Z" fill="#be123c" />
    <path d="M144 220 L158 260 L146 252 Z" fill="#be123c" />
    <circle cx="140" cy="216" r="9" fill="#fb7185" stroke="#be123c" strokeWidth="2" />
  </motion.svg>
);

// Adorable Shaking Gift Box (Act 7)
export const GiftBoxSvg = () => (
  <motion.svg
    viewBox="0 0 200 200"
    className="w-40 sm:w-48 drop-shadow-xl cursor-pointer"
    animate={{
      rotate: [0, -6, 6, -4, 4, 0],
      scale: [1, 1.05, 1, 1.04, 1]
    }}
    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
    whileHover={{ scale: 1.12 }}
    whileTap={{ scale: 0.92 }}
  >
    {/* Bow */}
    <path d="M100 58 Q72 30 62 52 Q72 68 98 62 Z" fill="#fb7185" stroke="#be123c" strokeWidth="2.5" />
    <path d="M100 58 Q128 30 138 52 Q128 68 102 62 Z" fill="#fb7185" stroke="#be123c" strokeWidth="2.5" />
    {/* Box Lid */}
    <rect x="34" y="58" width="132" height="30" rx="8" fill="#ffe4e6" stroke="#e11d48" strokeWidth="3.5" />
    <rect x="90" y="58" width="20" height="30" fill="#f43f5e" />
    {/* Box Base */}
    <rect x="44" y="88" width="112" height="82" rx="10" fill="#fff1f2" stroke="#e11d48" strokeWidth="3.5" />
    <rect x="90" y="88" width="20" height="82" fill="#f43f5e" />
    {/* Cute Sparkles */}
    <text x="155" y="46" fontSize="22">✨</text>
    <text x="22" y="102" fontSize="18">💖</text>
  </motion.svg>
);
