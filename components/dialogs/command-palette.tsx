'use client';

import { X } from '@phosphor-icons/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSound } from '@/components/shared/sound-provider';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';
import { PROJECTS, WORKSPACE_DIRECTORIES } from '@/lib/portfolio-data';
import {
  type CommandItem,
  filterCommandItems,
  getVisibleDirectories,
  isProjectCardVisible,
} from '@/lib/portfolio-utils';
import { SITE_CONFIG } from '@/lib/site-config';
import { ModalDialog } from './modal-dialog';

interface PaletteActionItem extends CommandItem {
  onRun: () => void;
  compactHint?: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
  onOpenPlaceholder: (payload: {
    title: string;
    label: string;
    detail: string;
  }) => void;
  onOpenChangelog: () => void;
  onOpenInspect: () => void;
  onCopyEmail: () => void;
}

export function CommandPalette(props: CommandPaletteProps) {
  return (
    <ModalDialog
      open={props.open}
      onClose={props.onClose}
      ariaLabel="Workspace index and command palette"
      className="max-w-[50ch]"
    >
      {props.open ? <CommandPaletteBody {...props} /> : null}
    </ModalDialog>
  );
}

function CommandPaletteBody({
  onClose,
  onSelectProject,
  onOpenPlaceholder,
  onOpenChangelog,
  onOpenInspect,
  onCopyEmail,
}: CommandPaletteProps) {
  const { soundEnabled, toggleSound, triggerSound } = useSound();
  const reducedMotion = useReducedMotionSafe();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const selectionSourceRef = useRef<'keyboard' | 'pointer'>('keyboard');
  const lastPointerPosRef = useRef<{ x: number; y: number } | null>(null);

  // State resets cleanly on close because CommandPaletteBody unmounts when closed.
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const finePointer =
        typeof window.matchMedia !== 'function' ||
        window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (finePointer) {
        inputRef.current?.focus();
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const allItems = useMemo<PaletteActionItem[]>(() => {
    const experimentsDir = WORKSPACE_DIRECTORIES.find(
      (dir) => dir.id === 'experiments'
    );
    const experimentsAvailable = experimentsDir?.status === 'available';

    const projectItems: PaletteActionItem[] =
      experimentsDir?.status === 'hidden'
        ? []
        : PROJECTS.filter(
            (project) => project.publicationStatus !== 'hidden'
          ).map((project) => {
            const cardAvailable =
              experimentsAvailable && isProjectCardVisible(project);
            return {
              id: `project-${project.id}`,
              label: project.title,
              group: 'EXPERIMENTS',
              hint: cardAvailable
                ? `${project.category} · ${project.year}`
                : 'COMING SOON',
              compactHint: cardAvailable ? project.year : 'soon',
              keywords: [
                project.category,
                project.year,
                project.slug,
                ...project.stack,
              ],
              onRun: () => {
                if (cardAvailable) {
                  onSelectProject(project.id);
                } else {
                  onOpenPlaceholder({
                    title: project.title,
                    label: '// INITIALIZATION PENDING',
                    detail: `${project.description} This concept is not available yet.`,
                  });
                }
              },
            };
          });

    const workspaceItems: PaletteActionItem[] = getVisibleDirectories(
      WORKSPACE_DIRECTORIES
    )
      .filter((dir) => dir.id !== 'experiments')
      .map((dir) => ({
        id: `workspace-${dir.id}`,
        label: dir.path,
        group: 'WORKSPACE',
        hint: dir.status === 'available' ? 'AVAILABLE' : 'COMING SOON',
        compactHint: dir.status === 'available' ? 'open' : 'soon',
        keywords: [dir.label, dir.summary, dir.path],
        onRun: () => {
          if (dir.status === 'available') {
            onClose();
            window.requestAnimationFrame(() => {
              document
                .getElementById(`workspace-dir-${dir.id}`)
                ?.scrollIntoView({
                  behavior: reducedMotion ? 'auto' : 'smooth',
                  block: 'start',
                });
            });
          } else {
            onOpenPlaceholder({
              title: dir.path,
              label: '// INITIALIZATION PENDING',
              detail: dir.placeholderDetail,
            });
          }
        },
      }));

    const emailItem: PaletteActionItem[] =
      SITE_CONFIG.email.status === 'hidden'
        ? []
        : [
            {
              id: 'action-copy-email',
              label: 'COPY EMAIL ADDRESS',
              group: 'ACTIONS',
              hint:
                SITE_CONFIG.email.status === 'available'
                  ? SITE_CONFIG.email.address
                  : 'COMING SOON',
              compactHint:
                SITE_CONFIG.email.status === 'available' ? 'copy' : 'soon',
              keywords: ['email', 'contact', 'mail', 'copy'],
              onRun: () => {
                if (SITE_CONFIG.email.status === 'available') {
                  onClose();
                  onCopyEmail();
                } else {
                  onOpenPlaceholder({
                    title: 'Email',
                    label: '// INITIALIZATION PENDING',
                    detail: 'Direct email contact is not available yet.',
                  });
                }
              },
            },
          ];

    const actionItems: PaletteActionItem[] = [
      ...emailItem,
      {
        id: 'action-inspect',
        label: 'INSPECT WORKSPACE',
        group: 'ACTIONS',
        hint: 'STACK & TOKENS',
        compactHint: 'tokens',
        keywords: ['inspect', 'architecture', 'tokens', 'motion', 'stack'],
        onRun: () => {
          onOpenInspect();
        },
      },
      {
        id: 'action-changelog',
        label: 'VIEW CHANGELOG',
        group: 'ACTIONS',
        hint: `v${SITE_CONFIG.changelog[0]?.version ?? '0.6.0'}`,
        compactHint: `v${SITE_CONFIG.changelog[0]?.version ?? '0.6.0'}`,
        keywords: ['changelog', 'history', 'releases', 'updates'],
        onRun: () => {
          onOpenChangelog();
        },
      },
      {
        id: 'action-toggle-sound',
        label: soundEnabled ? 'MUTE SOUND EFFECTS' : 'ENABLE SOUND EFFECTS',
        group: 'ACTIONS',
        hint: soundEnabled ? 'ON' : 'MUTED',
        compactHint: soundEnabled ? 'on' : 'off',
        keywords: ['sound', 'audio', 'mute', 'sfx'],
        onRun: () => {
          toggleSound();
          onClose();
        },
      },
    ];

    const githubChannelItems: PaletteActionItem[] =
      SITE_CONFIG.github.status === 'hidden'
        ? []
        : [
            {
              id: 'channel-github',
              label: SITE_CONFIG.github.label,
              group: 'CHANNELS',
              hint:
                SITE_CONFIG.github.status === 'available'
                  ? SITE_CONFIG.github.handle
                  : 'COMING SOON',
              compactHint:
                SITE_CONFIG.github.status === 'available'
                  ? SITE_CONFIG.github.handle
                  : 'soon',
              keywords: ['social', 'profile', 'github', 'code', 'h3x-oinam'],
              onRun: () => {
                if (
                  SITE_CONFIG.github.status === 'available' &&
                  SITE_CONFIG.github.href
                ) {
                  onClose();
                  window.open(
                    SITE_CONFIG.github.href,
                    '_blank',
                    'noopener,noreferrer'
                  );
                } else {
                  onOpenPlaceholder({
                    title: 'GitHub',
                    label: '// INITIALIZATION PENDING',
                    detail: 'This profile is not available yet.',
                  });
                }
              },
            },
          ];

    const channelItems: PaletteActionItem[] = [
      ...githubChannelItems,
      ...SITE_CONFIG.channels
        .filter((ch) => ch.status !== 'hidden')
        .map(
          (ch): PaletteActionItem => ({
            id: `channel-${ch.id}`,
            label: ch.label,
            group: 'CHANNELS',
            hint:
              ch.status === 'available' && ch.handle
                ? ch.handle
                : 'COMING SOON',
            compactHint:
              ch.status === 'available' && ch.handle ? ch.handle : 'soon',
            keywords: ['social', 'profile', ch.id, ch.label],
            onRun: () => {
              if (ch.status === 'available' && ch.href) {
                onClose();
                window.open(ch.href, '_blank', 'noopener,noreferrer');
              } else {
                onOpenPlaceholder({
                  title: ch.placeholderTitle,
                  label: '// INITIALIZATION PENDING',
                  detail: ch.placeholderDetail,
                });
              }
            },
          })
        ),
    ];

    return [
      ...projectItems,
      ...workspaceItems,
      ...actionItems,
      ...channelItems,
    ];
  }, [
    soundEnabled,
    onClose,
    onSelectProject,
    onOpenPlaceholder,
    onOpenChangelog,
    onOpenInspect,
    onCopyEmail,
    toggleSound,
    reducedMotion,
  ]);

  const filteredItems = useMemo(
    () => filterCommandItems(allItems, query),
    [allItems, query]
  );

  const activeIndex =
    filteredItems.length > 0
      ? Math.min(selectedIndex, filteredItems.length - 1)
      : 0;
  const activeItem = filteredItems[activeIndex] ?? null;
  const activeItemId = activeItem?.id ?? null;

  // Scroll only on keyboard navigation so hovering a partially visible row never jumps the list.
  useEffect(() => {
    if (!activeItemId || selectionSourceRef.current !== 'keyboard') return;
    optionRefs.current.get(activeItemId)?.scrollIntoView({
      block: 'nearest',
    });
  }, [activeItemId]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    const inInput = target === inputRef.current;
    const inListbox = Boolean(target && listboxRef.current?.contains(target));

    if (event.key === 'ArrowDown' && (inInput || inListbox)) {
      event.preventDefault();
      if (!filteredItems.length) return;
      selectionSourceRef.current = 'keyboard';
      const nextIdx = (activeIndex + 1) % filteredItems.length;
      setSelectedIndex(nextIdx);
      triggerSound('tick');
      if (inListbox) {
        const nextItem = filteredItems[nextIdx];
        if (nextItem) optionRefs.current.get(nextItem.id)?.focus();
      }
      return;
    }
    if (event.key === 'ArrowUp' && (inInput || inListbox)) {
      event.preventDefault();
      if (!filteredItems.length) return;
      selectionSourceRef.current = 'keyboard';
      const nextIdx =
        (activeIndex - 1 + filteredItems.length) % filteredItems.length;
      setSelectedIndex(nextIdx);
      triggerSound('tick');
      if (inListbox) {
        const nextItem = filteredItems[nextIdx];
        if (nextItem) optionRefs.current.get(nextItem.id)?.focus();
      }
      return;
    }
    if (event.key === 'Enter' && inInput && activeItem) {
      event.preventDefault();
      triggerSound('pop');
      activeItem.onRun();
    }
  };

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: delegates keyboard navigation across combobox and listbox options
    <div onKeyDown={handleKeyDown} className="flex flex-col">
      <div className="flex items-center gap-2.5 border-border-structural border-b px-4 py-3">
        <span
          aria-hidden="true"
          className="shrink-0 font-mono text-[13px] text-accent-syntax"
        >
          $
        </span>
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={filteredItems.length > 0}
          aria-controls="command-palette-listbox"
          aria-autocomplete="list"
          aria-activedescendant={
            activeItem ? `palette-option-${activeItem.id}` : undefined
          }
          value={query}
          onChange={(e) => {
            selectionSourceRef.current = 'keyboard';
            setQuery(e.target.value);
            setSelectedIndex(0);
          }}
          placeholder="Filter index..."
          aria-label="Filter workspace, experiments, and actions"
          className="w-full min-w-0 bg-transparent font-mono text-[13px] text-fg-primary placeholder-fg-muted focus:outline-none"
        />
        <span
          aria-live="polite"
          className="shrink-0 font-mono text-[11px] text-fg-muted tabular-nums"
        >
          {filteredItems.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close command palette"
          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-border-structural text-fg-muted transition-colors hover:border-accent-syntax hover:text-fg-primary"
        >
          <X size={14} weight="light" aria-hidden="true" />
        </button>
      </div>

      <div className="max-h-[78dvh] overflow-y-auto px-2 py-1.5 sm:max-h-[76dvh]">
        {filteredItems.length === 0 ? (
          <p className="px-3 py-8 text-center font-mono text-[12px] tracking-[0.04em] text-fg-muted">
            No matches for &ldquo;{query.trim()}&rdquo;.
          </p>
        ) : (
          <div
            ref={listboxRef}
            id="command-palette-listbox"
            role="listbox"
            aria-label="Command palette results"
            className="space-y-px"
          >
            {filteredItems.map((item, idx) => {
              const isSelected = idx === activeIndex;
              const prevGroup = idx > 0 ? filteredItems[idx - 1].group : null;
              const showGroupHeader = item.group !== prevGroup;

              return (
                <div key={item.id} role="presentation">
                  {showGroupHeader ? (
                    <div
                      className={`px-2.5 pb-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-muted ${
                        idx > 0
                          ? 'mt-1 border-border-structural/60 border-t pt-1.5'
                          : 'pt-0.5'
                      }`}
                    >
                      {item.group}
                    </div>
                  ) : null}
                  <button
                    ref={(node) => {
                      if (node) {
                        optionRefs.current.set(item.id, node);
                      } else {
                        optionRefs.current.delete(item.id);
                      }
                    }}
                    id={`palette-option-${item.id}`}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onFocus={() => {
                      selectionSourceRef.current = 'keyboard';
                      setSelectedIndex(idx);
                    }}
                    onMouseEnter={(e) => {
                      const prev = lastPointerPosRef.current;
                      if (!prev) {
                        lastPointerPosRef.current = {
                          x: e.clientX,
                          y: e.clientY,
                        };
                        return;
                      }
                      if (
                        Math.hypot(e.clientX - prev.x, e.clientY - prev.y) < 2
                      ) {
                        return;
                      }
                      lastPointerPosRef.current = {
                        x: e.clientX,
                        y: e.clientY,
                      };
                      selectionSourceRef.current = 'pointer';
                      setSelectedIndex(idx);
                    }}
                    onClick={() => {
                      triggerSound('pop');
                      item.onRun();
                    }}
                    className={`flex min-h-[36px] w-full cursor-pointer items-center justify-between gap-3 px-2.5 py-1 text-left transition-colors sm:min-h-[32px] ${
                      isSelected
                        ? 'bg-canvas text-fg-primary shadow-[inset_2px_0_0_0_var(--color-accent-syntax)]'
                        : 'text-fg-secondary hover:bg-canvas/60 hover:text-fg-primary'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`w-3 shrink-0 font-mono text-[11px] ${
                          isSelected ? 'text-accent-syntax' : 'text-fg-muted/50'
                        }`}
                      >
                        {isSelected ? '>' : '·'}
                      </span>
                      <span className="truncate font-mono text-[12px] tracking-[0.04em]">
                        {item.label}
                      </span>
                    </span>
                    {item.hint ? (
                      <>
                        <span className="shrink-0 font-mono text-[10.5px] tracking-[0.04em] text-fg-muted sm:hidden">
                          {item.compactHint ?? item.hint}
                        </span>
                        <span className="hidden shrink-0 font-mono text-[11px] tracking-[0.04em] text-fg-muted sm:inline">
                          {item.hint}
                        </span>
                      </>
                    ) : null}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="hidden items-center justify-between border-border-structural border-t px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted sm:flex">
        <span>↑↓ navigate · ↵ select</span>
        <span>esc close</span>
      </div>
    </div>
  );
}
