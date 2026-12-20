import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { PROJECTS, WORKSPACE_DIRECTORIES } from '../../lib/portfolio-data';
import {
  type CommandItem,
  filterCommandItems,
  getAvailableDemoCount,
  getProjectById,
  getProjectsByDirectory,
  getVisibleDirectories,
  isProjectCardVisible,
} from '../../lib/portfolio-utils';
import { parseOptionalSiteUrl, SITE_CONFIG } from '../../lib/site-config';

describe('parseOptionalSiteUrl', () => {
  test('accepts absolute http and https site URLs', () => {
    assert.equal(
      parseOptionalSiteUrl('https://h3xoinam.dev')?.origin,
      'https://h3xoinam.dev'
    );
    assert.equal(
      parseOptionalSiteUrl('http://localhost:3000')?.origin,
      'http://localhost:3000'
    );
  });

  test('returns undefined for missing, malformed, or non-web values without throwing', () => {
    assert.equal(parseOptionalSiteUrl(undefined), undefined);
    assert.equal(parseOptionalSiteUrl(''), undefined);
    assert.equal(parseOptionalSiteUrl('h3xoinam.dev'), undefined);
    assert.equal(parseOptionalSiteUrl('javascript:alert(1)'), undefined);
  });
});

describe('portfolio-utils & data integrity', () => {
  test('filterCommandItems matches multi-token queries across label, group, hint, and keywords', () => {
    const items: CommandItem[] = [
      {
        id: '1',
        label: 'SWARM ORCHESTRATOR',
        group: 'EXPERIMENTS',
        hint: 'Multi-Agent Swarm · 2026',
        keywords: ['swarm', 'coordinator', 'worktrees'],
      },
      {
        id: '2',
        label: 'COPY EMAIL ADDRESS',
        group: 'ACTIONS',
        hint: SITE_CONFIG.email.address,
        keywords: ['contact', 'mail'],
      },
    ];

    assert.equal(filterCommandItems(items, '').length, 2);
    assert.deepEqual(
      filterCommandItems(items, 'swarm').map((i) => i.id),
      ['1']
    );
    assert.deepEqual(
      filterCommandItems(items, 'contact mail').map((i) => i.id),
      ['2']
    );
    assert.equal(filterCommandItems(items, 'nonexistent').length, 0);
  });

  test('getProjectById resolves stable IDs without falling back to unrelated projects', () => {
    const found = getProjectById(PROJECTS, 'swarm-orchestrator');
    assert.equal(found?.title, 'SWARM ORCHESTRATOR');
    assert.equal(getProjectById(PROJECTS, 'does-not-exist'), undefined);
  });

  test('workspace registry contains 5 original available demos with no fabricated vercel.com URLs', () => {
    assert.deepEqual(
      WORKSPACE_DIRECTORIES.map((d) => d.id),
      ['selected-work', 'experiments', 'field-notes']
    );
    assert.equal(getAvailableDemoCount(PROJECTS, 'experiments'), 5);
    assert.equal(getProjectsByDirectory(PROJECTS, 'experiments').length, 5);

    for (const project of PROJECTS) {
      assert.notEqual(project.liveUrl, 'https://vercel.com');
      if (project.liveUrlStatus === 'coming-soon') {
        assert.equal(project.liveUrl, undefined);
      }
    }
  });

  test('github identity, verified contact, and social channels remain honest without fabricated handles', () => {
    assert.equal(SITE_CONFIG.name, 'H3X Oinam');
    assert.equal(SITE_CONFIG.heroName, 'Oliver Oinam');
    assert.equal(SITE_CONFIG.email.address, 'oinam.labs@gmail.com');
    assert.equal(SITE_CONFIG.email.ownerVerified, true);
    assert.equal(SITE_CONFIG.github.label, 'GITHUB');
    assert.equal(SITE_CONFIG.github.href, 'https://github.com/h3x-oinam');
    assert.equal(SITE_CONFIG.github.handle, '@h3x-oinam');
    assert.equal(SITE_CONFIG.github.avatarSrc, '/assets/github-profile.gif');
    assert.equal(
      SITE_CONFIG.github.avatarWebmSrc,
      '/assets/github-profile.webm'
    );
    assert.equal(SITE_CONFIG.github.avatarMp4Src, '/assets/github-profile.mp4');
    assert.equal(
      SITE_CONFIG.github.staticAvatarSrc,
      '/assets/github-profile.png'
    );
    assert.equal(SITE_CONFIG.github.status, 'available');

    assert.deepEqual(
      SITE_CONFIG.channels.map((c) => c.id),
      ['telegram', 'x']
    );
    const telegram = SITE_CONFIG.channels.find((c) => c.id === 'telegram');
    assert.equal(telegram?.status, 'available');
    assert.equal(telegram?.href, 'https://t.me/h3xoinam');
    assert.equal(telegram?.handle, '@h3xoinam');
    const xChannel = SITE_CONFIG.channels.find((c) => c.id === 'x');
    assert.equal(xChannel?.status, 'available');
    assert.equal(xChannel?.href, 'https://x.com/h3x_oinam');
    assert.equal(xChannel?.handle, '@h3x_oinam');
    for (const channel of SITE_CONFIG.channels) {
      if (channel.status === 'coming-soon') {
        assert.equal(channel.href, undefined);
      }
    }
  });

  test('availability helpers filter hidden directories, unready cards, and hidden demo counts', () => {
    const sampleDirs = [
      {
        ...WORKSPACE_DIRECTORIES[0],
        id: 'selected-work' as const,
        status: 'hidden' as const,
      },
      {
        ...WORKSPACE_DIRECTORIES[1],
        id: 'experiments' as const,
        status: 'available' as const,
      },
      {
        ...WORKSPACE_DIRECTORIES[2],
        id: 'field-notes' as const,
        status: 'coming-soon' as const,
      },
    ];
    assert.deepEqual(
      getVisibleDirectories(sampleDirs).map((d) => d.id),
      ['experiments', 'field-notes']
    );

    const sampleProjects = [
      {
        ...PROJECTS[0],
        publicationStatus: 'available' as const,
        demoStatus: 'available' as const,
      },
      {
        ...PROJECTS[1],
        publicationStatus: 'hidden' as const,
        demoStatus: 'available' as const,
      },
      {
        ...PROJECTS[2],
        publicationStatus: 'available' as const,
        demoStatus: 'coming-soon' as const,
      },
    ];
    assert.equal(isProjectCardVisible(sampleProjects[0]), true);
    assert.equal(isProjectCardVisible(sampleProjects[1]), false);
    assert.equal(isProjectCardVisible(sampleProjects[2]), false);
    assert.equal(getAvailableDemoCount(sampleProjects, 'experiments'), 1);
  });
});
