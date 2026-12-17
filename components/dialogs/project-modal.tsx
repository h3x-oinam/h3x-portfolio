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
      className="max-w-[60ch]"
    >
      {project ? (
        <div className="flex max-h-[86dvh] flex-col overflow-hidden">
          {/* Header — quiet, airy, zero box clutter */}
          <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-4 sm:px-6 sm:pt-6">
            <div className="min-w-0">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#A6B8A0]">
                ./experiments/{project.slug} · {project.year}
              </p>
              <h1
                id={`project-title-${project.id}`}
                className="mt-1 font-serif text-[23px] font-normal leading-tight text-[#F4F4F5] sm:text-[25px]"
              >
                {project.title}
              </h1>
              <p className="mt-1.5 max-w-[52ch] font-sans text-[13.5px] leading-[1.6] text-[#A1A1AA]">
                {project.description}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={`Close ${project.title} preview`}
              className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border border-[#27272A] text-[#A1A1AA] transition-colors duration-150 hover:border-[#A6B8A0] hover:text-[#F4F4F5]"
            >
              <X size={14} weight="light" aria-hidden="true" />
            </button>
          </div>

          {/* Open full-bleed stage canvas — hairline top/bottom instead of nested boxes */}
          <div className="flex-1 overflow-y-auto border-y border-[#27272A] bg-[#09090B] px-5 py-5 sm:px-6">
            <ExperimentStage key={project.id} project={project} />
          </div>

          {/* Compact editorial footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#A1A1AA] sm:px-6">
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
              <span>EXTERNAL URL: PENDING</span>
            )}
          </div>
        </div>
      ) : null}
    </ModalDialog>
  );
}
