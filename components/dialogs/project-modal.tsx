'use client';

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
      className="max-w-[1180px]"
    >
      {project ? (
        <ExperimentStage key={project.id} project={project} onClose={onClose} />
      ) : null}
    </ModalDialog>
  );
}
