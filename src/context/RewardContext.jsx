import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'maharanii_birthday_passport_v1';

export const PASSPORT_MISSIONS = [
  { id: 'story_balloons', title: 'Balloon Popper', icon: '🎈', desc: 'Popped birthday balloons' },
  { id: 'story_candle', title: 'Wish Maker', icon: '🕯️', desc: 'Blew out birthday candle' },
  { id: 'captcha', title: 'Verified Queen', icon: '🛡️', desc: 'Passed Queen CAPTCHA' },
  { id: 'cake_builder', title: 'Cake MasterChef', icon: '🎂', desc: 'Built & cut custom cake' },
  { id: 'pinata', title: 'Piñata Smasher', icon: '🪅', desc: 'Smashed heart piñata' },
  { id: 'claw_machine', title: 'Claw Arcade Pro', icon: '🧸', desc: 'Won a plushie in Claw Machine' },
  { id: 'seven_boxes', title: 'Gift Explorer', icon: '🎁', desc: 'Opened mystery gift boxes' },
  { id: 'scratch_card', title: 'Golden Scratcher', icon: '🎟️', desc: 'Scratched a royal voucher' }
];

const defaultState = {
  stamps: [],
  balloonsPopped: 0,
  giftsUnlocked: 0,
  plushiesWon: [],
  ultimateUnlocked: false
};

const RewardContext = createContext(null);

export const RewardProvider = ({ children }) => {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...defaultState, ...JSON.parse(saved) } : defaultState;
    } catch {
      return defaultState;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {}
  }, [progress]);

  const awardStamp = useCallback((missionId) => {
    setProgress((prev) => {
      if (prev.stamps.includes(missionId)) return prev;
      const nextStamps = [...prev.stamps, missionId];
      return {
        ...prev,
        stamps: nextStamps,
        ultimateUnlocked: nextStamps.length >= 4 || prev.ultimateUnlocked
      };
    });
  }, []);

  const incrementBalloons = useCallback((count = 1) => {
    setProgress((prev) => ({ ...prev, balloonsPopped: prev.balloonsPopped + count }));
  }, []);

  const incrementGifts = useCallback((count = 1) => {
    setProgress((prev) => ({ ...prev, giftsUnlocked: prev.giftsUnlocked + count }));
  }, []);

  const addPlushie = useCallback((name) => {
    setProgress((prev) => ({
      ...prev,
      plushiesWon: prev.plushiesWon.includes(name) ? prev.plushiesWon : [...prev.plushiesWon, name]
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(defaultState);
  }, []);

  return (
    <RewardContext.Provider
      value={{
        progress,
        awardStamp,
        incrementBalloons,
        incrementGifts,
        addPlushie,
        resetProgress
      }}
    >
      {children}
    </RewardContext.Provider>
  );
};

export const useRewards = () => useContext(RewardContext);
