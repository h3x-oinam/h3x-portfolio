'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSound } from '@/components/shared/sound-provider';

const INITIAL_CELLS = [0, 4, 7, 11];

export default function ConstructDemo() {
  const { triggerSound } = useSound();
  const [activeCells, setActiveCells] = useState<number[]>(INITIAL_CELLS);

  const toggleCell = (idx: number) => {
    triggerSound('tick');
    setActiveCells((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-5">
      <div className="grid grid-cols-4 gap-1.5">
        {Array.from({ length: 12 }).map((_, idx) => {
          const on = activeCells.includes(idx);
          return (
            <motion.button
              key={idx}
              type="button"
              onClick={() => toggleCell(idx)}
              whileTap={{ scale: 0.94 }}
              aria-pressed={on}
              aria-label={`Toggle construct node ${idx + 1}`}
              className={`h-9 w-12 cursor-pointer border font-mono text-[11px] transition-colors duration-150 ${
                on
                  ? 'border-[#A6B8A0] bg-[#A6B8A0]/15 text-[#F4F4F5]'
                  : 'border-[#27272A] bg-[#09090B] text-[#A1A1AA] hover:border-[#A1A1AA]'
              }`}
            >
              {on ? '404' : '---'}
            </motion.button>
          );
        })}
      </div>
      <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA]">
        <span>ACTIVE NODES: {activeCells.length}/12</span>
        <button
          type="button"
          onClick={() => {
            triggerSound('tick');
            setActiveCells(INITIAL_CELLS);
          }}
          className="cursor-pointer border-b border-[#27272A] text-[#D4D4D8] transition-colors hover:border-[#A6B8A0] hover:text-[#A6B8A0]"
        >
          RESET
        </button>
      </div>
    </div>
  );
}
