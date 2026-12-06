import { describe, expect, it } from 'vitest';
import { LIBRARY, THEMES, V2_PICTOS } from '../data';

describe('ready-made picture themes', () => {
  it('only lists pictures that exist, each once', () => {
    const all = THEMES.flatMap((t) => t.stems);
    for (const st of all) expect(V2_PICTOS.has(st), st).toBe(true);
    expect(new Set(all).size).toBe(all.length);
  });

  it('puts nearly every ready-made picture in a theme', () => {
    const without = LIBRARY.filter((i) => !i.theme).map((i) => i.label);
    expect(without).toEqual(['Kayboldu']);
  });
});
