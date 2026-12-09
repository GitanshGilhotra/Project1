import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { getImageById } from '../../data/images';
import { soundFx } from '../../utils/sound';
import { Award, Download, BookOpen } from 'lucide-react';

export const RoyalCertificateAndMagazine = () => {
  const [tab, setTab] = useState('certificate');
  const [queenName, setQueenName] = useState('Meri Maharani Saheba');
  const [royalTitle, setRoyalTitle] = useState('Malkin Ji & Sundarta Ki Devi 👑');
  const coverImg = getImageById('magazine-cover');

  const downloadCertificate = () => {
    soundFx.playChime();
    confetti({ particleCount: 90, spread: 85, origin: { y: 0.6 } });

    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 850;
    const ctx = canvas.getContext('2d');

    // Cream & Rose-Gold Royal Background
    const grad = ctx.createLinearGradient(0, 0, 1200, 850);
    grad.addColorStop(0, '#fffdf8');
    grad.addColorStop(1, '#fce7f3');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 850);

    // Double Gold Borders
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 14;
    ctx.strokeRect(32, 32, 1136, 786);
    ctx.strokeStyle = '#f43f5e';
    ctx.lineWidth = 4;
    ctx.strokeRect(52, 52, 1096, 746);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#d97706';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.fillText('👑  ROYAL BIRTHDAY PALACE PROCLAMATION  👑', 600, 130);

    ctx.fillStyle = '#9d174d';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText('OFFICIAL CERTIFICATE OF THE MOST', 600, 210);
    ctx.fillText('ADORABLE MAHARANI', 600, 265);

    ctx.fillStyle = '#6b7280';
    ctx.font = 'italic 26px Georgia, serif';
    ctx.fillText('This royal honour is proudly presented on her Birthday to', 600, 345);

    ctx.fillStyle = '#be185d';
    ctx.font = 'bold italic 68px Georgia, serif';
    ctx.fillText(queenName || 'Meri Maharani Saheba', 600, 445);

    ctx.fillStyle = '#d97706';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(`Title Awarded: ${royalTitle}`, 600, 525);

    ctx.fillStyle = '#4a1d2f';
    ctx.font = '24px sans-serif';
    ctx.fillText('For being the cutest, sweetest Rasmalai, undefeated VC Games Queen,', 600, 600);
    ctx.fillText('and my #1 priority forever across 8+ magical months & counting.', 600, 640);

    ctx.fillStyle = '#9d174d';
    ctx.font = 'bold 24px Georgia, serif';
    ctx.fillText('Signed: Aapka Gitu (Pati & Bestie) ❤️', 350, 745);
    ctx.fillText(`Birthday Edition • ${new Date().toLocaleDateString()}`, 850, 745);

    const link = document.createElement('a');
    link.download = 'maharani-birthday-certificate.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <section className="py-16 px-4 max-w-5xl mx-auto text-center">
      <div className="space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/40 text-sm font-semibold">
          <Award className="w-4 h-4 text-amber-300" />
          <span>Royal Certificate & Vogue Magazine Cover 👑📰</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
          Make It Official, Birthday Princess! ✨
        </h2>

        <div className="inline-flex p-1 rounded-full bg-white/10 border border-pink-300/30 gap-1">
          <button
            onClick={() => { soundFx.playPop(540); setTab('certificate'); }}
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold cursor-pointer transition-all ${
              tab === 'certificate' ? 'bg-pink-500 text-white shadow' : 'text-pink-100'
            }`}
          >
            📜 Royal Certificate
          </button>
          <button
            onClick={() => { soundFx.playPop(540); setTab('magazine'); }}
            className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold cursor-pointer transition-all ${
              tab === 'magazine' ? 'bg-pink-500 text-white shadow' : 'text-pink-100'
            }`}
          >
            📰 Maharanii Vogue Cover
          </button>
        </div>
      </div>

      {tab === 'certificate' ? (
        <div className="glass-card-glow rounded-3xl p-5 sm:p-8 border border-amber-300/40 space-y-6">
          {/* Preview Card */}
          <div className="bg-gradient-to-br from-[#fffdf8] to-[#fce7f3] text-[#5b2136] p-6 sm:p-10 rounded-2xl border-4 border-amber-400 shadow-2xl space-y-4 relative">
            <div className="text-xs font-bold tracking-[0.25em] uppercase text-amber-600">
              👑 Royal Birthday Palace Proclamation 👑
            </div>
            <h3 className="font-romance font-bold text-2xl sm:text-4xl text-[#9d174d]">
              OFFICIAL CERTIFICATE OF THE MOST ADORABLE MAHARANI
            </h3>
            <p className="font-romance italic text-lg text-rose-700">
              Proudly awarded on her special Birthday to
            </p>
            <div className="font-cursive text-4xl sm:text-5xl font-bold text-[#be185d] py-1">
              {queenName || 'Meri Maharani Saheba'}
            </div>
            <p className="text-sm sm:text-base font-outfit font-bold text-amber-700">
              Official Title: {royalTitle}
            </p>
            <p className="text-xs sm:text-sm font-outfit text-rose-800/80 max-w-xl mx-auto">
              For lighting up 8 months with pure love, VC games, morning walks, and effortless grace — chand bhi aapse sundarta udhar maange! 🧿❤️
            </p>
          </div>

          {/* Customize & Download */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
            <input
              type="text"
              value={queenName}
              onChange={(e) => setQueenName(e.target.value)}
              placeholder="Enter Her Name..."
              className="flex-1 px-4 py-2.5 rounded-full bg-white/10 border border-pink-300/40 text-white text-sm font-outfit"
            />
            <input
              type="text"
              value={royalTitle}
              onChange={(e) => setRoyalTitle(e.target.value)}
              placeholder="Royal Title..."
              className="flex-1 px-4 py-2.5 rounded-full bg-white/10 border border-pink-300/40 text-white text-sm font-outfit"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={downloadCertificate}
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-pink-500 text-slate-950 font-outfit font-extrabold text-sm shadow-lg cursor-pointer inline-flex items-center justify-center gap-2 shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download PNG 🖼️</span>
            </motion.button>
          </div>
        </div>
      ) : (
        <div className="max-w-md mx-auto">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative rounded-3xl overflow-hidden border-4 border-amber-300 shadow-2xl bg-gradient-to-b from-rose-950 to-slate-950 p-5 text-left"
          >
            <div className="flex items-center justify-between border-b border-amber-300/40 pb-2 mb-3">
              <span className="font-romance font-bold text-3xl sm:text-4xl tracking-widest text-amber-300">
                VOGUE
              </span>
              <span className="text-[10px] font-outfit uppercase tracking-widest bg-pink-500 text-white px-2.5 py-0.5 rounded-full font-bold">
                Birthday Queen Issue
              </span>
            </div>

            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/20">
              <img
                src={coverImg.src}
                alt={coverImg.caption}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = coverImg.fallback;
                }}
                className="w-full h-full object-cover object-top"
              />
              {/* Magazine Overlay Headlines */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 p-4 flex flex-col justify-between">
                <div className="text-right">
                  <span className="inline-block px-3 py-1 rounded-full bg-black/55 backdrop-blur-sm text-amber-200 text-xs font-bold border border-amber-300/40">
                    Nazar Utarni Padegi 🧿
                  </span>
                </div>
                <div className="space-y-1.5">
                  <p className="font-romance italic text-2xl sm:text-3xl font-bold text-white drop-shadow">
                    {queenName}
                  </p>
                  <p className="text-xs font-outfit text-pink-200 font-semibold">
                    ★ EXCLUSIVE: "Chand Bhi Aapse Sundarta Udhar Maange"
                  </p>
                  <p className="text-[11px] font-outfit text-amber-200/90">
                    ★ INSIDE: 8 Months Of Magic • VC Games Champion • Rasmalai Edition
                  </p>
                  <p className="text-[10px] text-white/60 flex items-center gap-1 pt-1">
                    <BookOpen className="w-3 h-3" />
                    <span>Add your photo at: {coverImg.hintPath}</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};
