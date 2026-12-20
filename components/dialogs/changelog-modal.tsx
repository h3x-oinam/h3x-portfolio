'use client';

import { X } from '@phosphor-icons/react';
import { SITE_CONFIG } from '@/lib/site-config';
import { ModalDialog } from './modal-dialog';

interface ChangelogModalProps {
  open: boolean;
  onClose: () => void;
}

export function ChangelogModal({ open, onClose }: ChangelogModalProps) {
  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      ariaLabelledBy="changelog-title"
      className="max-w-[54ch]"
    >
      <div className="flex max-h-[84dvh] flex-col overflow-hidden">
        <div className="flex items-start justify-between gap-4 border-b border-border-structural px-6 py-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-syntax">
              {'// RELEASE LOG'}
            </p>
            <h2
              id="changelog-title"
              className="mt-1 font-mono text-[20px] font-medium tracking-[-0.02em] text-fg-primary"
            >
              Changelog
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close changelog dialog"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-border-structural text-fg-muted transition-colors hover:border-accent-syntax hover:text-fg-primary"
          >
            <X size={14} weight="light" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          {SITE_CONFIG.changelog.map((release) => (
            <article
              key={release.version}
              className="border-b border-border-structural pb-5 last:border-b-0 last:pb-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[12px]">
                <span className="text-accent-syntax">v{release.version}</span>
                <span className="text-fg-muted">{release.date}</span>
              </div>
              <p className="mt-2 font-sans text-[14.5px] font-medium text-fg-primary">
                {release.summary}
              </p>
              <ul className="mt-2.5 space-y-1.5 font-sans text-[13.5px] leading-[1.6] text-fg-secondary">
                {release.highlights.map((item) => (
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
            </article>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-border-structural px-6 py-3 font-mono text-[11px] text-fg-muted">
          <span>
            {SITE_CONFIG.buildDate
              ? `Built: ${SITE_CONFIG.buildDate}`
              : 'Local workspace'}
          </span>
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
