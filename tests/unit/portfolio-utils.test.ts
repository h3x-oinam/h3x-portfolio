import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, WORKSPACE_DIRECTORIES } from '../../lib/portfolio-data';
import {
  filterCommandItems,
  getAvailableDemoCount,
  getProjectById,
  getProjectsByDirectory,
  getVisibleProjects,
  type CommandItem,
} from '../../lib/portfolio-utils';
import { SITE_CONFIG } from '../../lib/site-config';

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

  test('getVisibleProjects returns the 3 modern H3X Oinam agentic experiments', () => {
    const featured = getVisibleProjects(PROJECTS, false);
    const all = getVisibleProjects(PROJECTS, true);
    assert.equal(featured.length, 3);
    assert.equal(all.length, 3);
  });

  test('workspace registry contains 3 original available demos with no fabricated vercel.com URLs', () => {
    assert.deepEqual(
      WORKSPACE_DIRECTORIES.map((d) => d.id),
      ['selected-work', 'experiments', 'field-notes']
    );
    assert.equal(getAvailableDemoCount(PROJECTS, 'experiments'), 3);
    assert.equal(getProjectsByDirectory(PROJECTS, 'experiments').length, 3);

    for (const project of PROJECTS) {
      assert.notEqual(project.liveUrl, 'https://vercel.com');
      if (project.liveUrlStatus === 'coming-soon') {
        assert.equal(project.liveUrl, undefined);
      }
    }
  });

  test('github identity and social channels remain honest without fabricated handles', () => {
    assert.equal(SITE_CONFIG.github.label, 'GITHUB');
    assert.equal(SITE_CONFIG.github.href, 'https://github.com/h3x-oinam');
    assert.equal(SITE_CONFIG.github.handle, '@h3x-oinam');
    assert.equal(SITE_CONFIG.github.status, 'available');

    assert.deepEqual(
      SITE_CONFIG.channels.map((c) => c.id),
      ['telegram', 'x']
    );
    for (const channel of SITE_CONFIG.channels) {
      if (channel.status === 'coming-soon') {
        assert.equal(channel.href, undefined);
      }
    }
  });
});
