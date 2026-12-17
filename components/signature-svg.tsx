'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSound } from './sound-provider';

export function SignatureSvg() {
  const { triggerSound } = useSound();
  const [drawKey, setDrawKey] = useState(0);

  const replay = () => {
    triggerSound('tick');
    setDrawKey((prev) => prev + 1);
  };

  return (
    <button
      type="button"
      onClick={replay}
      aria-label="Replay handwritten Oinam signature"
      title="Oinam"
      className="group -mr-1 inline-flex cursor-pointer items-center rounded px-1 py-0.5 text-[#F4F4F5]/90 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F4F4F5]/50"
    >
      <svg
        key={drawKey}
        viewBox="0 0 118 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[26px] w-[92px] sm:h-[28px] sm:w-[100px]"
        aria-hidden="true"
      >
        <motion.path
          d="M17.5 8.5C11.2 8.2 5.4 13.8 5.2 20.4C5 25.8 9.2 28.4 14.5 27.6C21.4 26.5 26.8 19.6 26.4 13.2C26.1 8.8 22.2 6.8 17.8 8.4C14.1 9.8 13.4 14.2 16.4 15.8C19.6 17.5 26.2 15.8 30.8 13.2C32.4 12.3 33.4 14.8 32.1 19.2C31.2 22.2 31.8 24.4 33.9 23.8C36.6 23 39.2 17.2 41.2 14.6C42.1 13.4 42.6 15.5 41.6 19.6C41.1 21.8 41.4 23.4 42.8 22.9C45.2 22 48.1 16.4 50.6 14.8C52 13.9 52.7 15.8 52 19.4C51.4 22.4 52.8 24 55.4 22.9C58.6 21.5 61.6 17.8 64.2 15.6C66.6 13.6 69.8 13.4 70.6 15.4C71.4 17.4 68.8 22.2 65.2 23.4C62.2 24.4 60.4 22.1 61.8 18.8C63.2 15.4 67.6 13.8 70.2 15.6C71.5 16.5 70.3 20.6 71.8 22.4C73.2 24.1 76.2 21.6 78.6 17.6C80 15.2 81.4 13.9 82.1 15.6C82.7 17.2 81.5 20.8 81.2 22.3C82.8 19.2 85.4 15 87.6 14.7C89.4 14.4 89.2 18.1 88.6 21.6C90.6 18.2 93.4 14.8 95.6 15C97.4 15.2 96.8 19.2 97.6 21.8C98.4 24.2 103.2 23.2 111.5 19.4"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.25 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />
        <motion.path
          d="M34.2 8.8L35 8.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.95, ease: 'easeOut' }}
        />
      </svg>
    </button>
  );
}
