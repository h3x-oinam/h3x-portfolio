'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { X } from '@phosphor-icons/react';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion-tokens';
import { ModalDialog } from './modal-dialog';

interface ComingSoonModalProps {
  open: boolean;
  label: string;
  title: string;
  detail: string;
  onClose: () => void;
}

export function ComingSoonModal({
  open,
  label,
  title,
  detail,
  onClose,
}: ComingSoonModalProps) {
  const reducedMotion = useReducedMotion();

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      ariaLabelledBy="coming-soon-title"
      className="max-w-[44ch]"
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <p className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#A6B8A0]">
            <span>{label}</span>
            <motion.span
              aria-hidden="true"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: [0, 1, 0.4, 1] }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      duration: MOTION_DURATION.footerActivation,
                      ease: MOTION_EASE.primary,
                    }
              }
            >
              _
            </motion.span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close placeholder dialog"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-[#27272A] text-[#A1A1AA] transition-colors hover:border-[#A6B8A0] hover:text-[#F4F4F5]"
          >
            <X size={14} weight="light" aria-hidden="true" />
          </button>
        </div>

        <h1
          id="coming-soon-title"
          className="mt-3 font-serif text-[26px] font-normal leading-[1.2] text-[#F4F4F5]"
        >
          {title}
        </h1>

        <p className="mt-3 font-sans text-[15px] leading-[1.6] text-[#D4D4D8]">
          {detail}
        </p>

        <div className="mt-6 border-t border-[#27272A] pt-4">
          <button
            type="button"
            autoFocus
            onClick={onClose}
            className="inline-flex min-h-[40px] cursor-pointer items-center font-mono text-[12px] uppercase tracking-[0.06em] text-[#A6B8A0] transition-colors hover:text-[#F4F4F5]"
          >
            [ RETURN TO INDEX ]
          </button>
        </div>
      </div>
    </ModalDialog>
  );
}
