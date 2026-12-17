'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTimeout } from '@/hooks/use-timeout';
import { useSound } from '@/components/shared/sound-provider';

const MESSAGES = [
  'Try switching it on.',
  'Nope. Not today.',
  'Still resisting.',
  'Stubborn spring physics.',
  'It really prefers off.',
] as const;

export default function ImpossibleToggleDemo() {
  const { triggerSound } = useSound();
  const [toggleAttempts, setToggleAttempts] = useState(0);
  const [isFighting, setIsFighting] = useState(false);
  const snapBackTimer = useTimeout();

  const handleToggle = () => {
    if (isFighting) return;
    triggerSound('toggle');
    setIsFighting(true);
    setToggleAttempts((c) => c + 1);
    snapBackTimer.schedule(() => {
      triggerSound('pop');
      setIsFighting(false);
    }, 420);
  };

  const handleReset = () => {
    snapBackTimer.cancel();
    triggerSound('tick');
    setIsFighting(false);
    setToggleAttempts(0);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-6">
      <button
        type="button"
        onClick={handleToggle}
        role="switch"
        aria-checked={isFighting}
        aria-label="Try switching impossible toggle on"
        className="relative flex h-12 w-24 cursor-pointer items-center border border-[#A1A1AA]/50 bg-[#09090B] p-1.5 transition-colors hover:border-[#A6B8A0]"
      >
        <motion.span
          className={`h-8 w-8 ${isFighting ? 'bg-[#A6B8A0]' : 'bg-[#F4F4F5]'}`}
          animate={{
            x: isFighting ? 44 : 0,
            scale: isFighting ? 0.94 : 1,
          }}
          transition={{ type: 'spring', stiffness: 460, damping: 24 }}
        />
      </button>

      <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA]">
        <span aria-live="polite">
          {MESSAGES[Math.min(toggleAttempts, MESSAGES.length - 1)]}{' '}
          {toggleAttempts > 0 ? `(${toggleAttempts})` : ''}
        </span>
        {toggleAttempts > 0 ? (
          <button
            type="button"
            onClick={handleReset}
            className="cursor-pointer border-b border-[#27272A] text-[#D4D4D8] transition-colors hover:border-[#A6B8A0] hover:text-[#A6B8A0]"
          >
            RESET
          </button>
        ) : null}
      </div>
    </div>
  );
}
