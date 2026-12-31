import { describe, expect, it } from 'vitest';
import { seedWords } from '../data';
import { learnSentence, mostSaid } from '../predict';

describe('mostSaid', () => {
  const words = seedWords('genel');
  it('counts each word of the sentences said, most first, forms included', () => {
    let c = learnSentence(undefined, ['temel-ben', 'gunluk-su::suyu', 'core-istiyorum']);
    c = learnSentence(c, ['gunluk-su', 'core-istiyorum']);
    c = learnSentence(c, ['core-istiyorum']);
    const top = mostSaid(c, words, 12).map(({ word, n }) => [word.id, n]);
    expect(top).toEqual([['core-istiyorum', 3], ['gunluk-su', 2], ['temel-ben', 1]]);
  });
  it('leaves out hidden and deleted words, and is empty with nothing said', () => {
    expect(mostSaid(undefined, words)).toEqual([]);
    const c = learnSentence(undefined, ['temel-ben', 'silinmis-kelime']);
    const hidden = words.map((w) => (w.id === 'temel-ben' ? { ...w, hidden: true } : w));
    expect(mostSaid(c, hidden)).toEqual([]);
  });
});
