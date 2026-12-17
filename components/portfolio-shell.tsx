'use client';

import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import {
  PROFILE,
  PROJECTS,
  SOCIAL_LINKS,
  type PortfolioProject,
} from '@/lib/portfolio-data';
import { getVisibleProjects } from '@/lib/portfolio-utils';
import { AmaModal } from './ama-modal';
import { CloudedLeopardSticker } from './clouded-leopard-sticker';
import { CommandPalette } from './command-palette';
import { ContactToggle } from './contact-toggle';
import { FloatingBirdLink } from './floating-bird-link';
import { KineticProjectRow } from './kinetic-project-row';
import { ProjectPreviewModal } from './project-preview-modal';
import { SignatureSvg } from './signature-svg';
import { SoundProvider, useSound } from './sound-provider';
import { TelemetryFooter } from './telemetry-footer';

interface PortfolioShellProps {
  headerIdentity: React.ReactNode;
}

function PortfolioShellInner({ headerIdentity }: PortfolioShellProps) {
  const { triggerSound } = useSound();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [amaOpen, setAmaOpen] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const [emailToast, setEmailToast] = useState(false);

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const handleCopyEmailFromPalette = useCallback(async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      }
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
    triggerSound('confirm');
    setEmailToast(true);
    window.setTimeout(() => setEmailToast(false), 2000);
  }, [triggerSound]);

  const visibleProjects = getVisibleProjects(PROJECTS, showAllProjects);
  const primaryFollowHref =
    SOCIAL_LINKS[0]?.href ?? 'https://x.com/misteroinam';

  return (
    <>
      <main className="flex min-h-dvh w-full flex-col items-start overflow-y-auto px-6 md:pl-[12vw] md:pr-6 lg:pl-[16vw] ultrawide:h-dvh ultrawide:min-h-0 ultrawide:items-center ultrawide:justify-center ultrawide:overflow-hidden ultrawide:pl-6 ultrawide:pr-6">
        <div className="flex w-full max-w-[56ch] flex-col gap-9 pt-10 pb-16 md:gap-11 md:pt-14 md:pb-20 ultrawide:h-full ultrawide:max-h-[780px] ultrawide:justify-between ultrawide:gap-0 ultrawide:py-10">
          {/* Section 1: Header Identity + Clouded Leopard Mascot Sticker */}
          <header className="flex items-start justify-between gap-3 sm:gap-4">
            {headerIdentity}
            <CloudedLeopardSticker />
          </header>

          {/* Section 2: Editorial Bio + Inline Navigation & Signature */}
          <section aria-label="Introduction and navigation">
            <p className="font-sans text-[14.5px] leading-[1.65] text-[#D4D4D8] sm:text-[15px]">
              Crafting{' '}
              <button
                type="button"
                onClick={() => {
                  triggerSound('tick');
                  setPaletteOpen(true);
                }}
                className="cursor-pointer underline decoration-white/35 underline-offset-4 transition-colors hover:text-[#F4F4F5] hover:decoration-white"
              >
                web &amp; mobile interfaces
              </button>
              ,{' '}
              <button
                type="button"
                onClick={() => {
                  triggerSound('pop');
                  setSelectedProject(PROJECTS[3]);
                }}
                className="cursor-pointer underline decoration-white/35 underline-offset-4 transition-colors hover:text-[#F4F4F5] hover:decoration-white"
              >
                prototypes
              </button>
              , and playful experiments with{' '}
              <button
                type="button"
                onClick={() => {
                  triggerSound('tick');
                  setAmaOpen(true);
                }}
                className="cursor-pointer underline decoration-white/35 underline-offset-4 transition-colors hover:text-[#F4F4F5] hover:decoration-white"
              >
                AI tools
              </button>
              —turning complex ideas into fast, tactile products on{' '}
              <a
                href="https://vercel.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/35 underline-offset-4 transition-colors hover:text-[#F4F4F5] hover:decoration-white"
              >
                Vercel
              </a>
              .
            </p>

            {/* Action Bar + Signature Row */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <nav
                aria-label="Primary actions"
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1"
              >
                <button
                  type="button"
                  onClick={() => {
                    triggerSound('tick');
                    setPaletteOpen(true);
                  }}
                  aria-label="Open index command palette"
                  className="inline-flex min-h-[44px] sm:min-h-0 cursor-pointer items-center font-mono text-[12px] sm:text-[12.5px] uppercase tracking-[0.08em] text-[#A1A1AA] underline decoration-transparent underline-offset-4 transition-colors hover:text-[#F4F4F5] hover:decoration-[#F4F4F5]/40 focus-visible:text-[#F4F4F5]"
                >
                  INDEX
                </button>

                <span
                  aria-hidden="true"
                  className="select-none font-mono text-[11px] text-[#52525B]"
                >
                  ·
                </span>

                <ContactToggle email={PROFILE.email} />

                <span
                  aria-hidden="true"
                  className="select-none font-mono text-[11px] text-[#52525B]"
                >
                  ·
                </span>

                <button
                  type="button"
                  onClick={() => {
                    triggerSound('tick');
                    setAmaOpen(true);
                  }}
                  className="inline-flex min-h-[44px] sm:min-h-0 cursor-pointer items-center font-mono text-[12px] sm:text-[12.5px] uppercase tracking-[0.08em] text-[#A1A1AA] underline decoration-transparent underline-offset-4 transition-colors hover:text-[#F4F4F5] hover:decoration-[#F4F4F5]/40 focus-visible:text-[#F4F4F5]"
                >
                  AMA
                </button>

                <span
                  aria-hidden="true"
                  className="select-none font-mono text-[11px] text-[#52525B]"
                >
                  ·
                </span>

                <FloatingBirdLink href={primaryFollowHref} />
              </nav>

              <div className="flex items-center justify-start sm:justify-end">
                <SignatureSvg />
              </div>
            </div>
          </section>

          {/* Section 3: Projects Index (LATEST) */}
          <section
            aria-labelledby="latest-projects-heading"
            className="ultrawide:min-h-0"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2
                id="latest-projects-heading"
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]"
              >
                {showAllProjects
                  ? `ALL EXPERIMENTS (${PROJECTS.length})`
                  : 'LATEST'}
              </h2>
              {emailToast ? (
                <span
                  role="status"
                  className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#F4F4F5]"
                >
                  EMAIL COPIED ✓
                </span>
              ) : null}
            </div>

            <ul
              data-testid="projects-list"
              className={`space-y-0.5 ${
                showAllProjects
                  ? 'ultrawide:max-h-[245px] ultrawide:overflow-y-auto ultrawide:pr-1'
                  : ''
              }`}
            >
              {visibleProjects.map((project) => (
                <KineticProjectRow
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                />
              ))}
            </ul>

            <div className="mt-3">
              <button
                type="button"
                onClick={() => {
                  triggerSound('tick');
                  setShowAllProjects((prev) => !prev);
                }}
                aria-expanded={showAllProjects}
                className="group inline-flex min-h-[44px] sm:min-h-0 cursor-pointer items-center gap-1 font-mono text-[11.5px] uppercase tracking-[0.1em] text-[#A1A1AA] transition-colors hover:text-[#F4F4F5] focus-visible:text-[#F4F4F5]"
              >
                <span>{showAllProjects ? 'SHOW LATEST' : 'VIEW ALL'}</span>
                <ArrowUpRight
                  size={13}
                  weight="light"
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </section>

          {/* Section 4: Technical Telemetry Footer */}
          <TelemetryFooter />
        </div>
      </main>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        projects={PROJECTS}
        showAllProjects={showAllProjects}
        onToggleShowAllProjects={() => setShowAllProjects((prev) => !prev)}
        onSelectProject={setSelectedProject}
        onOpenAma={() => setAmaOpen(true)}
        onCopyEmail={handleCopyEmailFromPalette}
      />

      <ProjectPreviewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <AmaModal open={amaOpen} onClose={() => setAmaOpen(false)} />
    </>
  );
}

export function PortfolioShell({ headerIdentity }: PortfolioShellProps) {
  return (
    <SoundProvider>
      <PortfolioShellInner headerIdentity={headerIdentity} />
    </SoundProvider>
  );
}
