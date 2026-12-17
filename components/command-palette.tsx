'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChatCircleText,
  EnvelopeSimple,
  KeyReturn,
  MagnifyingGlass,
  SpeakerHigh,
  SpeakerSlash,
  TerminalWindow,
  X,
} from '@phosphor-icons/react';
import {
  PROFILE,
  SOCIAL_LINKS,
  type PortfolioProject,
} from '@/lib/portfolio-data';
import { filterCommandItems, type CommandItem } from '@/lib/portfolio-utils';
import { CursorPointerSvg } from './cursor-pointer-svg';
import { useSound } from './sound-provider';

interface PaletteActionItem extends CommandItem {
  onRun: () => void;
  icon: 'project' | 'email' | 'sound' | 'ama' | 'social' | 'archive';
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  projects: PortfolioProject[];
  showAllProjects: boolean;
  onToggleShowAllProjects: () => void;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenAma: () => void;
  onCopyEmail: () => void;
}

export function CommandPalette({
  open,
  onClose,
  projects,
  showAllProjects,
  onToggleShowAllProjects,
  onSelectProject,
  onOpenAma,
  onCopyEmail,
}: CommandPaletteProps) {
  const { soundEnabled, toggleSound, triggerSound } = useSound();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo<PaletteActionItem[]>(() => {
    const projectItems: PaletteActionItem[] = projects.map((project) => ({
      id: `project-${project.id}`,
      label: project.title,
      group: 'PROJECTS',
      hint: `${project.category} · ${project.year}`,
      keywords: [project.category, project.year, ...project.stack],
      icon: 'project',
      onRun: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    const actionItems: PaletteActionItem[] = [
      {
        id: 'action-copy-email',
        label: 'COPY EMAIL ADDRESS',
        group: 'ACTIONS',
        hint: PROFILE.email,
        keywords: ['email', 'contact', 'mail', 'copy'],
        icon: 'email',
        onRun: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'action-ama',
        label: 'OPEN ASK ME ANYTHING',
        group: 'ACTIONS',
        hint: 'Q&A',
        keywords: ['ama', 'questions', 'ask', 'notes'],
        icon: 'ama',
        onRun: () => {
          onClose();
          onOpenAma();
        },
      },
      {
        id: 'action-toggle-all',
        label: showAllProjects ? 'SHOW LATEST 5 ONLY' : 'VIEW ALL PROJECTS',
        group: 'ACTIONS',
        hint: `${projects.length} TOTAL`,
        keywords: ['archive', 'index', 'all', 'projects'],
        icon: 'archive',
        onRun: () => {
          onToggleShowAllProjects();
          onClose();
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
          onClose();
        },
      },
    ];

    const socialItems: PaletteActionItem[] = SOCIAL_LINKS.map((link) => ({
      id: `social-${link.id}`,
      label: link.label.toUpperCase(),
      group: 'SOCIAL',
      hint: link.handle,
      keywords: ['follow', 'social', link.id, link.handle],
      icon: 'social',
      onRun: () => {
        onClose();
        window.open(link.href, '_blank', 'noopener,noreferrer');
      },
    }));

    return [...projectItems, ...actionItems, ...socialItems];
  }, [
    projects,
    showAllProjects,
    soundEnabled,
    onClose,
    onSelectProject,
    onCopyEmail,
    onOpenAma,
    onToggleShowAllProjects,
    toggleSound,
  ]);

  const filteredItems = useMemo(
    () => filterCommandItems(allItems, query),
    [allItems, query]
  );

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => window.clearTimeout(timer);
  }, [open]);

  const activeIndex =
    filteredItems.length > 0
      ? Math.min(selectedIndex, filteredItems.length - 1)
      : 0;

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setQuery('');
        setSelectedIndex(0);
        onClose();
        return;
      }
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
        const target = filteredItems[activeIndex];
        setQuery('');
        setSelectedIndex(0);
        target.onRun();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, filteredItems, activeIndex, onClose, triggerSound]);

  const renderIcon = (icon: PaletteActionItem['icon']) => {
    switch (icon) {
      case 'project':
        return <CursorPointerSvg className="h-3.5 w-3.5 shrink-0" />;
      case 'email':
        return <EnvelopeSimple size={14} weight="light" className="shrink-0" />;
      case 'ama':
        return <ChatCircleText size={14} weight="light" className="shrink-0" />;
      case 'archive':
        return <TerminalWindow size={14} weight="light" className="shrink-0" />;
      case 'sound':
        return soundEnabled ? (
          <SpeakerHigh size={14} weight="light" className="shrink-0" />
        ) : (
          <SpeakerSlash size={14} weight="light" className="shrink-0" />
        );
      case 'social':
        return <ArrowUpRight size={14} weight="light" className="shrink-0" />;
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[16vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75"
          />

          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 440, damping: 32 }}
            className="relative z-10 w-full max-w-[52ch] overflow-hidden rounded-xl border border-white/10 bg-[#121215]/95 shadow-[0_24px_80px_rgba(0,0,0,0.85)] backdrop-blur-md"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3">
              <MagnifyingGlass
                size={15}
                weight="light"
                className="shrink-0 text-[#71717A]"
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
                placeholder="Search projects, actions, links..."
                aria-label="Search commands and projects"
                className="w-full bg-transparent font-mono text-[12.5px] text-[#F4F4F5] placeholder-[#71717A] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedIndex(0);
                  onClose();
                }}
                aria-label="Close command palette"
                className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded text-[#71717A] transition-colors hover:bg-white/[0.06] hover:text-[#F4F4F5]"
              >
                <X size={14} weight="light" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[54vh] overflow-y-auto p-2">
              {filteredItems.length === 0 ? (
                <p className="px-3 py-8 text-center font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#71717A]">
                  No matching index items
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
                          <div className="px-2.5 pb-1 pt-2.5 first:pt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#52525B]">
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
                            setQuery('');
                            setSelectedIndex(0);
                            item.onRun();
                          }}
                          className={`flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left transition-colors ${
                            isSelected
                              ? 'bg-white/[0.08] text-white'
                              : 'text-[#A1A1AA] hover:bg-white/[0.05] hover:text-[#F4F4F5]'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span
                              className={
                                isSelected ? 'text-[#F4F4F5]' : 'text-[#71717A]'
                              }
                            >
                              {renderIcon(item.icon)}
                            </span>
                            <span className="truncate font-mono text-[12px] uppercase tracking-[0.07em]">
                              {item.label}
                            </span>
                          </span>
                          {item.hint ? (
                            <span className="shrink-0 font-mono text-[10.5px] tracking-[0.04em] text-[#71717A]">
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

            <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#52525B]">
              <span className="flex items-center gap-3">
                <span>↑↓ NAVIGATE</span>
                <span className="inline-flex items-center gap-1">
                  <KeyReturn size={11} weight="light" aria-hidden="true" />
                  SELECT
                </span>
              </span>
              <span>ESC CLOSE</span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
