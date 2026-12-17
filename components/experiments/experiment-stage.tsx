'use client';

import { lazy, Suspense, type ComponentType } from 'react';
import { X } from '@phosphor-icons/react';
import type { ExperimentId, PortfolioProject } from '@/lib/portfolio-data';

export interface ExperimentDemoProps {
  project: PortfolioProject;
  onClose?: () => void;
}

const EXPERIMENT_LOADERS: Partial<
  Record<ExperimentId, ComponentType<ExperimentDemoProps>>
> = {
  'swarm-orchestrator': lazy(() => import('./demos/swarm-orchestrator')),
  'mcp-skill-runtime': lazy(() => import('./demos/mcp-skill-runtime')),
  'md-directive-engine': lazy(() => import('./demos/md-directive-engine')),
};

interface ExperimentStageProps {
  project: PortfolioProject;
  onClose?: () => void;
}

export function ExperimentStage({ project, onClose }: ExperimentStageProps) {
  const DemoComponent =
    project.demoStatus === 'available'
      ? EXPERIMENT_LOADERS[project.demoType]
      : undefined;

  if (!DemoComponent) {
    return (
      <div
        data-testid="experiment-placeholder"
        className="flex flex-col gap-4 bg-[#09090B] p-6 font-mono"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.1em] text-[#A6B8A0]">
              {'// INITIALIZATION PENDING'}
            </p>
            <h1
              id={`project-title-${project.id}`}
              className="mt-1 text-[14px] font-medium uppercase tracking-[0.08em] text-[#F4F4F5]"
            >
              {project.title}
            </h1>
          </div>
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${project.title} preview`}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#27272A] text-[#A1A1AA] transition-colors hover:border-[#A6B8A0] hover:text-[#F4F4F5]"
            >
              <X size={14} weight="light" aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <p className="font-sans text-[14px] text-[#D4D4D8]">
          Interactive demonstration for {project.title} is not available yet.
        </p>
        <p className="text-[11px] text-[#A1A1AA]">
          Status: Reserved in ./workspace/experiments/ for a future iteration.
        </p>
      </div>
    );
  }

  return (
    <Suspense
      fallback={
        <div
          role="status"
          className="flex min-h-[420px] items-center justify-center bg-[#09090B] p-8 font-mono text-[11px] uppercase tracking-[0.1em] text-[#A1A1AA]"
        >
          Initializing Terminal Intelligence Lab...
        </div>
      }
    >
      <DemoComponent project={project} onClose={onClose} />
    </Suspense>
  );
}
