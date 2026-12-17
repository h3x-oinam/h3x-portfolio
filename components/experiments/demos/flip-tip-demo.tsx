'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSound } from '@/components/shared/sound-provider';

const AMOUNTS = [3, 5, 10] as const;

export default function FlipTipDemo() {
  const { triggerSound } = useSound();
  const [flipped, setFlipped] = useState(false);
  const [tipAmount, setTipAmount] = useState<number>(5);

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-5">
      <motion.button
        type="button"
        onClick={() => {
          triggerSound('confirm');
          setFlipped((prev) => !prev);
        }}
        aria-pressed={flipped}
        animate={{ rotateX: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`flex h-24 w-60 max-w-full cursor-pointer items-center justify-center border px-5 text-center transition-colors ${
          flipped
            ? 'border-[#A6B8A0] bg-[#111113]'
            : 'border-[#27272A] bg-[#09090B] hover:border-[#A1A1AA]'
        }`}
      >
        <span
          style={{
            transform: flipped ? 'rotateX(180deg)' : 'none',
          }}
          className="font-mono text-[12px] uppercase tracking-[0.1em] text-[#F4F4F5]"
        >
          {flipped
            ? `TIPPED $${tipAmount} · THANK YOU`
            : `FLIP TO TIP $${tipAmount}`}
        </span>
      </motion.button>

      <div className="flex items-center gap-3 font-mono text-[11px] text-[#A1A1AA]">
        {AMOUNTS.map((amt) => (
          <button
            key={amt}
            type="button"
            aria-pressed={tipAmount === amt}
            onClick={() => {
              triggerSound('tick');
              setTipAmount(amt);
              setFlipped(false);
            }}
            className={`min-h-[32px] min-w-[36px] cursor-pointer border px-2 py-1 transition-colors ${
              tipAmount === amt
                ? 'border-[#A6B8A0] text-[#A6B8A0]'
                : 'border-[#27272A] text-[#A1A1AA] hover:text-[#F4F4F5]'
            }`}
          >
            ${amt}
          </button>
        ))}
        <button
          type="button"
          onClick={() => {
            triggerSound('tick');
            setTipAmount(5);
            setFlipped(false);
          }}
          className="cursor-pointer border-b border-[#27272A] uppercase text-[#D4D4D8] transition-colors hover:border-[#A6B8A0] hover:text-[#A6B8A0]"
        >
          RESET
        </button>
      </div>
    </div>
  );
}
