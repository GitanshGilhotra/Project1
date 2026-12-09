import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { maharaniiConfig } from '../data/config';
import { soundFx } from '../utils/sound';
import { Disc3, Play, Pause, SkipForward, Volume2, VolumeX } from 'lucide-react';

export const MusicPlayer = ({ autoStartSignal = 0 }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);
  const isPlayingRef = useRef(false);

  const currentTrack = maharaniiConfig.musicTracks[trackIndex];

  const stopAll = useCallback(() => {
    soundFx.stopBirthdayMusicBox();
    if (audioRef.current) {
      audioRef.current.pause();
    }
    isPlayingRef.current = false;
  }, []);

  const playCurrent = useCallback(() => {
    if (currentTrack.type === 'musicbox') {
      if (audioRef.current) audioRef.current.pause();
      soundFx.startBirthdayMusicBox();
      isPlayingRef.current = true;
      setIsPlaying(true);
    } else if (audioRef.current) {
      soundFx.stopBirthdayMusicBox();
      audioRef.current
        .play()
        .then(() => {
          isPlayingRef.current = true;
          setIsPlaying(true);
        })
        .catch(() => {
          soundFx.startBirthdayMusicBox();
          isPlayingRef.current = true;
          setIsPlaying(true);
        });
    }
  }, [currentTrack]);

  // Auto-start gently when user clicks Yes in Act 1
  useEffect(() => {
    if (autoStartSignal > 0 && !isPlayingRef.current) {
      playCurrent();
    }
  }, [autoStartSignal, playCurrent]);

  useEffect(() => {
    if (isPlayingRef.current) {
      playCurrent();
    }
    return () => {
      soundFx.stopBirthdayMusicBox();
    };
  }, [trackIndex, playCurrent]);

  const togglePlay = () => {
    soundFx.playPop(520);
    if (isPlaying) {
      stopAll();
      setIsPlaying(false);
    } else {
      playCurrent();
    }
  };

  const nextTrack = () => {
    soundFx.playPop(600);
    stopAll();
    isPlayingRef.current = true;
    setTrackIndex((prev) => (prev + 1) % maharaniiConfig.musicTracks.length);
    setIsPlaying(true);
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    soundFx.muted = nextMuted;
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
    setIsMuted(nextMuted);
  };

  return (
    <div className="fixed bottom-5 left-5 z-40">
      <audio
        ref={audioRef}
        src={currentTrack.src || undefined}
        loop
        preload="none"
      />
      <motion.div
        whileHover={{ scale: 1.04 }}
        className="px-3.5 py-2.5 rounded-full bg-slate-900/80 border border-pink-400/50 flex items-center gap-2.5 shadow-2xl backdrop-blur-xl text-white"
      >
        <motion.button
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
          onClick={togglePlay}
          className="p-2 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-lg cursor-pointer"
          title="Play / Pause Birthday Music"
        >
          <Disc3 className="w-5 h-5" />
        </motion.button>

        <div className="hidden sm:block text-left pr-1">
          <p className="text-xs font-bold text-pink-100 font-outfit max-w-[155px] truncate">
            {currentTrack.title}
          </p>
          <div className="flex items-center gap-1.5">
            {isPlaying && (
              <span className="inline-flex items-end gap-[2px] h-3">
                {[0.5, 0.9, 0.6, 1].map((h, i) => (
                  <motion.span
                    key={i}
                    animate={{ scaleY: [0.3, h, 0.4] }}
                    transition={{ duration: 0.55 + i * 0.1, repeat: Infinity }}
                    style={{ transformOrigin: 'bottom' }}
                    className="w-[2.5px] h-full bg-amber-300 rounded-full"
                  />
                ))}
              </span>
            )}
            <p className="text-[10px] text-pink-300/80">
              {isPlaying ? 'Playing Birthday Vibe ♪' : 'Tap ▶ for Music'}
            </p>
          </div>
        </div>

        <button
          onClick={togglePlay}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-pink-200 cursor-pointer"
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>

        <button
          onClick={nextTrack}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-pink-200 cursor-pointer"
          aria-label="Next track"
        >
          <SkipForward className="w-4 h-4" />
        </button>

        <button
          onClick={toggleMute}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-pink-200 cursor-pointer"
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </motion.div>
    </div>
  );
};
