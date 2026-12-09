import React, { useState, useEffect } from 'react';
import { RewardProvider } from './context/RewardContext';
import { AuroraBackground } from './components/AuroraBackground';
import { SakuraPetals } from './components/SakuraPetals';
import { HeartCursor } from './components/HeartCursor';
import { EasterEggHandler } from './components/EasterEggHandler';
import { BirthdayStory } from './components/BirthdayStory/BirthdayStory';
import { CloudTransition } from './components/BirthdayExtras/CloudTransition';
import { ButterflyVisitors } from './components/BirthdayExtras/ButterflyVisitors';
import { BubblePopOverlay } from './components/BirthdayExtras/BubblePopOverlay';
import { CuteCompanions } from './components/BirthdayExtras/CuteCompanions';
import { ScrollProgressFlower } from './components/BirthdayExtras/ScrollProgressFlower';
import { TeddyDelivery } from './components/BirthdayExtras/TeddyDelivery';
import { BirthdayPassport } from './components/BirthdayExtras/BirthdayPassport';
import { QueenCaptcha } from './components/BirthdayExtras/QueenCaptcha';
import { FairyLightPhotoWall } from './components/BirthdayExtras/FairyLightPhotoWall';
import { VideoReelsTheater } from './components/BirthdayExtras/VideoReelsTheater';
import { FilmContactSheet } from './components/BirthdayExtras/FilmContactSheet';
import { NameFlowerGarden } from './components/BirthdayExtras/NameFlowerGarden';
import { BirthdayPostcards } from './components/BirthdayExtras/BirthdayPostcards';
import { CakeBuilder } from './components/BirthdayExtras/CakeBuilder';
import { SevenGiftBoxes } from './components/BirthdayExtras/SevenGiftBoxes';
import { PinataSmash } from './components/BirthdayExtras/PinataSmash';
import { ClawMachine } from './components/BirthdayExtras/ClawMachine';
import { ScratchCoupons } from './components/BirthdayExtras/ScratchCoupons';
import { WishJar } from './components/BirthdayExtras/WishJar';
import { MagicMirror } from './components/BirthdayExtras/MagicMirror';
import { FortuneAndNewspaper } from './components/BirthdayExtras/FortuneAndNewspaper';
import { ConstellationMap } from './components/BirthdayExtras/ConstellationMap';
import { OpenWhenVault } from './components/BirthdayExtras/OpenWhenVault';
import { SpinWheel } from './components/BirthdayExtras/SpinWheel';
import { RoyalCertificateAndMagazine } from './components/BirthdayExtras/RoyalCertificateAndMagazine';
import { FireworksSky } from './components/BirthdayExtras/FireworksSky';
import { HeroSection } from './components/HeroSection';
import { PolaroidGallery } from './components/PolaroidGallery';
import { LoveNotes } from './components/LoveNotes';
import { JourneyTimeline } from './components/JourneyTimeline';
import { MemoryCards } from './components/MiniGames/MemoryCards';
import { CatchHeart } from './components/MiniGames/CatchHeart';
import { GuessTheWord } from './components/MiniGames/GuessTheWord';
import { DoYouLoveMe } from './components/DoYouLoveMe';
import { PromiseChecklist } from './components/PromiseChecklist';
import { HugMachine } from './components/HugMachine';
import { OpenLetter } from './components/OpenLetter';
import { MusicPlayer } from './components/MusicPlayer';
import { EndingSection } from './components/EndingSection';
import { soundFx } from './utils/sound';
import { Gamepad2, Sparkles, Cake, Compass } from 'lucide-react';

