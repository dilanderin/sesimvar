import { describe, expect, it } from 'vitest';
import { LIBRARY, planAddAll, seedWords, SLOTS_PER_CATEGORY } from '../data';

describe('Hepsini ekle (add a whole group of ready-made pictures)', () => {
  const words = seedWords('genel');
  const breaks = LIBRARY.filter((i) => i.theme === 'Mola ve sıra');

  it('puts each picture in the next free place and never moves a word', () => {
    const used = new Set(words.filter((w) => w.category === 'temel').map((w) => w.slot));
    const added = planAddAll(words, breaks, 'temel', 24);
    expect(added.map((w) => w.label)).toEqual(['Sıra bende', 'Mola', 'Yeter', 'Bir dakika', 'Rahat bırak']);
    for (const w of added) expect(used.has(w.slot)).toBe(false);
    expect(new Set(added.map((w) => w.slot)).size).toBe(added.length);
    expect(new Set(added.map((w) => w.id)).size).toBe(added.length);
    expect(added[0]).toMatchObject({ category: 'temel', say: 'sıra bende', hidden: false, picture: { kind: 'builtin', src: breaks[0].src } });
  });

  it('skips pictures already on the board and stops when the board is full', () => {
    const once = planAddAll(words, breaks, 'temel', 24);
    expect(planAddAll([...words, ...once], breaks, 'temel', 24)).toEqual([]);
    const freeOnPage1 = SLOTS_PER_CATEGORY - words.filter((w) => w.category === 'temel' && w.slot < SLOTS_PER_CATEGORY).length;
    expect(planAddAll(words, breaks, 'temel', SLOTS_PER_CATEGORY).length).toBe(Math.min(freeOnPage1, breaks.length));
  });
});
