'use client';

import { MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChangelogModal } from '@/components/dialogs/changelog-modal';
import { ComingSoonModal } from '@/components/dialogs/coming-soon-modal';
import { CommandPalette } from '@/components/dialogs/command-palette';
import { InspectModal } from '@/components/dialogs/inspect-modal';
import { ManifestFooter } from '@/components/footer/manifest-footer';
import { CodeBackdrop } from '@/components/identity/code-backdrop';
import { HeroEntrance } from '@/components/motion/hero-entrance';
import {
  type CopyState,
  PrimaryNav,
} from '@/components/navigation/primary-nav';
import { WorkspaceIndex } from '@/components/workspace/workspace-index';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';
import { useTimeout } from '@/hooks/use-timeout';
import { copyTextToClipboard } from '@/lib/clipboard';
import { PROJECTS } from '@/lib/portfolio-data';
import { getProjectById } from '@/lib/portfolio-utils';
import { SITE_CONFIG } from '@/lib/site-config';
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
  const [emailCopyStatus, setEmailCopyStatus] = useState<CopyState>('idle');
  const toastTimer = useTimeout();
  const focusRafRef = useRef<number | null>(null);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);
  const lockedPointerRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const trackPointer = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      lastPointerRef.current = { x: event.clientX, y: event.clientY };
    };
    window.addEventListener('pointermove', trackPointer, { passive: true });
    return () => {
      window.removeEventListener('pointermove', trackPointer);
      if (focusRafRef.current !== null) {
        window.cancelAnimationFrame(focusRafRef.current);
      }
    };
  }, []);

  const canApplyHover = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (event.pointerType === 'touch') return false;
      const locked = lockedPointerRef.current;
      if (!locked) return true;
      // Suppress synthetic pointerenter fired when smooth scroll moves another card under a stationary cursor.
      const moved =
        Math.hypot(event.clientX - locked.x, event.clientY - locked.y) > 4;
      if (!moved) return false;
      lockedPointerRef.current = null;
      return true;
    },
    []
  );

  const closeDialog = useCallback(() => {
    setActiveDialog(null);
  }, []);

  const openPalette = useCallback(() => {
    setActiveDialog({ type: 'palette' });
  }, []);

  // Experiments live inline: selecting from Command Palette focuses the card instead of opening a dialog
  const focusProjectCard = useCallback(
    (projectId: string) => {
      lockedPointerRef.current = lastPointerRef.current
        ? { ...lastPointerRef.current }
        : { x: -1, y: -1 };
      setActiveDialog(null);
      setActivePreviewId(projectId);
      if (focusRafRef.current !== null) {
        window.cancelAnimationFrame(focusRafRef.current);
      }
      focusRafRef.current = window.requestAnimationFrame(() => {
        focusRafRef.current = null;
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

  const handleCopyEmail = useCallback(async () => {
    if (SITE_CONFIG.email.status !== 'available') return;
    const ok = await copyTextToClipboard(SITE_CONFIG.email.address);
    if (ok) {
      triggerSound('confirm');
      setEmailCopyStatus('copied');
      toastTimer.schedule(() => setEmailCopyStatus('idle'), 2600);
    } else {
      triggerSound('toggle');
      setEmailCopyStatus('failed');
      toastTimer.schedule(() => setEmailCopyStatus('idle'), 4500);
    }
  }, [toastTimer, triggerSound]);

  const previewProject = activePreviewId
    ? (getProjectById(PROJECTS, activePreviewId) ?? null)
    : null;

  return (
    <div className="relative mx-auto min-h-dvh w-full max-w-[1440px]">
      <CodeBackdrop activeProject={previewProject} />

      <main className="relative z-10 w-full px-5 pt-9 pb-12 min-[380px]:px-6 sm:py-10 md:pl-[9vw] md:pr-8 lg:py-9 lg:pl-[7vw] xl:py-14 xl:pl-[9vw] 2xl:pl-[10vw]">
        <div className="relative z-10 flex w-full max-w-[58ch] flex-col gap-5 sm:gap-7 lg:gap-6 xl:gap-8">
          <HeroEntrance isDialogOpen={activeDialog !== null} />

          <section aria-label="Primary actions">
            <PrimaryNav
              emailCopyStatus={emailCopyStatus}
              onCopyEmail={handleCopyEmail}
              onOpenPalette={openPalette}
              onOpenPlaceholder={openPlaceholder}
            />
          </section>

          <WorkspaceIndex
            activePreviewId={activePreviewId}
            onPreviewChange={setActivePreviewId}
            onOpenPlaceholder={openPlaceholder}
            canApplyHover={canApplyHover}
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
        onCopyEmail={handleCopyEmail}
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
