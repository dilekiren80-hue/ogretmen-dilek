import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { AgeGroup, GameConfig } from '../types/game';
import { speechService, type VoiceStatus } from '../services/speechService';
import { getDefaultGameConfig } from '../engine/gameEngine';

interface AppContextValue {
  selectedAge: AgeGroup;
  setSelectedAge: (age: AgeGroup) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  toggleSound: () => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  isFullscreen: boolean;
  toggleFullscreen: () => void;
  voiceStatus: VoiceStatus;
  voiceName: string | null;
  gameConfigs: Record<string, GameConfig>;
  getGameConfig: (gameId: string) => GameConfig;
  updateGameConfig: (gameId: string, config: GameConfig) => void;
  unlockAudio: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function readBoolPref(key: string, fallback: boolean): boolean {
  try {
    const val = window.localStorage.getItem(key);
    if (val === 'true') return true;
    if (val === 'false') return false;
  } catch {
    // storage unavailable
  }
  return fallback;
}

function readAgePref(): AgeGroup {
  try {
    const val = window.localStorage.getItem('od_age');
    if (val === '3-4' || val === '4-5' || val === '5-6') return val;
  } catch {
    // storage unavailable
  }
  return '5-6';
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedAge, setSelectedAgeState] = useState<AgeGroup>(() => readAgePref());
  const [soundEnabled, setSoundEnabledState] = useState<boolean>(() => readBoolPref('od_sound', true));
  const [highContrast, setHighContrast] = useState<boolean>(() => readBoolPref('od_hc', false));
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    const stored = readBoolPref('od_rm', false);
    if (stored) return true;
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>('unsupported');
  const [voiceName, setVoiceName] = useState<string | null>(null);
  const [gameConfigs, setGameConfigs] = useState<Record<string, GameConfig>>({});

  useEffect(() => {
    speechService.init();
    speechService.setEnabled(soundEnabled);
    return speechService.subscribe((status, name) => {
      setVoiceStatus(status);
      setVoiceName(name);
    });
  }, [soundEnabled]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('high-contrast', highContrast);
    try {
      window.localStorage.setItem('od_hc', String(highContrast));
    } catch {
      // ignore
    }
  }, [highContrast]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('reduced-motion', reducedMotion);
    try {
      window.localStorage.setItem('od_rm', String(reducedMotion));
    } catch {
      // ignore
    }
  }, [reducedMotion]);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const unlockAudio = useCallback(() => {
    speechService.unlockByUserInteraction();
  }, []);

  useEffect(() => {
    const onFirstGesture = () => {
      speechService.unlockByUserInteraction();
    };
    window.addEventListener('pointerdown', onFirstGesture, { once: true, passive: true });
    window.addEventListener('keydown', onFirstGesture, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
  }, []);

  const setSelectedAge = useCallback((age: AgeGroup) => {
    setSelectedAgeState(age);
    try {
      window.localStorage.setItem('od_age', age);
    } catch {
      // ignore
    }
  }, []);

  const setSoundEnabled = useCallback((enabled: boolean) => {
    setSoundEnabledState(enabled);
    speechService.setEnabled(enabled);
    try {
      window.localStorage.setItem('od_sound', String(enabled));
    } catch {
      // ignore
    }
  }, []);

  const toggleSound = useCallback(() => {
    unlockAudio();
    setSoundEnabledState((prev) => {
      const next = !prev;
      speechService.setEnabled(next);
      try {
        window.localStorage.setItem('od_sound', String(next));
      } catch {
        // ignore
      }
      if (next) {
        speechService.playEffect('click');
      }
      return next;
    });
  }, [unlockAudio]);

  const toggleHighContrast = useCallback(() => {
    setHighContrast((prev) => !prev);
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setReducedMotion((prev) => !prev);
  }, []);

  const toggleFullscreen = useCallback(() => {
    unlockAudio();
    try {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    } catch {
      // Graceful fallback on unsupported browsers (e.g., iOS Safari)
    }
  }, [unlockAudio]);

  const getGameConfig = useCallback(
    (gameId: string): GameConfig => {
      if (gameConfigs[gameId]) {
        return { ...gameConfigs[gameId], soundEnabled };
      }
      const fallbackAge = gameId === 'renk-avcilari' ? selectedAge : selectedAge;
      const base = getDefaultGameConfig(gameId, fallbackAge);
      return { ...base, soundEnabled };
    },
    [gameConfigs, selectedAge, soundEnabled]
  );

  const updateGameConfig = useCallback(
    (gameId: string, config: GameConfig) => {
      setGameConfigs((prev) => ({ ...prev, [gameId]: config }));
      setSoundEnabled(config.soundEnabled);
    },
    [setSoundEnabled]
  );

  return (
    <AppContext.Provider
      value={{
        selectedAge,
        setSelectedAge,
        soundEnabled,
        setSoundEnabled,
        toggleSound,
        highContrast,
        toggleHighContrast,
        reducedMotion,
        toggleReducedMotion,
        isFullscreen,
        toggleFullscreen,
        voiceStatus,
        voiceName,
        gameConfigs,
        getGameConfig,
        updateGameConfig,
        unlockAudio,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
