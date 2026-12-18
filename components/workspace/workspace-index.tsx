'use client';

import { ArrowRight, FolderSimple } from '@phosphor-icons/react';
import type { PointerEvent } from 'react';
import { useSound } from '@/components/shared/sound-provider';
import {
  type PortfolioProject,
  PROJECTS,
  WORKSPACE_DIRECTORIES,
  type WorkspaceDirectory,
} from '@/lib/portfolio-data';
import {
  getAvailableDemoCount,
  getProjectsByDirectory,
  getVisibleDirectories,
  isProjectCardVisible,
} from '@/lib/portfolio-utils';
import { ExperimentGraphic } from './experiment-graphic';

interface WorkspaceIndexProps {
  activePreviewId: string | null;
  onPreviewChange: (projectId: string | null) => void;
  onOpenPlaceholder: (payload: {
    title: string;
    label: string;
    detail: string;
  }) => void;
}

export function WorkspaceIndex({
  activePreviewId,
  onPreviewChange,
  onOpenPlaceholder,
}: WorkspaceIndexProps) {
  const { triggerSound } = useSound();

  const visibleDirectories = getVisibleDirectories(WORKSPACE_DIRECTORIES);
  const experimentsDirectory = visibleDirectories.find(
    (dir) => dir.id === 'experiments'
  );
  const experimentProjects = getProjectsByDirectory(PROJECTS, 'experiments');
  const activeExperiments =
    experimentsDirectory?.status === 'available'
      ? experimentProjects.filter(isProjectCardVisible)
      : [];

  const handleDirectoryAction = (dir: WorkspaceDirectory) => {
    triggerSound('tick');
    onOpenPlaceholder({
      title: dir.path,
      label: '// INITIALIZATION PENDING',
      detail: dir.placeholderDetail,
    });
  };

  const handleCardSelect = (project: PortfolioProject) => {
    triggerSound('tick');
    onPreviewChange(project.id);
  };

  const handleCardPointerEnter =
    (projectId: string) => (event: PointerEvent<HTMLButtonElement>) => {
      if (event.pointerType === 'touch') return;
      onPreviewChange(projectId);
    };

  const handleCardPointerLeave =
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
          className="font-mono text-[13.5px] font-medium tracking-[0.04em] text-[#F4F4F5] sm:text-[14px]"
        >
          <span className="text-[#A6B8A0]" aria-hidden="true">
            ${' '}
          </span>
          ls ./workspace
        </h2>
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA]">
          {activeExperiments.length} concepts
        </span>
      </div>

      <div className="border-t border-[#27272A]">
        {visibleDirectories.map((dir) => {
          const isExperiments = dir.id === 'experiments';
          const availableCount =
            dir.status === 'available'
              ? getAvailableDemoCount(PROJECTS, dir.id)
              : 0;

          if (!isExperiments || dir.status !== 'available') {
            return (
              <div key={dir.id} className="border-b border-[#27272A]">
                <button
                  type="button"
                  onClick={() => handleDirectoryAction(dir)}
                  className="group flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left font-mono text-[13.5px] transition-colors duration-150 hover:bg-[#111113] sm:min-h-[48px] sm:px-2 sm:py-3 sm:text-[14px]"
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
                    <span>
                      {dir.status === 'available'
                        ? '(available)'
                        : '(coming soon)'}
                    </span>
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

          const activeExperiment = activeExperiments.find(
            (project) => project.id === activePreviewId
          );

          return (
            <div key={dir.id} className="border-b border-[#27272A] py-3">
              <div className="flex items-center justify-between gap-4 pb-3 font-mono text-[13px] sm:px-2 sm:text-[14px]">
                <span className="flex min-w-0 items-center gap-2.5 text-[#F4F4F5]">
                  <FolderSimple
                    size={15}
                    weight="light"
                    aria-hidden="true"
                    className="shrink-0 text-[#A6B8A0]"
                  />
                  <span>{dir.path}</span>
                  {activeExperiment ? (
                    <span
                      data-testid="experiments-active-label"
                      className="hidden truncate text-[11px] font-normal tracking-[0.04em] text-[#A6B8A0] min-[480px]:inline"
                    >
                      :: {activeExperiment.slug}
                    </span>
                  ) : null}
                </span>
                <span className="shrink-0 text-[11px] tracking-[0.04em] text-[#A6B8A0] tabular-nums">
                  {String(availableCount).padStart(2, '0')} items
                </span>
              </div>

              {/* Compact inline concept cards inside the 58ch workspace column */}
              <ul data-testid="experiments-list" className="space-y-2">
                {activeExperiments.map((project) => {
                  const isPreviewActive = activePreviewId === project.id;

                  return (
                    <li key={project.id}>
                      <button
                        id={`experiment-card-${project.id}`}
                        type="button"
                        data-testid={`experiment-row-${project.id}`}
                        data-preview-active={isPreviewActive ? 'true' : 'false'}
                        onClick={() => handleCardSelect(project)}
                        onPointerEnter={handleCardPointerEnter(project.id)}
                        onPointerLeave={handleCardPointerLeave(project.id)}
                        onFocus={() => onPreviewChange(project.id)}
                        onBlur={() => {
                          if (activePreviewId === project.id) {
                            onPreviewChange(null);
                          }
                        }}
                        className={`group flex min-h-[48px] w-full cursor-pointer items-center gap-3 border px-3 py-3 text-left transition-[background-color,border-color,box-shadow,transform] duration-200 motion-safe:hover:-translate-x-0.5 min-[380px]:gap-3.5 min-[380px]:px-3.5 sm:gap-4 sm:px-4 sm:py-2.5 ${
                          isPreviewActive
                            ? 'border-[#A6B8A0]/55 bg-[#111113] shadow-[inset_2px_0_0_0_#A6B8A0]'
                            : 'border-[#27272A]/90 bg-[#09090B] hover:border-[#A6B8A0]/45 hover:bg-[#111113]'
                        }`}
                      >
                        <ExperimentGraphic
                          kind={project.demoType}
                          active={isPreviewActive}
                        />

                        <span className="min-w-0 flex-1">
                          <span className="flex items-baseline justify-between gap-2">
                            <span
                              className={`truncate font-mono text-[12.5px] font-medium tracking-[0.05em] transition-colors duration-150 min-[380px]:text-[13px] sm:tracking-[0.06em] ${
                                isPreviewActive
                                  ? 'text-[#A6B8A0]'
                                  : 'text-[#F4F4F5] group-hover:text-[#A6B8A0]'
                              }`}
                            >
                              {project.title}
                            </span>
                            <span className="flex shrink-0 items-center gap-1.5 font-mono text-[10.5px] tracking-[0.04em] tabular-nums">
                              <span
                                className={
                                  isPreviewActive
                                    ? 'text-[#A6B8A0]'
                                    : 'hidden text-[#A1A1AA] min-[480px]:inline'
                                }
                              >
                                {isPreviewActive ? 'ACTIVE' : project.category}
                              </span>
                              <span
                                className={`text-[#A1A1AA] ${
                                  isPreviewActive
                                    ? ''
                                    : 'hidden min-[480px]:inline'
                                }`}
                                aria-hidden="true"
                              >
                                ·
                              </span>
                              <span className="text-[#A1A1AA]">
                                {project.year}
                              </span>
                            </span>
                          </span>

                          <span className="mt-1.5 block font-sans text-[13.5px] leading-[1.5] text-[#A1A1AA] transition-colors duration-150 group-hover:text-[#D4D4D8] sm:mt-1 sm:text-[13px] sm:leading-[1.45]">
                            {isPreviewActive
                              ? project.technicalNote
                              : project.description}
                          </span>

                          <span className="mt-1.5 block truncate font-mono text-[11px] tracking-[0.04em] text-[#A1A1AA] sm:mt-1 sm:text-[10.5px]">
                            {project.stack.join(' · ')}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
