'use client';

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { playMicroSound, type SoundKind } from '@/lib/sound-engine';

const SOUND_STORAGE_KEY = 'h3x-oinam:sound-enabled';

interface SoundContextValue {
  soundEnabled: boolean;
  toggleSound: () => void;
  triggerSound: (kind?: SoundKind) => void;
}

const SoundContext = createContext<SoundContextValue>({
  soundEnabled: false,
  toggleSound: () => {},
  triggerSound: () => {},
});

export function SoundProvider({ children }: { children: ReactNode }) {
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SOUND_STORAGE_KEY);
      if (saved === 'true') {
        // Hydrate persisted user audio preference after SSR mount
        setSoundEnabled(true);
      }
    } catch {
      // Ignore storage restrictions in private browsing modes
    }
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SOUND_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage write errors
      }
      if (next) {
        playMicroSound('confirm');
      }
      return next;
    });
  }, []);

  const triggerSound = useCallback(
    (kind: SoundKind = 'tick') => {
      if (soundEnabled) {
        playMicroSound(kind);
      }
    },
    [soundEnabled]
  );

  const contextValue = useMemo(
    () => ({ soundEnabled, toggleSound, triggerSound }),
    [soundEnabled, toggleSound, triggerSound]
  );

  return (
    <SoundContext.Provider value={contextValue}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  return useContext(SoundContext);
}
