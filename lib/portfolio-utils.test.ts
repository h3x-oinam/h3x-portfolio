import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createAmaEntry,
  filterCommandItems,
  formatIstTime,
  formatViewportReadout,
  getVisibleProjects,
  validateAmaQuestion,
  type CommandItem,
} from './portfolio-utils';
import { PROJECTS } from './portfolio-data';

test('formatIstTime converts UTC instants accurately to Asia/Kolkata 24-hour IST', () => {
  assert.equal(formatIstTime(new Date('2026-12-16T00:00:00Z')), '05:30 IST');
  assert.equal(formatIstTime(new Date('2026-12-16T18:45:00Z')), '00:15 IST');
});

test('formatViewportReadout formats integer and fractional DPR cleanly', () => {
  assert.equal(formatViewportReadout(2560, 1080, 1), '2560×1080 @1x');
  assert.equal(formatViewportReadout(1440.4, 899.6, 2), '1440×900 @2x');
  assert.equal(formatViewportReadout(390, 844, 1.5), '390×844 @1.5x');
  assert.equal(formatViewportReadout(1280, 800, 0), '1280×800 @1x');
});

test('filterCommandItems matches multi-token queries across label, group, and keywords', () => {
  const items: CommandItem[] = [
    {
      id: '1',
      label: 'IMPOSSIBLE TOGGLE',
      group: 'PROJECTS',
      hint: 'Playful Control',
      keywords: ['switch', 'spring'],
    },
    {
      id: '2',
      label: 'COPY EMAIL',
      group: 'ACTIONS',
      hint: 'hello@misteroinam.dev',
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

test('getVisibleProjects returns 5 featured projects by default and all when expanded', () => {
  const featured = getVisibleProjects(PROJECTS, false);
  const all = getVisibleProjects(PROJECTS, true);
  assert.equal(featured.length, 5);
  assert.equal(featured[0].title, 'THE CONSTRUCT: NOT FOUND');
  assert.equal(featured[4].title, 'MAKE IT POP');
  assert.ok(all.length > featured.length);
});

test('validateAmaQuestion enforces non-empty and length boundaries', () => {
  assert.equal(validateAmaQuestion('   ').valid, false);
  assert.equal(validateAmaQuestion('hi?').valid, false);
  assert.equal(validateAmaQuestion('a'.repeat(241)).valid, false);
  assert.equal(validateAmaQuestion('Favorite keyboard switches?').valid, true);
});

test('createAmaEntry produces formatted entry with guest fallback', () => {
  const entry = createAmaEntry(
    '  What editor theme do you use?  ',
    '',
    new Date('2026-12-16T10:00:00Z')
  );
  assert.equal(entry.question, 'What editor theme do you use?');
  assert.equal(entry.askedBy, 'Guest');
  assert.equal(entry.date, 'DEC 2026');
});
