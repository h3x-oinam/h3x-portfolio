'use client';

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PROJECTS } from '@/lib/portfolio-data';
import { getProjectById } from '@/lib/portfolio-utils';
import { SITE_CONFIG } from '@/lib/site-config';
import { copyTextToClipboard } from '@/lib/clipboard';
import { useTimeout } from '@/hooks/use-timeout';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';
import { CodeBackdrop } from '@/components/identity/code-backdrop';
import { HeroEntrance } from '@/components/motion/hero-entrance';
import { PrimaryNav } from '@/components/navigation/primary-nav';
import { WorkspaceIndex } from '@/components/workspace/workspace-index';
import { ManifestFooter } from '@/components/footer/manifest-footer';
import { CommandPalette } from '@/components/dialogs/command-palette';
import { ComingSoonModal } from '@/components/dialogs/coming-soon-modal';
import { ChangelogModal } from '@/components/dialogs/changelog-modal';
import { InspectModal } from '@/components/dialogs/inspect-modal';
import { SoundProvider, useSound } from './sound-provider';

type ActiveDialog =
  | null
  | { type: 'palette' }
  | {
      type: 'placeholder';
      label: string;
      title: string;
      detail: string;
    }
  | { type: 'changelog' }
  | { type: 'inspect' };

function PortfolioShellInner() {
  const { triggerSound } = useSound();
  const reducedMotion = useReducedMotionSafe();
  const [activeDialog, setActiveDialog] = useState<ActiveDialog>(null);
  const [activePreviewId, setActivePreviewId] = useState<string | null>(null);
  const [paletteCopyStatus, setPaletteCopyStatus] = useState<
    'idle' | 'copied' | 'failed'
  >('idle');
  const toastTimer = useTimeout();

  const closeDialog = useCallback(() => {
    setActiveDialog(null);
  }, []);

  const openPalette = useCallback(() => {
    setActiveDialog({ type: 'palette' });
  }, []);

  // Experiments live inline — selecting from Command Palette focuses the card instead of opening a dialog
  const focusProjectCard = useCallback(
    (projectId: string) => {
      setActiveDialog(null);
      setActivePreviewId(projectId);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(`experiment-card-${projectId}`);
        if (el) {
          el.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'center',
          });
          el.focus({ preventScroll: true });
        }
      });
    },
    [reducedMotion]
  );

  const openPlaceholder = useCallback(
    (payload: { title: string; label: string; detail: string }) => {
      setActiveDialog({ type: 'placeholder', ...payload });
    },
    []
  );

  const openChangelog = useCallback(() => {
    setActiveDialog({ type: 'changelog' });
  }, []);

  const openInspect = useCallback(() => {
    setActiveDialog({ type: 'inspect' });
  }, []);

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setActiveDialog((prev) =>
          prev?.type === 'palette' ? null : { type: 'palette' }
        );
      }
    };

    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const handleCopyEmailFromPalette = useCallback(async () => {
    if (SITE_CONFIG.email.status !== 'available') return;
    const ok = await copyTextToClipboard(SITE_CONFIG.email.address);
    if (ok) {
      triggerSound('confirm');
      setPaletteCopyStatus('copied');
      toastTimer.schedule(() => setPaletteCopyStatus('idle'), 2600);
    } else {
      triggerSound('toggle');
      setPaletteCopyStatus('failed');
      toastTimer.schedule(() => setPaletteCopyStatus('idle'), 4500);
    }
  }, [toastTimer, triggerSound]);

  const previewProject = activePreviewId
    ? (getProjectById(PROJECTS, activePreviewId) ?? null)
    : null;

  return (
    <div className="relative mx-auto min-h-dvh w-full max-w-[1440px]">
      <CodeBackdrop activeProject={previewProject} />

      <main className="relative z-10 w-full px-4 py-7 min-[380px]:px-6 sm:py-10 md:pl-[9vw] md:pr-8 lg:py-9 lg:pl-[7vw] xl:py-14 xl:pl-[9vw] 2xl:pl-[10vw]">
        <div className="relative z-10 flex w-full max-w-[58ch] flex-col gap-6 md:gap-7 lg:gap-6 xl:gap-8">
          <HeroEntrance isDialogOpen={activeDialog !== null} />

          <section aria-label="Primary actions">
            <PrimaryNav
              onOpenPalette={openPalette}
              onOpenPlaceholder={openPlaceholder}
            />
            {paletteCopyStatus !== 'idle' ? (
              <div aria-live="polite" className="mt-1">
                {paletteCopyStatus === 'copied' ? (
                  <p
                    role="status"
                    className="font-mono text-[11px] tracking-[0.04em] text-[#A6B8A0]"
                  >
                    ✓ Email copied from index ({SITE_CONFIG.email.address})
                  </p>
                ) : (
                  <p
                    role="alert"
                    className="font-mono text-[11px] tracking-[0.04em] text-[#D4D4D8]"
                  >
                    Clipboard unavailable. Copy manually:{' '}
                    {SITE_CONFIG.email.address}
                  </p>
                )}
              </div>
            ) : null}
          </section>

          <WorkspaceIndex
            activePreviewId={activePreviewId}
            onPreviewChange={setActivePreviewId}
            onFocusProject={focusProjectCard}
            onOpenPlaceholder={openPlaceholder}
          />

          <ManifestFooter
            onOpenPalette={openPalette}
            onOpenChangelog={openChangelog}
          />
        </div>
      </main>

      <CommandPalette
        open={activeDialog?.type === 'palette'}
        onClose={closeDialog}
        onSelectProject={focusProjectCard}
        onOpenPlaceholder={openPlaceholder}
        onOpenChangelog={openChangelog}
        onOpenInspect={openInspect}
        onCopyEmail={handleCopyEmailFromPalette}
      />

      <ComingSoonModal
        open={activeDialog?.type === 'placeholder'}
        label={
          activeDialog?.type === 'placeholder'
            ? activeDialog.label
            : '// INITIALIZATION PENDING'
        }
        title={activeDialog?.type === 'placeholder' ? activeDialog.title : ''}
        detail={activeDialog?.type === 'placeholder' ? activeDialog.detail : ''}
        onClose={closeDialog}
      />

      <ChangelogModal
        open={activeDialog?.type === 'changelog'}
        onClose={closeDialog}
      />

      <InspectModal
        open={activeDialog?.type === 'inspect'}
        onClose={closeDialog}
      />
    </div>
  );
}

export function PortfolioShell() {
  return (
    <MotionConfig reducedMotion="user">
      <SoundProvider>
        <PortfolioShellInner />
      </SoundProvider>
    </MotionConfig>
  );
}
