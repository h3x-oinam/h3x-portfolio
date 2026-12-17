'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion-tokens';

export type NavIconKind = 'index' | 'github' | 'email' | 'telegram' | 'x';

interface NavigationIconProps {
  kind: NavIconKind;
  className?: string;
}

export function NavigationIcon({
  kind,
  className = 'h-[15px] w-[15px]',
}: NavigationIconProps) {
  const reducedMotion = useReducedMotion();

  const pathInitial = reducedMotion
    ? { pathLength: 1, opacity: 1 }
    : { pathLength: 0, opacity: 0.25 };

  const baseTransition = reducedMotion
    ? { duration: 0.01 }
    : {
        duration: MOTION_DURATION.reveal,
        ease: MOTION_EASE.primary,
      };

  switch (kind) {
    case 'index':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
          data-nav-icon="index"
        >
          {/* Row markers */}
          <motion.circle
            cx="4.75"
            cy="7"
            r="1"
            fill="#A6B8A0"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ...baseTransition, delay: reducedMotion ? 0 : 0.02 }}
          />
          <motion.circle
            cx="4.75"
            cy="12"
            r="1"
            fill="#A6B8A0"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ...baseTransition, delay: reducedMotion ? 0 : 0.06 }}
          />
          <motion.circle
            cx="4.75"
            cy="17"
            r="1"
            fill="#A6B8A0"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ...baseTransition, delay: reducedMotion ? 0 : 0.1 }}
          />
          {/* Three progressive directory lines */}
          <motion.path
            d="M8.5 7H19.5"
            stroke="#A6B8A0"
            strokeWidth="1.5"
            strokeLinecap="square"
            initial={pathInitial}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ ...baseTransition, delay: reducedMotion ? 0 : 0.02 }}
          />
          <motion.path
            d="M8.5 12H17.5"
            stroke="#A6B8A0"
            strokeWidth="1.5"
            strokeLinecap="square"
            initial={pathInitial}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ ...baseTransition, delay: reducedMotion ? 0 : 0.06 }}
          />
          <motion.path
            d="M8.5 17H19.5"
            stroke="#A6B8A0"
            strokeWidth="1.5"
            strokeLinecap="square"
            initial={pathInitial}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ ...baseTransition, delay: reducedMotion ? 0 : 0.1 }}
          />
        </svg>
      );

    case 'email':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
          data-nav-icon="email"
        >
          {/* Minimal envelope outline */}
          <motion.path
            d="M3.5 6.5H20.5V17.5H3.5V6.5Z"
            stroke="#A6B8A0"
            strokeWidth="1.5"
            strokeLinejoin="miter"
            initial={pathInitial}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={baseTransition}
          />
          {/* Subtle flap reveal */}
          <motion.path
            d="M4 7L12 13L20 7"
            stroke="#A6B8A0"
            strokeWidth="1.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
            initial={pathInitial}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              ...baseTransition,
              delay: reducedMotion ? 0 : 0.09,
            }}
          />
        </svg>
      );

    case 'telegram':
      return (
        <motion.svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
          data-nav-icon="telegram"
          initial={reducedMotion ? { rotate: 0 } : { rotate: -4 }}
          animate={{ rotate: 0 }}
          transition={
            reducedMotion
              ? { duration: 0.01 }
              : {
                  duration: MOTION_DURATION.steamReveal,
                  ease: MOTION_EASE.primary,
                }
          }
        >
          {/* Recognizable Telegram paper-plane outline */}
          <motion.path
            d="M20.5 4.75L3.5 11.4L9.75 13.55L17.4 19.25L20.5 4.75Z"
            stroke="#A6B8A0"
            strokeWidth="1.45"
            strokeLinejoin="miter"
            initial={pathInitial}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={baseTransition}
          />
          {/* Inner wing fold */}
          <motion.path
            d="M9.75 13.55L20.1 5.15M9.75 13.55V18.35L12.7 15.65"
            stroke="#A6B8A0"
            strokeWidth="1.35"
            strokeLinecap="square"
            strokeLinejoin="miter"
            initial={pathInitial}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              ...baseTransition,
              delay: reducedMotion ? 0 : 0.08,
            }}
          />
        </motion.svg>
      );

    case 'x':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
          data-nav-icon="x"
        >
          {/* Recognizable X brand mark double-bar primary diagonal */}
          <motion.path
            d="M4.75 4.75H8.35L19.25 19.25H15.65L4.75 4.75Z"
            stroke="#A6B8A0"
            strokeWidth="1.4"
            strokeLinejoin="miter"
            initial={pathInitial}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={baseTransition}
          />
          {/* Crossing diagonal segments */}
          <motion.path
            d="M18.75 4.75L13.15 11.15"
            stroke="#A6B8A0"
            strokeWidth="1.5"
            strokeLinecap="square"
            initial={pathInitial}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              ...baseTransition,
              delay: reducedMotion ? 0 : 0.07,
            }}
          />
          <motion.path
            d="M10.85 13.15L5.25 19.25"
            stroke="#A6B8A0"
            strokeWidth="1.5"
            strokeLinecap="square"
            initial={pathInitial}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              ...baseTransition,
              delay: reducedMotion ? 0 : 0.11,
            }}
          />
        </svg>
      );

    case 'github':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          aria-hidden="true"
          data-nav-icon="github"
        >
          {/* GitHub Octocat silhouette outline */}
          <motion.path
            d="M15 21V17.4C15 16.4 14.65 15.6 14.06 15.05C17.2 14.7 20.5 13.5 20.5 8.1A5.3 5.3 0 0 0 19.05 4.4A4.9 4.9 0 0 0 18.95 2.5C18.95 2.5 17.75 2.15 15.05 3.95A13.2 13.2 0 0 0 8.95 3.95C6.25 2.15 5.05 2.5 5.05 2.5A4.9 4.9 0 0 0 4.95 4.4A5.3 5.3 0 0 0 3.5 8.1C3.5 13.48 6.8 14.68 9.94 15.07C9.35 15.62 9 16.4 9 17.4V21"
            stroke="#A6B8A0"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={pathInitial}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={baseTransition}
          />
          <motion.path
            d="M9 18.2C4.6 19.5 4.5 16.2 2.8 15.7"
            stroke="#A6B8A0"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={pathInitial}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              ...baseTransition,
              delay: reducedMotion ? 0 : 0.09,
            }}
          />
        </svg>
      );
  }
}
