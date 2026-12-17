'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ClockCounterClockwise,
  Code,
  EnvelopeSimple,
  FolderSimple,
  KeyReturn,
  MagnifyingGlass,
  Play,
  SpeakerHigh,
  SpeakerSlash,
  TerminalWindow,
  X,
} from '@phosphor-icons/react';
import { SITE_CONFIG } from '@/lib/site-config';
import {
  PROJECTS,
  WORKSPACE_DIRECTORIES,
} from '@/lib/portfolio-data';
import { filterCommandItems, type CommandItem } from '@/lib/portfolio-utils';
import { useSound } from '@/components/shared/sound-provider';
import { ModalDialog } from './modal-dialog';

interface PaletteActionItem extends CommandItem {
  onRun: () => void;
  icon:
    | 'demo'
    | 'pending'
    | 'folder'
    | 'email'
    | 'sound'
    | 'changelog'
    | 'inspect'
    | 'channel';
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

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onOpenPlaceholder,
  onOpenChangelog,
  onOpenInspect,
  onCopyEmail,
}: CommandPaletteProps) {
  const { soundEnabled, toggleSound, triggerSound } = useSound();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDismiss = () => {
    setQuery('');
    setSelectedIndex(0);
    onClose();
  };

  useEffect(() => {
    if (open) {
      const raf = window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(raf);
    }
  }, [open]);

  const allItems = useMemo<PaletteActionItem[]>(() => {
    const projectItems: PaletteActionItem[] = PROJECTS.filter(
      (project) => project.publicationStatus !== 'hidden'
    ).map((project) => ({
      id: `project-${project.id}`,
      label: project.title,
      group: 'EXPERIMENTS',
      hint:
        project.demoStatus === 'available'
          ? `${project.category} · ${project.year}`
          : 'COMING SOON',
      keywords: [
        project.category,
        project.year,
        project.slug,
        ...project.stack,
      ],
      icon: project.demoStatus === 'available' ? 'demo' : 'pending',
      onRun: () => {
        setQuery('');
        setSelectedIndex(0);
        onSelectProject(project.id);
      },
    }));

    const workspaceItems: PaletteActionItem[] = WORKSPACE_DIRECTORIES.filter(
      (dir) => dir.id !== 'experiments' && dir.status !== 'hidden'
    ).map((dir) => ({
      id: `workspace-${dir.id}`,
      label: dir.path,
      group: 'WORKSPACE',
      hint: dir.status === 'available' ? 'AVAILABLE' : 'COMING SOON',
      keywords: [dir.label, dir.summary, dir.path],
      icon: 'folder',
      onRun: () => {
        setQuery('');
        setSelectedIndex(0);
        onOpenPlaceholder({
          title: dir.path,
          label: '// INITIALIZATION PENDING',
          detail: dir.placeholderDetail,
        });
      },
    }));

    const actionItems: PaletteActionItem[] = [
      {
        id: 'action-copy-email',
        label: 'COPY EMAIL ADDRESS',
        group: 'ACTIONS',
        hint: SITE_CONFIG.email.address,
        keywords: ['email', 'contact', 'mail', 'copy'],
        icon: 'email',
        onRun: () => {
          setQuery('');
          setSelectedIndex(0);
          onClose();
          onCopyEmail();
        },
      },
      {
        id: 'action-inspect',
        label: 'INSPECT WORKSPACE',
        group: 'ACTIONS',
        hint: 'STACK & TOKENS',
        keywords: ['inspect', 'architecture', 'tokens', 'motion', 'stack'],
        icon: 'inspect',
        onRun: () => {
          setQuery('');
          setSelectedIndex(0);
          onOpenInspect();
        },
      },
      {
        id: 'action-changelog',
        label: 'VIEW CHANGELOG',
        group: 'ACTIONS',
        hint: `v${SITE_CONFIG.changelog[0]?.version ?? '0.2.0'}`,
        keywords: ['changelog', 'history', 'releases', 'updates'],
        icon: 'changelog',
        onRun: () => {
          setQuery('');
          setSelectedIndex(0);
          onOpenChangelog();
        },
      },
      {
        id: 'action-toggle-sound',
        label: soundEnabled ? 'MUTE SOUND EFFECTS' : 'ENABLE SOUND EFFECTS',
        group: 'ACTIONS',
        hint: soundEnabled ? 'ON' : 'MUTED',
        keywords: ['sound', 'audio', 'mute', 'sfx'],
        icon: 'sound',
        onRun: () => {
          toggleSound();
          setQuery('');
          setSelectedIndex(0);
          onClose();
        },
      },
    ];

    const channelItems: PaletteActionItem[] = [
      {
        id: 'channel-github',
        label: SITE_CONFIG.github.label,
        group: 'CHANNELS',
        hint: SITE_CONFIG.github.handle,
        keywords: ['social', 'profile', 'github', 'code', 'h3x-oinam'],
        icon: 'channel',
        onRun: () => {
          setQuery('');
          setSelectedIndex(0);
          onClose();
          window.open(SITE_CONFIG.github.href, '_blank', 'noopener,noreferrer');
        },
      },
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
            keywords: ['social', 'profile', ch.id, ch.label],
            icon: 'channel',
            onRun: () => {
              setQuery('');
              setSelectedIndex(0);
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

    return [...projectItems, ...workspaceItems, ...actionItems, ...channelItems];
  }, [
    soundEnabled,
    onClose,
    onSelectProject,
    onOpenPlaceholder,
    onOpenChangelog,
    onOpenInspect,
    onCopyEmail,
    toggleSound,
  ]);

  const filteredItems = useMemo(
    () => filterCommandItems(allItems, query),
    [allItems, query]
  );

  const activeIndex =
    filteredItems.length > 0
      ? Math.min(selectedIndex, filteredItems.length - 1)
      : 0;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSelectedIndex((prev) =>
        filteredItems.length ? (prev + 1) % filteredItems.length : 0
      );
      triggerSound('tick');
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSelectedIndex((prev) =>
        filteredItems.length
          ? (prev - 1 + filteredItems.length) % filteredItems.length
          : 0
      );
      triggerSound('tick');
      return;
    }
    if (event.key === 'Enter' && filteredItems[activeIndex]) {
      event.preventDefault();
      triggerSound('pop');
      filteredItems[activeIndex].onRun();
    }
  };

  const renderIcon = (icon: PaletteActionItem['icon']) => {
    switch (icon) {
      case 'demo':
        return <Play size={12} weight="fill" className="shrink-0" />;
      case 'pending':
        return <TerminalWindow size={14} weight="light" className="shrink-0" />;
      case 'folder':
        return <FolderSimple size={14} weight="light" className="shrink-0" />;
      case 'email':
        return <EnvelopeSimple size={14} weight="light" className="shrink-0" />;
      case 'changelog':
        return (
          <ClockCounterClockwise size={14} weight="light" className="shrink-0" />
        );
      case 'inspect':
        return <Code size={14} weight="light" className="shrink-0" />;
      case 'sound':
        return soundEnabled ? (
          <SpeakerHigh size={14} weight="light" className="shrink-0" />
        ) : (
          <SpeakerSlash size={14} weight="light" className="shrink-0" />
        );
      case 'channel':
        return <ArrowRight size={14} weight="light" className="shrink-0" />;
    }
  };

  return (
    <ModalDialog
      open={open}
      onClose={handleDismiss}
      ariaLabel="Workspace index and command palette"
      className="max-w-[54ch]"
    >
      <div onKeyDown={handleKeyDown} className="flex flex-col">
        <div className="flex items-center gap-3 border-b border-[#27272A] px-4 py-3">
          <MagnifyingGlass
            size={15}
            weight="light"
            className="shrink-0 text-[#A6B8A0]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Filter workspace, experiments, actions..."
            aria-label="Filter workspace, experiments, and actions"
            className="w-full bg-transparent font-mono text-[13px] text-[#F4F4F5] placeholder-[#A1A1AA] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Close command palette"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-transparent text-[#A1A1AA] transition-colors hover:border-[#27272A] hover:text-[#F4F4F5]"
          >
            <X size={14} weight="light" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[54vh] overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <p className="px-3 py-8 text-center font-mono text-[12px] tracking-[0.06em] text-[#A1A1AA]">
              No matching index items for &ldquo;{query.trim()}&rdquo;. Clear the
              filter to view all commands.
            </p>
          ) : (
            <ul
              role="listbox"
              aria-label="Command palette results"
              className="space-y-0.5"
            >
              {filteredItems.map((item, idx) => {
                const isSelected = idx === activeIndex;
                const prevGroup =
                  idx > 0 ? filteredItems[idx - 1].group : null;
                const showGroupHeader = item.group !== prevGroup;

                return (
                  <li key={item.id}>
                    {showGroupHeader ? (
                      <div className="px-2.5 pb-1 pt-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#A1A1AA] first:pt-1">
                        {item.group}
                      </div>
                    ) : null}
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        triggerSound('pop');
                        item.onRun();
                      }}
                      className={`flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-3 px-2.5 py-2 text-left transition-colors ${
                        isSelected
                          ? 'bg-[#09090B] text-[#F4F4F5] outline outline-1 outline-[#A6B8A0]/50'
                          : 'text-[#D4D4D8] hover:bg-[#09090B]/70 hover:text-[#F4F4F5]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={
                            isSelected ? 'text-[#A6B8A0]' : 'text-[#A1A1AA]'
                          }
                        >
                          {renderIcon(item.icon)}
                        </span>
                        <span className="truncate font-mono text-[12px] tracking-[0.06em]">
                          {item.label}
                        </span>
                      </span>
                      {item.hint ? (
                        <span className="shrink-0 font-mono text-[11px] tracking-[0.04em] text-[#A1A1AA]">
                          {item.hint}
                        </span>
                      ) : null}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#27272A] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA]">
          <span className="flex items-center gap-3">
            <span>↑↓ NAVIGATE</span>
            <span className="inline-flex items-center gap-1">
              <KeyReturn size={12} weight="light" aria-hidden="true" />
              SELECT
            </span>
          </span>
          <span>ESC CLOSE</span>
        </div>
      </div>
    </ModalDialog>
  );
}
