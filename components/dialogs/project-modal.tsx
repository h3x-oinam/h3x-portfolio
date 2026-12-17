'use client';

import { ArrowUpRight, X } from '@phosphor-icons/react';
import type { PortfolioProject } from '@/lib/portfolio-data';
import { ExperimentStage } from '@/components/experiments/experiment-stage';
import { ModalDialog } from './modal-dialog';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <ModalDialog
      open={Boolean(project)}
      onClose={onClose}
      ariaLabelledBy={project ? `project-title-${project.id}` : undefined}
      className="max-w-[54ch]"
    >
      {project ? (
        <div className="flex max-h-[86dvh] flex-col overflow-y-auto p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A6B8A0]">
                {project.category} · {project.year}
              </p>
              <h1
                id={`project-title-${project.id}`}
                className="mt-1.5 font-mono text-[15px] font-medium uppercase tracking-[0.06em] text-[#F4F4F5]"
              >
                {project.title}
              </h1>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${project.title} preview`}
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-[#27272A] text-[#A1A1AA] transition-colors hover:border-[#A6B8A0] hover:text-[#F4F4F5]"
            >
              <X size={15} weight="light" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-3 font-sans text-[14.5px] leading-[1.65] text-[#D4D4D8]">
            {project.description}
          </p>

          <p className="mt-2 font-mono text-[11.5px] leading-[1.6] text-[#A1A1AA]">
            {project.technicalNote}
          </p>

          <div className="mt-5 border border-[#27272A] bg-[#09090B] px-3">
            <ExperimentStage key={project.id} project={project} />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#27272A] pt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA]">
            <span>{project.stack.join(' · ')}</span>

            {project.liveUrlStatus === 'available' && project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#A6B8A0] transition-colors hover:text-[#F4F4F5]"
              >
                <span>LIVE URL</span>
                <ArrowUpRight size={13} weight="light" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-[#A1A1AA]">EXTERNAL URL: PENDING</span>
            )}
          </div>
        </div>
      ) : null}
    </ModalDialog>
  );
}
