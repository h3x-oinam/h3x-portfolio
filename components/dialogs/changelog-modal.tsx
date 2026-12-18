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
        <div className="flex items-start justify-between gap-4 border-b border-[#27272A] px-6 py-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A6B8A0]">
              {'// RELEASE LOG'}
            </p>
            <h1
              id="changelog-title"
              className="mt-1 font-serif text-[24px] font-normal text-[#F4F4F5]"
            >
              Changelog
            </h1>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close changelog dialog"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-[#27272A] text-[#A1A1AA] transition-colors hover:border-[#A6B8A0] hover:text-[#F4F4F5]"
          >
            <X size={14} weight="light" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          {SITE_CONFIG.changelog.map((release) => (
            <article
              key={release.version}
              className="border-b border-[#27272A] pb-5 last:border-b-0 last:pb-0"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-[12px]">
                <span className="text-[#A6B8A0]">v{release.version}</span>
                <span className="text-[#A1A1AA]">{release.date}</span>
              </div>
              <p className="mt-2 font-sans text-[14.5px] font-medium text-[#F4F4F5]">
                {release.summary}
              </p>
              <ul className="mt-2.5 space-y-1.5 font-sans text-[13.5px] leading-[1.6] text-[#D4D4D8]">
                {release.highlights.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span
                      aria-hidden="true"
                      className="font-mono text-[#A6B8A0]"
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

        <div className="flex items-center justify-between border-t border-[#27272A] px-6 py-3 font-mono text-[11px] text-[#A1A1AA]">
          <span>
            {SITE_CONFIG.buildDate
              ? `Built: ${SITE_CONFIG.buildDate}`
              : 'Local workspace'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer text-[#A6B8A0] transition-colors hover:text-[#F4F4F5]"
          >
            [ Close ]
          </button>
        </div>
      </div>
    </ModalDialog>
  );
}
