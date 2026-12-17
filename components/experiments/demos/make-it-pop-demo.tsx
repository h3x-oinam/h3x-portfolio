'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTimeout } from '@/hooks/use-timeout';
import { useSound } from '@/components/shared/sound-provider';

const LETTERS = ['P', 'O', 'P', '!'] as const;

export default function MakeItPopDemo() {
  const { triggerSound } = useSound();
  const [poppedIndex, setPoppedIndex] = useState<number | null>(null);
  const [popCount, setPopCount] = useState(0);
  const popTimer = useTimeout();

  const handlePop = (idx: number) => {
    triggerSound('pop');
    setPoppedIndex(idx);
    setPopCount((c) => c + 1);
    popTimer.schedule(() => {
      setPoppedIndex(null);
    }, 300);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-6">
      <div className="flex items-center gap-2">
        {LETTERS.map((char, idx) => {
          const isPopped = poppedIndex === idx;
          return (
            <motion.button
              key={`${char}-${idx}`}
              type="button"
              onClick={() => handlePop(idx)}
              aria-label={`Pop letter ${char}`}
              whileHover={{ y: -3 }}
              animate={
                isPopped
                  ? { scale: [1, 1.28, 0.94, 1], rotate: [0, -6, 5, 0] }
                  : { scale: 1, rotate: 0 }
              }
              transition={{ type: 'spring', stiffness: 460, damping: 20 }}
              className={`flex h-12 w-12 cursor-pointer items-center justify-center border bg-[#09090B] font-serif text-[26px] transition-colors ${
                isPopped
                  ? 'border-[#A6B8A0] text-[#A6B8A0]'
                  : 'border-[#27272A] text-[#F4F4F5] hover:border-[#A1A1AA]'
              }`}
            >
              {char}
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA]">
        <span>ACTIVATE ANY LETTERFORM ({popCount})</span>
        {popCount > 0 ? (
          <button
            type="button"
            onClick={() => {
              popTimer.cancel();
              triggerSound('tick');
              setPoppedIndex(null);
              setPopCount(0);
            }}
            className="cursor-pointer border-b border-[#27272A] text-[#D4D4D8] transition-colors hover:border-[#A6B8A0] hover:text-[#A6B8A0]"
          >
            RESET
          </button>
        ) : null}
      </div>
    </div>
  );
}
