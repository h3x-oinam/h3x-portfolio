'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSound } from './sound-provider';

interface ContactToggleProps {
  email: string;
}

export function ContactToggle({ email }: ContactToggleProps) {
  const { triggerSound } = useSound();
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = useCallback(async () => {
    let success = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        // Ignore clipboard errors in restricted environments
      }
    }

    triggerSound('confirm');
    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  }, [email, triggerSound]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `Copied ${email}` : `Copy email address ${email}`}
      aria-live="polite"
      className="relative inline-flex min-h-[44px] sm:min-h-0 cursor-pointer items-center font-mono text-[12px] sm:text-[12.5px] uppercase tracking-[0.08em] text-[#A1A1AA] transition-colors hover:text-[#F4F4F5] focus-visible:text-[#F4F4F5]"
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            layout="position"
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 460, damping: 28 }}
            className="text-[#F4F4F5] whitespace-nowrap"
          >
            COPIED ✓
          </motion.span>
        ) : (
          <motion.span
            key="email"
            layout="position"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ type: 'spring', stiffness: 460, damping: 28 }}
            className="underline decoration-transparent underline-offset-4 transition-colors hover:decoration-[#F4F4F5]/40 whitespace-nowrap"
          >
            EMAIL
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
