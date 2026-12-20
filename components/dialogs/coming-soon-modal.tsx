'use client';

import { X } from '@phosphor-icons/react';
import { motion, useReducedMotion } from 'framer-motion';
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
          <p className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em] text-accent-syntax">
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
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-border-structural text-fg-muted transition-colors hover:border-accent-syntax hover:text-fg-primary"
          >
            <X size={14} weight="light" aria-hidden="true" />
          </button>
        </div>

        <h2
          id="coming-soon-title"
          className="mt-3 font-mono text-[22px] font-medium leading-[1.2] tracking-[-0.02em] text-fg-primary"
        >
          {title}
        </h2>

        <p className="mt-3 font-sans text-[15px] leading-[1.6] text-fg-secondary">
          {detail}
        </p>

        <div className="mt-6 border-t border-border-structural pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] cursor-pointer items-center font-mono text-[12px] uppercase tracking-[0.06em] text-accent-syntax transition-colors hover:text-fg-primary"
          >
            [ RETURN TO INDEX ]
          </button>
        </div>
      </div>
    </ModalDialog>
  );
}
