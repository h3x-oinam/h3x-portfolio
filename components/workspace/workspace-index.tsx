'use client';

import { useState, type PointerEvent } from 'react';
import {
  ArrowRight,
  FolderSimple,
  Play,
  TerminalWindow,
} from '@phosphor-icons/react';
import {
  PROJECTS,
  WORKSPACE_DIRECTORIES,
  type PortfolioProject,
  type WorkspaceDirectory,
} from '@/lib/portfolio-data';
import {
  getAvailableDemoCount,
  getProjectsByDirectory,
} from '@/lib/portfolio-utils';
import { useSound } from '@/components/shared/sound-provider';

interface WorkspaceIndexProps {
  activePreviewId: string | null;
  onPreviewChange: (projectId: string | null) => void;
  onSelectProject: (projectId: string) => void;
  onOpenPlaceholder: (payload: {
    title: string;
    label: string;
    detail: string;
  }) => void;
}

export function WorkspaceIndex({
  activePreviewId,
  onPreviewChange,
  onSelectProject,
  onOpenPlaceholder,
}: WorkspaceIndexProps) {
  const { triggerSound } = useSound();
  const [showPendingExperiments, setShowPendingExperiments] = useState(false);

  const experimentProjects = getProjectsByDirectory(PROJECTS, 'experiments');
  const activeExperiments = experimentProjects.filter(
    (project) => project.demoStatus === 'available'
  );
  const pendingExperiments = experimentProjects.filter(
    (project) => project.demoStatus !== 'available'
  );
  const visibleExperiments = showPendingExperiments
    ? experimentProjects
    : activeExperiments;

  const handleDirectoryAction = (dir: WorkspaceDirectory) => {
    triggerSound('tick');
    onOpenPlaceholder({
      title: dir.path,
      label: '// INITIALIZATION PENDING',
      detail: dir.placeholderDetail,
    });
  };

  const handleSelectProject = (project: PortfolioProject) => {
    triggerSound('pop');
    onSelectProject(project.id);
  };

  const handleRowPointerEnter =
    (projectId: string) => (event: PointerEvent<HTMLButtonElement>) => {
      if (event.pointerType === 'touch') return;
      onPreviewChange(projectId);
    };

  const handleRowPointerLeave =
    (projectId: string) => (event: PointerEvent<HTMLButtonElement>) => {
      if (event.pointerType === 'touch') return;
      if (activePreviewId === projectId) {
        onPreviewChange(null);
      }
    };

  return (
    <section aria-labelledby="workspace-heading" className="space-y-4">
      <div className="flex items-baseline justify-between gap-3">
        <h2
          id="workspace-heading"
          className="font-mono text-[13px] font-medium tracking-[0.04em] text-[#F4F4F5] sm:text-[14px]"
        >
          <span className="text-[#A6B8A0]" aria-hidden="true">
            ${' '}
          </span>
          ls ./workspace
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA]">
          {pendingExperiments.length > 0
            ? `${activeExperiments.length} live · ${pendingExperiments.length} pending`
            : `${activeExperiments.length} interactive`}
        </span>
      </div>

      <div className="border-t border-[#27272A]">
        {WORKSPACE_DIRECTORIES.map((dir) => {
          const isExperiments = dir.id === 'experiments';
          const availableCount = getAvailableDemoCount(PROJECTS, dir.id);

          if (!isExperiments) {
            return (
              <div key={dir.id} className="border-b border-[#27272A]">
                <button
                  type="button"
                  onClick={() => handleDirectoryAction(dir)}
                  className="group flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-4 py-3 text-left font-mono text-[13px] transition-colors duration-150 hover:bg-[#111113] sm:px-2 sm:text-[14px]"
                >
                  <span className="flex min-w-0 items-center gap-2.5 text-[#D4D4D8] group-hover:text-[#F4F4F5]">
                    <FolderSimple
                      size={15}
                      weight="light"
                      aria-hidden="true"
                      className="shrink-0 text-[#A1A1AA] transition-colors duration-150 group-hover:text-[#A6B8A0]"
                    />
                    <span className="truncate">{dir.path}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-3 text-[11px] tracking-[0.04em] text-[#A1A1AA]">
                    <span>(coming soon)</span>
                    <ArrowRight
                      size={13}
                      weight="light"
                      aria-hidden="true"
                      className="text-[#A1A1AA] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#A6B8A0]"
                    />
                  </span>
                </button>
              </div>
            );
          }

          return (
            <div key={dir.id} className="border-b border-[#27272A] py-3">
              <div className="flex items-center justify-between gap-4 pb-2 font-mono text-[13px] sm:px-2 sm:text-[14px]">
                <span className="flex min-w-0 items-center gap-2.5 text-[#F4F4F5]">
                  <FolderSimple
                    size={15}
                    weight="light"
                    aria-hidden="true"
                    className="shrink-0 text-[#A6B8A0]"
                  />
                  <span>{dir.path}</span>
                </span>
                <span className="shrink-0 text-[11px] tracking-[0.04em] text-[#A6B8A0] tabular-nums">
                  {String(availableCount).padStart(2, '0')} active
                </span>
              </div>

              <ul
                data-testid="experiments-list"
                className="mt-1 space-y-0.5 pl-4 sm:pl-6"
              >
                {visibleExperiments.map((project) => {
                  const isAvailable = project.demoStatus === 'available';
                  const isPreviewActive = activePreviewId === project.id;

                  return (
                    <li key={project.id}>
                      <button
                        type="button"
                        data-testid={`experiment-row-${project.id}`}
                        data-preview-active={isPreviewActive ? 'true' : 'false'}
                        onClick={() => handleSelectProject(project)}
                        onPointerEnter={handleRowPointerEnter(project.id)}
                        onPointerLeave={handleRowPointerLeave(project.id)}
                        onFocus={() => onPreviewChange(project.id)}
                        onBlur={() => {
                          if (activePreviewId === project.id) {
                            onPreviewChange(null);
                          }
                        }}
                        className={`group flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 px-2 py-1.5 text-left font-mono transition-colors duration-150 sm:min-h-[36px] ${
                          isPreviewActive
                            ? 'bg-[#111113]'
                            : 'hover:bg-[#111113]'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className={`inline-flex w-3 shrink-0 items-center justify-center text-[11px] transition-opacity duration-150 ${
                              isPreviewActive
                                ? 'text-[#A6B8A0] opacity-100'
                                : 'text-[#A6B8A0] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                            }`}
                          >
                            &gt;
                          </span>

                          {isAvailable ? (
                            <Play
                              size={11}
                              weight="fill"
                              aria-hidden="true"
                              className={`shrink-0 transition-colors duration-150 ${
                                isPreviewActive
                                  ? 'text-[#A6B8A0]'
                                  : 'text-[#A6B8A0]/70 group-hover:text-[#A6B8A0]'
                              }`}
                            />
                          ) : (
                            <TerminalWindow
                              size={13}
                              weight="light"
                              aria-hidden="true"
                              className="shrink-0 text-[#A1A1AA]"
                            />
                          )}

                          <span
                            className={`truncate text-[12.5px] tracking-[0.05em] transition-colors duration-150 sm:text-[13px] ${
                              isPreviewActive
                                ? 'text-[#A6B8A0]'
                                : isAvailable
                                  ? 'text-[#D4D4D8] group-hover:text-[#F4F4F5]'
                                  : 'text-[#A1A1AA] group-hover:text-[#D4D4D8]'
                            }`}
                          >
                            {project.title}
                          </span>
                        </span>

                        <span className="flex shrink-0 items-center gap-2 text-[11px] tracking-[0.04em] text-[#A1A1AA] tabular-nums">
                          <span>
                            {isAvailable ? project.year : 'coming soon'}
                          </span>
                          <ArrowRight
                            size={12}
                            weight="light"
                            aria-hidden="true"
                            className={`transition-opacity duration-150 ${
                              isPreviewActive
                                ? 'text-[#A6B8A0] opacity-100'
                                : 'text-[#A6B8A0] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                            }`}
                          />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {pendingExperiments.length > 0 ? (
                <div className="mt-2 pl-6 sm:pl-8">
                  <button
                    type="button"
                    aria-expanded={showPendingExperiments}
                    onClick={() => {
                      triggerSound('tick');
                      setShowPendingExperiments((prev) => !prev);
                    }}
                    className="inline-flex min-h-[44px] cursor-pointer items-center font-mono text-[11.5px] tracking-[0.06em] text-[#A1A1AA] transition-colors duration-150 hover:text-[#A6B8A0] sm:min-h-[32px]"
                  >
                    {showPendingExperiments
                      ? '[ hide pending ]'
                      : `[ show pending (${pendingExperiments.length}) ]`}
                  </button>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
