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
        label: 'IMPOSSIBLE TOGGLE',
        group: 'EXPERIMENTS',
        hint: 'Playful Control · 2025',
        keywords: ['switch', 'spring'],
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
      filterCommandItems(items, 'toggle').map((i) => i.id),
      ['1']
    );
    assert.deepEqual(
      filterCommandItems(items, 'contact mail').map((i) => i.id),
      ['2']
    );
    assert.equal(filterCommandItems(items, 'nonexistent').length, 0);
  });

  test('getProjectById resolves stable IDs without falling back to unrelated projects', () => {
    const found = getProjectById(PROJECTS, 'impossible-toggle');
    assert.equal(found?.title, 'IMPOSSIBLE TOGGLE');
    assert.equal(getProjectById(PROJECTS, 'does-not-exist'), undefined);
  });

  test('getVisibleProjects separates featured and pending experiments', () => {
    const featured = getVisibleProjects(PROJECTS, false);
    const all = getVisibleProjects(PROJECTS, true);
    assert.equal(featured.length, 5);
    assert.equal(all.length, 8);
  });

  test('workspace registry has 5 available demos and 3 coming-soon experiments with no fabricated vercel.com URLs', () => {
    assert.deepEqual(
      WORKSPACE_DIRECTORIES.map((d) => d.id),
      ['selected-work', 'experiments', 'field-notes']
    );
    assert.equal(getAvailableDemoCount(PROJECTS, 'experiments'), 5);
    assert.equal(getProjectsByDirectory(PROJECTS, 'experiments').length, 8);

    for (const project of PROJECTS) {
      assert.notEqual(project.liveUrl, 'https://vercel.com');
      if (project.liveUrlStatus === 'coming-soon') {
        assert.equal(project.liveUrl, undefined);
      }
    }
  });

  test('social channels never fabricate handles or point to generic homepages', () => {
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
