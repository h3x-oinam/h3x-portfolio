'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { PortfolioProject } from '@/lib/portfolio-data';
import { CursorPointerSvg } from './cursor-pointer-svg';
import { useSound } from './sound-provider';

interface KineticProjectRowProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
}

export function KineticProjectRow({
  project,
  onSelect,
}: KineticProjectRowProps) {
  const { triggerSound } = useSound();
  const [active, setActive] = useState(false);

  return (
    <li>
      <button
        type="button"
        onClick={() => {
          triggerSound('pop');
          onSelect(project);
        }}
        onMouseEnter={() => {
          setActive(true);
          triggerSound('tick');
        }}
        onMouseLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        className="group -mx-2 flex min-h-[44px] sm:min-h-[32px] w-[calc(100%+1rem)] cursor-pointer items-center justify-between gap-3 rounded-md px-2 py-1.5 text-left transition-colors duration-150 hover:bg-[#121215] focus-visible:bg-[#121215]"
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <motion.span
            className="inline-flex shrink-0 text-[#71717A] transition-colors duration-150 group-hover:text-[#F4F4F5] group-focus-visible:text-[#F4F4F5]"
            animate={active ? { x: 3, rotate: -8 } : { x: 0, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          >
            <CursorPointerSvg className="h-3.5 w-3.5" />
          </motion.span>

          <motion.span
            className="truncate font-mono text-[12px] sm:text-[12.5px] uppercase tracking-[0.08em] text-[#D4D4D8] transition-colors duration-150 group-hover:text-white group-focus-visible:text-white"
            animate={active ? { x: 4 } : { x: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          >
            {project.title}
          </motion.span>
        </span>

        <span className="shrink-0 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#52525B] opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
          {project.year}
        </span>
      </button>
    </li>
  );
}