export function App() {
  const [mode, setMode] = useState('story'); // 'story' | 'wonderland'
  const [timeOfDay, setTimeOfDay] = useState('night');
  const [activeTab, setActiveTab] = useState('guessword');
  const [musicSignal, setMusicSignal] = useState(0);
  const [cloudsOpen, setCloudsOpen] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setCloudsOpen(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const switchMode = (nextMode) => {
    soundFx.playPop(580);
    setCloudsOpen(true);
    setMode(nextMode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setCloudsOpen(false), 1150);
  };

  const ribbonPhrases =
    '👑 HAPPY BIRTHDAY MERI MAHARANII SAHEBAA • MERI MALKIN JI • SUNDARTA KI DEVI 🧿 • MERI PYARI RASMALAI 🍮 • NOOR-E-NAZAR ✨ • 8 MONTHS STRONG ♾️ • ';

  return (
    <RewardProvider>
      {/* Opening & Mode-Switch Cloud Parting Curtain */}
      <CloudTransition active={cloudsOpen} />

      {/* Global Fairy Cursor, Butterflies, Soap Bubbles, Companion, Easter Eggs & Music */}
      <HeartCursor />
      <ButterflyVisitors />
      <BubblePopOverlay />
      <CuteCompanions />
      <EasterEggHandler />
      <MusicPlayer autoStartSignal={musicSignal} />

      {/* Top Floating Mode Switcher Pill */}
      <div className="fixed top-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 p-1.5 rounded-full bg-slate-900/80 backdrop-blur-xl border border-pink-300/40 shadow-2xl">
        <button
          onClick={() => switchMode('story')}
          className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-outfit font-bold transition-all cursor-pointer ${
            mode === 'story'
              ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md'
              : 'text-pink-100/80 hover:text-white'
          }`}
        >
          <Cake className="w-4 h-4" />
          <span>Birthday Story</span>
        </button>

        <button
          onClick={() => switchMode('wonderland')}
          className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-outfit font-bold transition-all cursor-pointer ${
            mode === 'wonderland'
              ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white shadow-md'
              : 'text-pink-100/80 hover:text-white'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Wonderland Hub ✨</span>
        </button>
      </div>

      {mode === 'story' ? (
        <BirthdayStory
          onStartMusic={() => setMusicSignal((s) => s + 1)}
          onEnterWonderland={() => switchMode('wonderland')}
        />
      ) : (
        <AuroraBackground timeOfDay={timeOfDay}>
          <SakuraPetals />
          <ScrollProgressFlower />

          <main className="relative z-10 space-y-10 py-6">
            {/* 1. Royal Entry + Floating Text Ribbon */}
            <HeroSection
              timeOfDay={timeOfDay}
              setTimeOfDay={setTimeOfDay}
              onOpenStory={() => switchMode('story')}
            />

            <div className="w-full overflow-hidden py-2.5 bg-gradient-to-r from-pink-500/20 via-rose-500/25 to-purple-500/20 border-y border-pink-300/30">
              <div className="animate-marquee text-xs sm:text-sm font-outfit font-bold tracking-widest text-pink-100 whitespace-nowrap">
                <span>{ribbonPhrases}</span>
                <span>{ribbonPhrases}</span>
              </div>
            </div>

            <TeddyDelivery />

            {/* 2. Mission Passport & Funny Queen CAPTCHA */}
            <BirthdayPassport />
            <QueenCaptcha />

            {/* 3. Photo & Video Wonderland: Looping Reels Theater, Fairy Light Wall, Polaroids, Film Roll & Vogue */}
            <VideoReelsTheater />
            <FairyLightPhotoWall />
            <PolaroidGallery />
            <FilmContactSheet />
            <RoyalCertificateAndMagazine />

            {/* 4. Birthday Garden */}
            <NameFlowerGarden />
            <WishJar />

            {/* 5. Mini Carnival & Treats */}
            <CakeBuilder />
            <PinataSmash />
            <ClawMachine />
            <SpinWheel />
            <div id="scratch-section">
              <ScratchCoupons />
            </div>
            <SevenGiftBoxes />

            {/* 6. Curated Birthday Mini Games Arcade */}
            <section className="py-16 px-4 max-w-4xl mx-auto text-center">
              <div className="space-y-4 mb-10">
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-pink-500/20 text-pink-200 border border-pink-400/40 text-sm font-semibold shadow-lg">
                  <Gamepad2 className="w-5 h-5 text-pink-400" />
                  <span>Maharanii Fun Games Arcade 🎮</span>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold font-outfit text-white glow-text-pink">
                  Play & Smile Together 💕
                </h2>

                <div className="flex flex-wrap justify-center gap-2 pt-4">
                  {[
                    { id: 'guessword', name: 'Guess The Word 🧠' },
                    { id: 'memory', name: 'Photo Matching 📸' },
                    { id: 'catch', name: 'Catch The Heart 🎯' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-5 py-2.5 text-sm rounded-full font-semibold transition-all cursor-pointer ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-xl scale-105 border-2 border-pink-300'
                          : 'glass-card text-pink-200 hover:bg-white/10'
                      }`}
                    >
                      {tab.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                {activeTab === 'guessword' && <GuessTheWord />}
                {activeTab === 'memory' && <MemoryCards />}
                {activeTab === 'catch' && <CatchHeart />}
              </div>
            </section>

            {/* 7. Compliment Palace: Magic Mirror, Postcards, Fortune Cookie, Newspaper, Notes & Promises */}
            <MagicMirror />
            <BirthdayPostcards />
            <FortuneAndNewspaper />
            <LoveNotes />
            <OpenWhenVault />
            <JourneyTimeline />
            <DoYouLoveMe />
            <PromiseChecklist />
            <HugMachine />
            <OpenLetter />

            {/* 8. Galaxy & Sky Finale */}
            <ConstellationMap />
            <FireworksSky />
            <EndingSection />
          </main>
        </AuroraBackground>
      )}
    </RewardProvider>
  );
}

export default App;
