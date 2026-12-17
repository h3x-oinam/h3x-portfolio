'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSound } from './sound-provider';

interface FloatingBirdLinkProps {
  href: string;
}

export function FloatingBirdLink({ href }: FloatingBirdLinkProps) {
  const { triggerSound } = useSound();
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => {
        setHovered(true);
        triggerSound('chirp');
      }}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="group inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 font-mono text-[12px] sm:text-[12.5px] uppercase tracking-[0.08em] text-[#A1A1AA] transition-colors hover:text-[#F4F4F5] focus-visible:text-[#F4F4F5]"
    >
      <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-[#F4F4F5]/40">
        FOLLOW
      </span>

      <motion.span
        className="inline-flex items-center justify-center"
        animate={
          hovered
            ? { y: -3, x: 1.5, rotate: -6 }
            : { y: [0, -2.2, 0], x: 0, rotate: [0, -2.5, 0, 2, 0] }
        }
        transition={
          hovered
            ? { type: 'spring', stiffness: 420, damping: 20 }
            : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
        }
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 22 18"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[14px] w-[17px] text-[#A1A1AA] transition-colors group-hover:text-[#F4F4F5]"
        >
          <path
            d="M2.2 11.4L5.6 10.6C6.9 13.2 9.8 14.8 13.1 14.3C16.2 13.8 18.2 11.2 18.3 8.1L20.5 7.2L18.2 6.2C17.6 4.4 16 3.5 14.2 3.9C12.5 4.3 11.4 5.7 11.1 7.4C9.2 7.2 7.1 7.8 5.2 9.2L2.2 11.4Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <motion.path
            d="M11.6 8.3C9.6 5.4 7.1 3.7 4.4 3.4C5.4 6.1 7.2 8.2 9.6 9.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ originX: '11.6px', originY: '8.3px' }}
            animate={
              hovered
                ? { rotate: [0, -28, 12, -20, 0] }
                : { rotate: [0, -5, 0] }
            }
            transition={
              hovered
                ? { duration: 0.42, ease: 'easeInOut' }
                : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
            }
          />
          <circle cx="15.4" cy="6.6" r="0.7" fill="currentColor" />
        </svg>
      </motion.span>
    </a>
  );
}
