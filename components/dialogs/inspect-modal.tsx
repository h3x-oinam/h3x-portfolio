'use client';

import { X } from '@phosphor-icons/react';
import { MOTION_TOKEN_SUMMARY } from '@/lib/motion-tokens';
import { ModalDialog } from './modal-dialog';

interface InspectModalProps {
  open: boolean;
  onClose: () => void;
}

const COLOR_TOKENS = [
  { name: 'Canvas', value: '#0B0B0D' },
  { name: 'Surface', value: '#111113' },
  { name: 'Hover', value: '#161618' },
  { name: 'Primary FG', value: '#F0F0F0' },
  { name: 'Body FG', value: '#C4C4C8' },
  { name: 'Muted FG', value: '#9898A0' },
  { name: 'Accent', value: '#A3AF9B' },
  { name: 'Border', value: '#262629' },
] as const;

const STACK_ITEMS = [
  'Next.js 16 (App Router, Static-First, Turbopack)',
  'React 19 + Strict TypeScript',
  'Tailwind CSS v4 (Semantic Design Tokens)',
  'Framer Motion + Pure SVG/CSS Micro-Animations',
  'Biome + Playwright + Chromatic + Bun',
  'Local memory: Obsidian + LadybugDB + FastMCP (stdio)',
] as const;

const ECOSYSTEM_GROUPS = [
  {
    label: 'Data & API',
    value: 'Postgres · Supabase · Drizzle ORM · PGlite · Zod · SSE',
  },
  {
    label: 'Auth & Security',
    value: 'WebAuthn · Auth0 · Arcjet · Ed25519 · Restic',
  },
  {
    label: 'Commerce & Comms',
    value: 'Razorpay · Resend · WhatsApp · pdf-lib · QR/Barcode',
  },
  {
    label: 'UI & Viz',
    value: 'Radix UI · TanStack · MapLibre GL · Recharts · GSAP',
  },
  {
    label: 'AI & Memory',
    value: 'AI SDK · OpenAI · MCP · FastMCP · Obsidian · LadybugDB',
  },
  {
    label: 'QA & Ops',
    value: 'Playwright · Chromatic · Vitest · axe-core · Sentry · PostHog',
  },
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
        <div className="flex items-start justify-between gap-4 border-b border-border-structural px-6 py-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-syntax">
              {'// WORKSPACE INSPECTION'}
            </p>
            <h2
              id="inspect-workspace-title"
              className="mt-1 font-mono text-[20px] font-medium tracking-[-0.02em] text-fg-primary"
            >
              Architecture &amp; Design System
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close workspace inspection dialog"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-border-structural text-fg-muted transition-colors hover:border-accent-syntax hover:text-fg-primary"
          >
            <X size={14} weight="light" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 pt-5 pb-6">
          <section className="space-y-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-syntax">
              STACK
            </h3>
            <ul className="space-y-1 font-sans text-[13.5px] text-fg-secondary">
              {STACK_ITEMS.map((item) => (
                <li key={item} className="flex gap-2">
                  <span
                    aria-hidden="true"
                    className="font-mono text-accent-syntax"
                  >
                    -
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-syntax">
              ECOSYSTEM (ACROSS PROJECTS)
            </h3>
            <div className="divide-y divide-border-structural border border-border-structural bg-canvas">
              {ECOSYSTEM_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="flex flex-col gap-0.5 px-3 py-2 font-mono text-[11px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
                >
                  <span className="shrink-0 text-fg-primary">
                    {group.label}
                  </span>
                  <span className="text-fg-muted sm:text-right">
                    {group.value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-syntax">
              TERMINAL EDITORIAL TOKENS
            </h3>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {COLOR_TOKENS.map((token) => (
                <div
                  key={token.name}
                  className="flex items-center justify-between border border-border-structural bg-canvas px-3 py-1.5 font-mono text-[11.5px]"
                >
                  <span className="flex items-center gap-2 text-fg-secondary">
                    <span
                      aria-hidden="true"
                      className="inline-block h-3 w-3 border border-fg-muted/40"
                      style={{ backgroundColor: token.value }}
                    />
                    {token.name}
                  </span>
                  <span className="text-fg-muted">{token.value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-2.5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-syntax">
              QUIET INTELLIGENCE MOTION TOKENS
            </h3>
            <div className="divide-y divide-border-structural border border-border-structural bg-canvas">
              {MOTION_TOKEN_SUMMARY.map((item) => (
                <div
                  key={item.token}
                  className="flex flex-wrap items-baseline justify-between gap-2 px-3 py-2 font-mono text-[11px]"
                >
                  <span className="text-fg-primary">{item.token}</span>
                  <span className="text-accent-syntax">{item.value}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="flex items-center justify-between border-t border-border-structural px-6 py-3 font-mono text-[11px] text-fg-muted">
          <span>Static-first · WCAG 2.2 AA</span>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer uppercase text-accent-syntax transition-colors hover:text-fg-primary"
          >
            [ CLOSE ]
          </button>
        </div>
      </div>
    </ModalDialog>
  );
}
