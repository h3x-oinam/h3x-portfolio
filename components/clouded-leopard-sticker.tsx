'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSound } from './sound-provider';

export function CloudedLeopardSticker() {
  const { triggerSound } = useSound();
  const [isWinking, setIsWinking] = useState(false);

  const handleInteract = () => {
    triggerSound('pop');
    setIsWinking(true);
    window.setTimeout(() => setIsWinking(false), 420);
  };

  return (
    <motion.button
      type="button"
      onClick={handleInteract}
      aria-label="Clouded leopard mascot sticker — Manipur's state animal"
      title="Clouded leopard — Manipur's state animal"
      className="group relative shrink-0 cursor-pointer select-none rounded-xl focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F4F4F5]/60"
      initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
      animate={{
        opacity: 1,
        scale: 1,
        rotate: 1.5,
      }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{
        rotate: -3,
        scale: 1.05,
        transition: { type: 'spring', stiffness: 380, damping: 22 },
      }}
      whileTap={{
        rotate: 1,
        scale: 0.96,
        transition: { type: 'spring', stiffness: 500, damping: 26 },
      }}
    >
      <motion.svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[84px] w-[84px] sm:h-[96px] sm:w-[96px] drop-shadow-[0_8px_18px_rgba(0,0,0,0.65)]"
        animate={{ y: [0, -1.5, 0] }}
        transition={{
          duration: 4.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <defs>
          <linearGradient
            id="leopard-fur"
            x1="34"
            y1="22"
            x2="86"
            y2="88"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#D6C7AE" />
            <stop offset="55%" stopColor="#BBA98B" />
            <stop offset="100%" stopColor="#948369" />
          </linearGradient>
          <linearGradient
            id="laptop-lid"
            x1="28"
            y1="62"
            x2="92"
            y2="98"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#3F3F46" />
            <stop offset="100%" stopColor="#18181B" />
          </linearGradient>
          <radialGradient
            id="screen-glow"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(60 58) rotate(90) scale(24 28)"
          >
            <stop offset="0%" stopColor="#F4F4F5" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#F4F4F5" stopOpacity="0" />
          </radialGradient>
        </defs>

        <path
          d="M36 22C41 16 49 18 53 21C58 20 63 20 68 21C72 17 80 16 85 22C89 27 89 34 86 39C93 46 97 56 97 66C104 67 109 73 107 81C105 90 96 96 86 99C83 102 78 103 72 103H34C25 103 19 98 18 90C16 82 20 75 24 70C22 59 25 48 32 40C30 34 31 27 36 22Z"
          fill="#141417"
          stroke="#F4F4F5"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        <path
          d="M37 25C41 20 48 21 52 24C58 23 63 23 68 24C72 20 79 20 83 25C86 29 86 35 83 39C90 46 93 55 93 65C100 66 105 71 103 79C101 87 93 93 84 95C81 98 76 99 71 99H35C27 99 22 95 21 89C20 82 23 76 27 72C25 61 28 50 35 42C33 36 33 29 37 25Z"
          fill="#18181B"
        />

        <path
          d="M84 74C93 72 101 75 99 82C97 88 89 92 80 92"
          stroke="#B5A386"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M89 74.5C92 75 94 77 93.5 79.5"
          stroke="#352F29"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M95 83C93 86 89 88.5 85 89.5"
          stroke="#352F29"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        <path
          d="M31 74C30 56 39 43 59 43C79 43 88 55 88 73C88 82 81 86 73 86H45C36 86 31 82 31 74Z"
          fill="url(#leopard-fur)"
        />

        <path
          d="M36 58C38 53 44 52 46 56C47 60 44 65 39 65C35 65 34 61 36 58Z"
          fill="#6E604D"
          stroke="#2C2620"
          strokeWidth="1.7"
        />
        <path
          d="M74 55C77 52 82 54 83 58C84 62 80 66 76 65C72 64 71 58 74 55Z"
          fill="#6E604D"
          stroke="#2C2620"
          strokeWidth="1.7"
        />

        <path
          d="M38 35C35 28 38 22 44 23C48 24 50 28 50 32Z"
          fill="#BBA98B"
          stroke="#2C2620"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="42.5" cy="27.5" r="2.3" fill="#E7DEC9" />
        <path
          d="M82 35C85 28 82 22 76 23C72 24 70 28 70 32Z"
          fill="#BBA98B"
          stroke="#2C2620"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="77.5" cy="27.5" r="2.3" fill="#E7DEC9" />

        <path
          d="M38 44C38 32 47 26 60 26C73 26 82 32 82 44C82 54 73 60 60 60C47 60 38 54 38 44Z"
          fill="url(#leopard-fur)"
          stroke="#2C2620"
          strokeWidth="1.5"
        />

        <path
          d="M55 29.5V34M60 28.5V34.5M65 29.5V34"
          stroke="#332C26"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M42 46.5L46.5 48M42 50.5L46 51M78 46.5L73.5 48M78 50.5L74 51"
          stroke="#332C26"
          strokeWidth="1.35"
          strokeLinecap="round"
        />

        <ellipse cx="60" cy="51.5" rx="9.5" ry="6" fill="#EFE7D8" />
        <ellipse cx="60" cy="52" rx="22" ry="15" fill="url(#screen-glow)" />

        <g>
          <ellipse cx="51" cy="43" rx="3.4" ry="3.2" fill="#231F1B" />
          <circle cx="51.4" cy="42.4" r="1.4" fill="#EAB308" />
          <circle cx="52.1" cy="41.8" r="0.65" fill="#FFFFFF" />

          {isWinking ? (
            <path
              d="M65.8 43.2C67.4 41.6 70.6 41.6 72.2 43.2"
              stroke="#231F1B"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          ) : (
            <>
              <ellipse cx="69" cy="43" rx="3.4" ry="3.2" fill="#231F1B" />
              <circle cx="68.6" cy="42.4" r="1.4" fill="#EAB308" />
              <circle cx="69.3" cy="41.8" r="0.65" fill="#FFFFFF" />
            </>
          )}
        </g>

        <path
          d="M57.6 48.2C57.6 47.4 58.6 47 60 47C61.4 47 62.4 47.4 62.4 48.2C62.4 49.1 61.1 50.4 60 50.4C58.9 50.4 57.6 49.1 57.6 48.2Z"
          fill="#8C5E58"
        />
        <path
          d="M60 50.4V52.4M57.2 53.2C58.2 54.1 59.3 53.8 60 52.6C60.7 53.8 61.8 54.1 62.8 53.2"
          stroke="#352F29"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <ellipse
          cx="35"
          cy="73"
          rx="5.5"
          ry="4"
          fill="#D6C7AE"
          stroke="#2C2620"
          strokeWidth="1.4"
        />
        <ellipse
          cx="85"
          cy="73"
          rx="5.5"
          ry="4"
          fill="#D6C7AE"
          stroke="#2C2620"
          strokeWidth="1.4"
        />

        <path
          d="M33 65C33 63.3431 34.3431 62 36 62H84C85.6569 62 87 63.3431 87 65L84.5 90H35.5L33 65Z"
          fill="url(#laptop-lid)"
          stroke="#A1A1AA"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />

        <path
          d="M60 72.5L63.5 78.5H56.5L60 72.5Z"
          fill="#F4F4F5"
          fillOpacity="0.82"
        />

        <path
          d="M25 90.5H95C95 93.2 92.8 95 90 95H30C27.2 95 25 93.2 25 90.5Z"
          fill="#27272A"
          stroke="#A1A1AA"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <line
          x1="53"
          y1="92.5"
          x2="67"
          y2="92.5"
          stroke="#71717A"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </motion.svg>
    </motion.button>
  );
}
