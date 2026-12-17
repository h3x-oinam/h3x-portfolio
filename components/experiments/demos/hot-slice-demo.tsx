'use client';

import { useState, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { useSound } from '@/components/shared/sound-provider';

const SLICES = [0, 1, 2, 3, 4, 5] as const;

export default function HotSliceDemo() {
  const { triggerSound } = useSound();
  const [pulledSlices, setPulledSlices] = useState<number[]>([0]);

  const toggleSlice = (idx: number) => {
    triggerSound('pop');
    setPulledSlices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const handleWedgeKeyDown = (
    event: KeyboardEvent<SVGPathElement>,
    idx: number
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleSlice(idx);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4 py-4">
      <svg
        viewBox="0 0 140 140"
        className="h-36 w-36 overflow-visible"
        role="group"
        aria-label="Hot Slice radial wedge controls"
      >
        {SLICES.map((slice) => {
          const startAngle = (slice * 60 - 90) * (Math.PI / 180);
          const endAngle = ((slice + 1) * 60 - 90) * (Math.PI / 180);
          const midAngle = (startAngle + endAngle) / 2;
          const isPulled = pulledSlices.includes(slice);
          const r = 46;
          const cx = 70;
          const cy = 70;
          const x1 = cx + r * Math.cos(startAngle);
          const y1 = cy + r * Math.sin(startAngle);
          const x2 = cx + r * Math.cos(endAngle);
          const y2 = cy + r * Math.sin(endAngle);
          const dx = isPulled ? Math.cos(midAngle) * 10 : 0;
          const dy = isPulled ? Math.sin(midAngle) * 10 : 0;

          return (
            <motion.path
              key={slice}
              d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
              fill={isPulled ? '#A6B8A0' : '#111113'}
              stroke={isPulled ? '#F4F4F5' : '#A1A1AA'}
              strokeWidth="1.25"
              animate={{ x: dx, y: dy }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              role="button"
              tabIndex={0}
              aria-pressed={isPulled}
              aria-label={`Toggle wedge ${slice + 1} of 6`}
              onClick={() => toggleSlice(slice)}
              onKeyDown={(event) => handleWedgeKeyDown(event, slice)}
              className="cursor-pointer focus:outline-none focus-visible:stroke-[#F4F4F5] focus-visible:stroke-[2.2]"
            />
          );
        })}
      </svg>

      <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA]">
        <span>DETACHED: {pulledSlices.length}/6</span>
        <button
          type="button"
          onClick={() => {
            triggerSound('tick');
            setPulledSlices([0]);
          }}
          className="cursor-pointer border-b border-[#27272A] text-[#D4D4D8] transition-colors hover:border-[#A6B8A0] hover:text-[#A6B8A0]"
        >
          RESET
        </button>
      </div>
    </div>
  );
}
