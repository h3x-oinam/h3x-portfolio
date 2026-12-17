'use client';

import { lazy, Suspense, type ComponentType } from 'react';
import type { ExperimentId, PortfolioProject } from '@/lib/portfolio-data';

const EXPERIMENT_LOADERS: Partial<Record<ExperimentId, ComponentType>> = {
  'swarm-orchestrator': lazy(() => import('./demos/swarm-orchestrator')),
  'mcp-skill-runtime': lazy(() => import('./demos/mcp-skill-runtime')),
  'md-directive-engine': lazy(() => import('./demos/md-directive-engine')),
};

interface ExperimentStageProps {
  project: PortfolioProject;
}

export function ExperimentStage({ project }: ExperimentStageProps) {
  const DemoComponent =
    project.demoStatus === 'available'
      ? EXPERIMENT_LOADERS[project.demoType]
      : undefined;

  if (!DemoComponent) {
    return (
      <div
        data-testid="experiment-placeholder"
        className="flex flex-col items-start gap-2 py-4 font-mono"
      >
        <p className="text-[11px] uppercase tracking-[0.1em] text-[#A6B8A0]">
          {'// INITIALIZATION PENDING'}
        </p>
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
          className="flex items-center justify-center py-8 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA]"
        >
          Initializing interactive stage...
        </div>
      }
    >
      <DemoComponent />
    </Suspense>
  );
}
