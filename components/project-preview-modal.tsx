'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from '@phosphor-icons/react';
import type { PortfolioProject } from '@/lib/portfolio-data';
import { useSound } from './sound-provider';

interface ProjectPreviewModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

function InteractiveExperimentCanvas({
  project,
}: {
  project: PortfolioProject;
}) {
  const { triggerSound } = useSound();
  const [toggleAttempts, setToggleAttempts] = useState(0);
  const [isFighting, setIsFighting] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [tipAmount, setTipAmount] = useState(5);
  const [poppedIndex, setPoppedIndex] = useState<number | null>(null);
  const [pulledSlices, setPulledSlices] = useState<number[]>([0]);
  const [activeCells, setActiveCells] = useState<number[]>([0, 4, 7, 11]);
  const [dialValue, setDialValue] = useState(64);

  if (project.demoType === 'impossible-toggle') {
    const handleToggle = () => {
      if (isFighting) return;
      triggerSound('toggle');
      setIsFighting(true);
      setToggleAttempts((c) => c + 1);
      window.setTimeout(() => {
        triggerSound('pop');
        setIsFighting(false);
      }, 420);
    };

    const messages = [
      'Try switching it on.',
      'Nope. Not today.',
      'Still resisting.',
      'Stubborn spring physics.',
      'It really prefers off.',
    ];

    return (
      <div className="flex flex-col items-center justify-center gap-4 py-6">
        <button
          type="button"
          onClick={handleToggle}
          aria-label="Try toggling impossible switch"
          className="relative flex h-12 w-24 cursor-pointer items-center rounded-full border border-white/15 bg-[#09090B] p-1.5 transition-colors hover:border-white/30"
        >
          <motion.span
            className="h-9 w-9 rounded-full bg-[#F4F4F5]"
            animate={{
              x: isFighting ? 44 : 0,
              scale: isFighting ? 0.92 : 1,
            }}
            transition={{ type: 'spring', stiffness: 460, damping: 22 }}
          />
        </button>
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA]">
          {messages[Math.min(toggleAttempts, messages.length - 1)]}{' '}
          {toggleAttempts > 0 ? `(${toggleAttempts})` : ''}
        </p>
      </div>
    );
  }

  if (project.demoType === 'flip-tip') {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-5">
        <motion.button
          type="button"
          onClick={() => {
            triggerSound('confirm');
            setFlipped((prev) => !prev);
          }}
          animate={{ rotateX: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          style={{ transformStyle: 'preserve-3d' }}
          className="flex h-24 w-56 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#09090B] px-5 text-center"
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
        <div className="flex items-center gap-3 font-mono text-[11px] text-[#71717A]">
          {[3, 5, 10].map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => {
                triggerSound('tick');
                setTipAmount(amt);
                setFlipped(false);
              }}
              className={`cursor-pointer px-2 py-1 transition-colors ${
                tipAmount === amt
                  ? 'text-[#F4F4F5] underline underline-offset-4'
                  : 'hover:text-[#D4D4D8]'
              }`}
            >
              ${amt}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (project.demoType === 'make-it-pop') {
    const letters = 'POP!'.split('');
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-6">
        <div className="flex items-center gap-2">
          {letters.map((char, i) => (
            <motion.button
              key={`${char}-${i}`}
              type="button"
              onClick={() => {
                triggerSound('pop');
                setPoppedIndex(i);
                window.setTimeout(() => setPoppedIndex(null), 320);
              }}
              whileHover={{ y: -4, scale: 1.08 }}
              animate={
                poppedIndex === i
                  ? { scale: [1, 1.35, 0.92, 1], rotate: [0, -8, 6, 0] }
                  : { scale: 1, rotate: 0 }
              }
              transition={{ type: 'spring', stiffness: 460, damping: 18 }}
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-[#09090B] font-serif text-[26px] italic text-[#F4F4F5]"
            >
              {char}
            </motion.button>
          ))}
        </div>
        <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#71717A]">
          CLICK ANY LETTERFORM
        </p>
      </div>
    );
  }

  if (project.demoType === 'hot-slice') {
    const slices = [0, 1, 2, 3, 4, 5];
    const toggleSlice = (idx: number) => {
      triggerSound('pop');
      setPulledSlices((prev) =>
        prev.includes(idx)
          ? prev.filter((item) => item !== idx)
          : [...prev, idx]
      );
    };

    return (
      <div className="flex flex-col items-center justify-center gap-3 py-4">
        <svg viewBox="0 0 140 140" className="h-32 w-32 overflow-visible">
          {slices.map((slice) => {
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
                fill={isPulled ? '#F4F4F5' : '#18181B'}
                stroke="#52525B"
                strokeWidth="1.2"
                animate={{ x: dx, y: dy }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                onClick={() => toggleSlice(slice)}
                className="cursor-pointer"
              />
            );
          })}
        </svg>
        <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#71717A]">
          CLICK WEDGES TO DETACH ({pulledSlices.length}/6)
        </p>
      </div>
    );
  }

  if (project.demoType === 'construct') {
    const toggleCell = (idx: number) => {
      triggerSound('tick');
      setActiveCells((prev) =>
        prev.includes(idx)
          ? prev.filter((item) => item !== idx)
          : [...prev, idx]
      );
    };

    return (
      <div className="flex flex-col items-center justify-center gap-3 py-5">
        <div className="grid grid-cols-4 gap-1.5">
          {Array.from({ length: 12 }).map((_, idx) => {
            const on = activeCells.includes(idx);
            return (
              <motion.button
                key={idx}
                type="button"
                onClick={() => toggleCell(idx)}
                whileTap={{ scale: 0.92 }}
                aria-label={`Toggle construct node ${idx + 1}`}
                className={`h-8 w-11 cursor-pointer rounded border font-mono text-[10px] transition-colors ${
                  on
                    ? 'border-[#F4F4F5]/60 bg-[#F4F4F5]/12 text-[#F4F4F5]'
                    : 'border-white/[0.08] bg-[#09090B] text-[#52525B] hover:border-white/20'
                }`}
              >
                {on ? '404' : '---'}
              </motion.button>
            );
          })}
        </div>
        <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#71717A]">
          CLICK NODES TO RECONSTRUCT MATRIX
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-6">
      <div className="flex w-full max-w-[260px] flex-col gap-2">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA] tabular-nums">
          <span>INTENSITY</span>
          <span>{dialValue}%</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={dialValue}
          aria-label="Experiment intensity control"
          onChange={(e) => {
            setDialValue(Number(e.target.value));
            triggerSound('tick');
          }}
          className="w-full accent-[#F4F4F5]"
        />
      </div>
    </div>
  );
}

export function ProjectPreviewModal({
  project,
  onClose,
}: ProjectPreviewModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Project preview: ${project.title}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="relative z-10 w-full max-w-[50ch] overflow-hidden rounded-xl border border-white/10 bg-[#121215] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#71717A]">
                  {project.category} · {project.year}
                </p>
                <h2 className="mt-1.5 font-mono text-[14px] uppercase tracking-[0.08em] text-[#F4F4F5]">
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#71717A] transition-colors hover:bg-white/[0.06] hover:text-[#F4F4F5]"
              >
                <X size={15} weight="light" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-3 text-[14px] leading-[1.65] text-[#D4D4D8]">
              {project.summary}
            </p>

            <div className="mt-5 rounded-lg border border-white/[0.08] bg-[#09090B]/80 px-4">
              <InteractiveExperimentCanvas key={project.id} project={project} />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
              <span>{project.stack.join(' · ')}</span>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
              >
                <span>LIVE DEMO</span>
                <ArrowUpRight size={13} weight="light" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
