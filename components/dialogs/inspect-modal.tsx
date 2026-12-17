'use client';

import { X } from '@phosphor-icons/react';
import { MOTION_TOKEN_SUMMARY } from '@/lib/motion-tokens';
import { ModalDialog } from './modal-dialog';

interface InspectModalProps {
  open: boolean;
  onClose: () => void;
}

const COLOR_TOKENS = [
  { name: 'Canvas', value: '#09090B' },
  { name: 'Surface', value: '#111113' },
  { name: 'Primary FG', value: '#F4F4F5' },
  { name: 'Secondary FG', value: '#D4D4D8' },
  { name: 'Muted FG', value: '#A1A1AA' },
  { name: 'Syntax Accent', value: '#A6B8A0' },
  { name: 'Border', value: '#27272A' },
] as const;

const STACK_ITEMS = [
  'Next.js 16 (App Router, Static-First, Turbopack)',
  'React 19 + Strict TypeScript',
  'Tailwind CSS v4 (Semantic Design Tokens)',
  'Framer Motion (Quiet Intelligence Motion System)',
  'GSAP 3 + DrawSVG & MotionPath (Lazy-Loaded Terminal Intelligence Lab)',
  'Native <dialog> Top-Layer Architecture + Web Audio API',
] as const;

export function InspectModal({ open, onClose }: InspectModalProps) {
  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      ariaLabelledBy="inspect-workspace-title"
      className="max-w-[58ch]"
    >
      <div className="flex max-h-[84dvh] flex-col overflow-hidden">
        <div className="flex items-start justify-between gap-4 border-b border-[#27272A] px-6 py-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A6B8A0]">
              {'// WORKSPACE INSPECTION'}
            </p>
            <h1
              id="inspect-workspace-title"
              className="mt-1 font-serif text-[24px] font-normal text-[#F4F4F5]"
            >
              Architecture &amp; Design System
            </h1>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close workspace inspection dialog"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-[#27272A] text-[#A1A1AA] transition-colors hover:border-[#A6B8A0] hover:text-[#F4F4F5]"
          >
            <X size={14} weight="light" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          <section className="space-y-2">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A6B8A0]">
              STACK
            </h2>
            <ul className="space-y-1 font-sans text-[13.5px] text-[#D4D4D8]">
              {STACK_ITEMS.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="font-mono text-[#A6B8A0]">
                    -
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A6B8A0]">
              TERMINAL EDITORIAL TOKENS
            </h2>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {COLOR_TOKENS.map((token) => (
                <div
                  key={token.name}
                  className="flex items-center justify-between border border-[#27272A] bg-[#09090B] px-3 py-1.5 font-mono text-[11.5px]"
                >
                  <span className="flex items-center gap-2 text-[#D4D4D8]">
                    <span
                      aria-hidden="true"
                      className="inline-block h-3 w-3 border border-[#A1A1AA]/40"
                      style={{ backgroundColor: token.value }}
                    />
                    {token.name}
                  </span>
                  <span className="text-[#A1A1AA]">{token.value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A6B8A0]">
              QUIET INTELLIGENCE MOTION TOKENS
            </h2>
            <div className="divide-y divide-[#27272A] border border-[#27272A] bg-[#09090B]">
              {MOTION_TOKEN_SUMMARY.map((item) => (
                <div
                  key={item.token}
                  className="flex flex-wrap items-baseline justify-between gap-2 px-3 py-2 font-mono text-[11px]"
                >
                  <span className="text-[#F4F4F5]">{item.token}</span>
                  <span className="text-[#A6B8A0]">{item.value}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="flex items-center justify-between border-t border-[#27272A] px-6 py-3 font-mono text-[11px] text-[#A1A1AA]">
          <span>Static-first · WCAG 2.2 AA</span>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            className="cursor-pointer uppercase text-[#A6B8A0] transition-colors hover:text-[#F4F4F5]"
          >
            [ Close ]
          </button>
        </div>
      </div>
    </ModalDialog>
  );
}
