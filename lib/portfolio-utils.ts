import type { AmaEntry, PortfolioProject } from './portfolio-data';

export interface CommandItem {
  id: string;
  label: string;
  group: 'PROJECTS' | 'NAVIGATION' | 'ACTIONS' | 'SOCIAL';
  hint?: string;
  keywords: string[];
}

export function formatIstTime(date: Date): string {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const hour = parts.find((p) => p.type === 'hour')?.value ?? '00';
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '00';
  return `${hour}:${minute} IST`;
}

export function formatViewportReadout(
  width: number,
  height: number,
  dpr: number
): string {
  const safeW = Math.max(0, Math.round(width));
  const safeH = Math.max(0, Math.round(height));
  const safeDpr = Number.isFinite(dpr) && dpr > 0 ? dpr : 1;
  const formattedDpr = Number.isInteger(safeDpr)
    ? String(safeDpr)
    : safeDpr.toFixed(1).replace(/\.0$/, '');

  return `${safeW}×${safeH} @${formattedDpr}x`;
}

export function filterCommandItems<T extends CommandItem>(
  items: T[],
  query: string
): T[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return items;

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

export function getVisibleProjects(
  projects: PortfolioProject[],
  showAll: boolean
): PortfolioProject[] {
  if (showAll) return projects;
  return projects.filter((project) => project.featured);
}

export function validateAmaQuestion(question: string): {
  valid: boolean;
  error?: string;
} {
  const trimmed = question.trim();
  if (!trimmed) {
    return { valid: false, error: 'Write a question before sending.' };
  }
  if (trimmed.length < 6) {
    return {
      valid: false,
      error: 'Question should be at least 6 characters.',
    };
  }
  if (trimmed.length > 240) {
    return {
      valid: false,
      error: 'Keep questions under 240 characters.',
    };
  }
  return { valid: true };
}

export function createAmaEntry(
  question: string,
  askedBy: string,
  now: Date = new Date()
): AmaEntry {
  const monthNames = [
    'JAN',
    'FEB',
    'MAR',
    'APR',
    'MAY',
    'JUN',
    'JUL',
    'AUG',
    'SEP',
    'OCT',
    'NOV',
    'DEC',
  ];
  const dateLabel = `${monthNames[now.getUTCMonth()]} ${now.getUTCFullYear()}`;
  const cleanAuthor = askedBy.trim() || 'Guest';

  return {
    id: `ama-${now.getTime()}`,
    question: question.trim(),
    answer:
      'Received — queued for Mister Oinam’s next editorial note. Thanks for dropping by.',
    askedBy: cleanAuthor,
    date: dateLabel,
  };
}
