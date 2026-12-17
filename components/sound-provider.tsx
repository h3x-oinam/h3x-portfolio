'use client';

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import { playMicroSound, type SoundKind } from '@/lib/sound-engine';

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

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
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

  return (
    <SoundContext.Provider value={{ soundEnabled, toggleSound, triggerSound }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  return useContext(SoundContext);
}
