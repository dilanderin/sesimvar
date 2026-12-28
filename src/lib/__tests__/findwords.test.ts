import { describe, expect, it } from 'vitest';
import { findWords, seedWords } from '../data';

describe('Kelime ara (search the board words in Ayarlar)', () => {
  const words = seedWords('genel');

  it('finds words in any category by label, with Turkish letters', () => {
    expect(findWords(words, 'su').map((w) => w.label)).toContain('Su');
    expect(findWords(words, 'İLAÇ').map((w) => w.label)).toEqual(['İlaç']);
    expect(findWords(words, 'ılık')).toEqual([]);
  });

  it('leaves out the always-visible row and an empty query', () => {
    expect(findWords(words, 'evet')).toEqual([]);
    expect(findWords(words, '   ')).toEqual([]);
  });

  it('orders by category, then place', () => {
    const found = findWords(words, 'a');
    const cats = found.map((w) => w.category);
    const firstIndex = new Map<string, number>();
    cats.forEach((c, i) => firstIndex.has(c) || firstIndex.set(c, i));
    // each category is one block
    for (const [c, i] of firstIndex) expect(cats.lastIndexOf(c) - i + 1).toBe(cats.filter((x) => x === c).length);
  });
});
