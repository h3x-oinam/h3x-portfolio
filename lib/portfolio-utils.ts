import type {
  PortfolioProject,
  WorkspaceDirectory,
  WorkspaceDirectoryId,
} from './portfolio-data';

export interface CommandItem {
  id: string;
  label: string;
  group: 'EXPERIMENTS' | 'WORKSPACE' | 'ACTIONS' | 'CHANNELS';
  hint?: string;
  keywords: string[];
}

export function filterCommandItems<T extends CommandItem>(
  items: readonly T[],
  query: string
): T[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [...items];

  const tokens = normalized.split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    const haystack = [
      item.label,
      item.group,
      item.hint ?? '',
      ...item.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });
}

export function getProjectById(
  projects: readonly PortfolioProject[],
  id: string
): PortfolioProject | undefined {
  return projects.find((project) => project.id === id);
}

export function getVisibleProjects(
  projects: readonly PortfolioProject[],
  showAll: boolean
): PortfolioProject[] {
  const nonHidden = projects.filter(
    (project) => project.publicationStatus !== 'hidden'
  );
  if (showAll) return nonHidden;
  return nonHidden.filter((project) => project.featured);
}

export function getProjectsByDirectory(
  projects: readonly PortfolioProject[],
  directory: WorkspaceDirectoryId
): PortfolioProject[] {
  return projects.filter(
    (project) =>
      project.directory === directory && project.publicationStatus !== 'hidden'
  );
}

export function isProjectCardVisible(project: PortfolioProject): boolean {
  return (
    project.publicationStatus === 'available' &&
    project.demoStatus === 'available'
  );
}

export function getVisibleDirectories(
  directories: readonly WorkspaceDirectory[]
): WorkspaceDirectory[] {
  return directories.filter((dir) => dir.status !== 'hidden');
}

export function getAvailableDemoCount(
  projects: readonly PortfolioProject[],
  directory: WorkspaceDirectoryId
): number {
  return projects.filter(
    (project) =>
      project.directory === directory && isProjectCardVisible(project)
  ).length;
}
