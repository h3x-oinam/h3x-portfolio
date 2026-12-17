'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PaperPlaneTilt, X } from '@phosphor-icons/react';
import { INITIAL_AMA_ENTRIES, type AmaEntry } from '@/lib/portfolio-data';
import { createAmaEntry, validateAmaQuestion } from '@/lib/portfolio-utils';
import { useSound } from './sound-provider';

interface AmaModalProps {
  open: boolean;
  onClose: () => void;
}

export function AmaModal({ open, onClose }: AmaModalProps) {
  const { triggerSound } = useSound();
  const [entries, setEntries] = useState<AmaEntry[]>(INITIAL_AMA_ENTRIES);
  const [question, setQuestion] = useState('');
  const [askedBy, setAskedBy] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const check = validateAmaQuestion(question);
    if (!check.valid) {
      setError(check.error ?? 'Please enter a valid question.');
      return;
    }

    const nextEntry = createAmaEntry(question, askedBy);
    setEntries((prev) => [nextEntry, ...prev]);
    setQuestion('');
    setAskedBy('');
    setError(null);
    triggerSound('confirm');
  };

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Ask Mister Oinam Anything"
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
            className="relative z-10 flex max-h-[82dvh] w-full max-w-[54ch] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#121215] shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-4">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#71717A]">
                  ASK ME ANYTHING · {entries.length} NOTES
                </p>
                <h2 className="mt-1 text-[16px] font-medium tracking-[-0.015em] text-[#F4F4F5]">
                  Open notebook on craft, stack &amp; Manipur
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close AMA dialog"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#71717A] transition-colors hover:bg-white/[0.06] hover:text-[#F4F4F5]"
              >
                <X size={15} weight="light" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {entries.map((item) => (
                <article
                  key={item.id}
                  className="border-b border-white/[0.06] pb-4 last:border-b-0 last:pb-0"
                >
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#71717A]">
                    {item.askedBy} · {item.date}
                  </p>
                  <h3 className="mt-1.5 text-[14.5px] font-medium text-[#F4F4F5]">
                    {item.question}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#A1A1AA]">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="border-t border-white/[0.08] bg-[#09090B]/60 px-6 py-4"
            >
              <div className="flex flex-col gap-2.5">
                <label htmlFor="ama-question" className="sr-only">
                  Your question
                </label>
                <input
                  id="ama-question"
                  type="text"
                  value={question}
                  onChange={(e) => {
                    setQuestion(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Ask about animations, AI apps, or tools..."
                  className="w-full rounded-md border border-white/[0.08] bg-[#121215] px-3 py-2 text-[13.5px] text-[#F4F4F5] placeholder-[#71717A] focus:border-white/25 focus:outline-none"
                />

                <div className="flex items-center justify-between gap-2.5">
                  <label htmlFor="ama-author" className="sr-only">
                    Your name (optional)
                  </label>
                  <input
                    id="ama-author"
                    type="text"
                    value={askedBy}
                    onChange={(e) => setAskedBy(e.target.value)}
                    placeholder="Your name (optional)"
                    className="w-44 rounded-md border border-white/[0.08] bg-[#121215] px-3 py-1.5 font-mono text-[11.5px] text-[#D4D4D8] placeholder-[#52525B] focus:border-white/25 focus:outline-none"
                  />

                  <button
                    type="submit"
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-[#F4F4F5] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#09090B] transition-opacity hover:opacity-90"
                  >
                    <span>SEND</span>
                    <PaperPlaneTilt size={12} weight="light" aria-hidden="true" />
                  </button>
                </div>

                {error ? (
                  <p
                    role="alert"
                    className="font-mono text-[11px] text-amber-300/90"
                  >
                    {error}
                  </p>
                ) : null}
              </div>
            </form>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
