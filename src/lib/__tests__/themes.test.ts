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

describe('finding pictures by theme name', () => {
  it('knows a theme by its name or an everyday word for it', async () => {
    const { themesFor } = await import('../data');
    expect(themesFor('hayvan')).toEqual(['Hayvanlar']);
    expect(themesFor('Hayvanlar')).toEqual(['Hayvanlar']);
    expect(themesFor('renk')).toEqual(['Renkler']);
    expect(themesFor('yemek')).toEqual(['Yiyecek']);
    expect(themesFor('meyve')).toEqual(['Meyveler']);
    expect(themesFor('mutfak')).toEqual(['Mutfak']);
    expect(themesFor('mahalle')).toEqual(['Mahallede']);
    expect(themesFor('kıyafet')).toEqual(['Giyim']);
    expect(themesFor('soru')).toEqual(['Sorular']);
    expect(themesFor('hafta')).toEqual(['Günler']);
    expect(themesFor('sıfat')).toEqual(['Nasıl bir şey']);
    expect(themesFor('aile')).toEqual(['Aile']);
    expect(themesFor('meslek')).toEqual(['Meslekler']);
    expect(themesFor('mola')).toEqual(['Mola ve sıra']);
    expect(themesFor('sohbet')).toEqual(['Sohbet']);
    expect(themesFor('hobi')).toEqual(['Spor ve hobi']);
    expect(themesFor('kış')).toEqual(['Hava']);
    expect(themesFor('spor')).toEqual(['Etkinlikler', 'Spor ve hobi']);
    expect(themesFor('tuvalet')).toEqual(['Tuvalet']);
    expect(themesFor('müzik')).toEqual(['Çalgılar']);
    expect(themesFor('ha')).toEqual([]); // too short to guess
    expect(themesFor('zürafa')).toEqual([]);
  });
});
