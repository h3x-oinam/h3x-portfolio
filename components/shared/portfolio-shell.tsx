'use client';

import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { PROJECTS } from '@/lib/portfolio-data';
import { getProjectById } from '@/lib/portfolio-utils';
import { SITE_CONFIG } from '@/lib/site-config';
import { copyTextToClipboard } from '@/lib/clipboard';
import { useTimeout } from '@/hooks/use-timeout';
import { PrimaryNav } from '@/components/navigation/primary-nav';
import { WorkspaceIndex } from '@/components/workspace/workspace-index';
import { ManifestFooter } from '@/components/footer/manifest-footer';
import { CommandPalette } from '@/components/dialogs/command-palette';
import { ProjectModal } from '@/components/dialogs/project-modal';
import { ComingSoonModal } from '@/components/dialogs/coming-soon-modal';
import { ChangelogModal } from '@/components/dialogs/changelog-modal';
import { SoundProvider, useSound } from './sound-provider';

type ActiveDialog =
  | null
  | { type: 'palette' }
  | { type: 'project'; projectId: string }
  | {
      type: 'placeholder';
      label: string;
      title: string;
      detail: string;
    }
  | { type: 'changelog' };

interface PortfolioShellProps {
  heroIdentity: ReactNode;
}

function PortfolioShellInner({ heroIdentity }: PortfolioShellProps) {
  const { triggerSound } = useSound();
  const [activeDialog, setActiveDialog] = useState<ActiveDialog>(null);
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

  const openProject = useCallback((projectId: string) => {
    setActiveDialog({ type: 'project', projectId });
  }, []);

  const openPlaceholder = useCallback(
    (payload: { title: string; label: string; detail: string }) => {
      setActiveDialog({ type: 'placeholder', ...payload });
    },
    []
  );

  const openChangelog = useCallback(() => {
    setActiveDialog({ type: 'changelog' });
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

  const activeProject =
    activeDialog?.type === 'project'
      ? (getProjectById(PROJECTS, activeDialog.projectId) ?? null)
      : null;

  return (
    <>
      <div className="relative z-10 flex w-full max-w-[58ch] flex-col gap-8 md:gap-10">
        {heroIdentity}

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
          onSelectProject={openProject}
          onOpenPlaceholder={openPlaceholder}
        />

        <ManifestFooter
          onOpenPalette={openPalette}
          onOpenChangelog={openChangelog}
        />
      </div>

      <CommandPalette
        open={activeDialog?.type === 'palette'}
        onClose={closeDialog}
        onSelectProject={openProject}
        onOpenPlaceholder={openPlaceholder}
        onOpenChangelog={openChangelog}
        onCopyEmail={handleCopyEmailFromPalette}
      />

      <ProjectModal project={activeProject} onClose={closeDialog} />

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
    </>
  );
}

export function PortfolioShell({ heroIdentity }: PortfolioShellProps) {
  return (
    <MotionConfig reducedMotion="user">
      <SoundProvider>
        <PortfolioShellInner heroIdentity={heroIdentity} />
      </SoundProvider>
    </MotionConfig>
  );
}
