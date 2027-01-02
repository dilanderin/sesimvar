import { describe, expect, it } from 'vitest';
import { seedWords } from '../data';
import { FORM_WORD_IDS, formBefore, wordForms } from '../forms';
import type { Word } from '../data';

describe('word forms', () => {
  const seeds = [...seedWords('genel'), ...seedWords('zeki')];
  const ids = new Set(seeds.map((w) => w.id));

  it('only refers to words that exist on the board', () => {
    for (const id of FORM_WORD_IDS) expect(ids.has(id), id).toBe(true);
  });

  it('has distinct forms that differ from the base word', () => {
    for (const w of seeds) {
      const forms = wordForms(w);
      expect(new Set(forms).size, w.id).toBe(forms.length);
      expect(forms.includes(w.say), w.id).toBe(false);
    }
  });

  it('gets the tricky Turkish ones right', () => {
    const byId = (id: string) => wordForms({ id });
    expect(byId('gunluk-su')).toContain('suyu');
    expect(byId('vucut-karin')[0]).toBe('karnım');
    expect(byId('vucut-kol')[0]).toBe('kolum');
    expect(byId('eylem-gel')).toContain('gelme');
    expect(byId('gunluk-acıktım')).toEqual([]); // words without forms: hold does nothing
  });

  it('has "o yaptı" (third person past) for every action', () => {
    expect(wordForms({ id: 'eylem-gel' })).toContain('geldi');
    expect(wordForms({ id: 'eylem-yap' })).toContain('yaptı');
    expect(wordForms({ id: 'eylem-git' })).toContain('gitti');
    expect(wordForms({ id: 'ekran-izle' })).toContain('izledi');
  });

  it('gives forms to action words added from Hazır resimler, found by the word', () => {
    expect(wordForms({ id: 'w-ic-abc123', say: 'iç' })).toContain('içti');
    expect(wordForms({ id: 'w-ye-abc123', say: 'Ye' })).toContain('yedi');
    expect(wordForms({ id: 'w-zurafa-1', say: 'zürafa' })).toEqual([]);
  });

  it('gives ready-made things, foods and places their forms (2026-12-13)', () => {
    expect(wordForms({ id: 'w-bardak-1', say: 'Bardak' })).toEqual(['bardağı', 'bardağa', 'bardakta', 'bardağım']);
    expect(wordForms({ id: 'w-kitap-1', say: 'kitap' })).toContain('kitabı');
    expect(wordForms({ id: 'w-saat-1', say: 'Saat' })).toContain('saati');
    expect(wordForms({ id: 'w-simit-1', say: 'simit' })).toContain('simidi');
    expect(wordForms({ id: 'w-market-1', say: 'Market' })).toEqual(['markete', 'markette', 'marketten', 'marketi']);
    expect(wordForms({ id: 'w-dis-macunu-1', say: 'Diş macunu' })).toContain('diş macununu');
    expect(wordForms({ id: 'w-kedi-1', say: 'Kedi' })).toContain('kediler');
    expect(wordForms({ id: 'w-mutfak-1', say: 'Mutfak' })[0]).toBe('mutfağa');
    expect(wordForms({ id: 'w-eczane-1', say: 'Eczane' })[0]).toBe('eczaneye');
    expect(wordForms({ id: 'w-corap-1', say: 'Çorap' })).toEqual(['çorabı', 'çoraba', 'çorapta', 'çorabım']);
    expect(wordForms({ id: 'w-bin-1', say: 'Bin' })).toEqual(['biniyorum', 'bindim', 'bindi', 'binsin', 'binme']);
    expect(wordForms({ id: 'w-cis-1', say: 'Çiş' })).toContain('çişim geldi');
    expect(wordForms({ id: 'w-cuma-1', say: 'Cuma' })).toEqual(['cuma günü', 'cumaya', 'cumadan']);
    expect(wordForms({ id: 'w-surup-1', say: 'Şurup' })[0]).toBe('şurubu');
    expect(wordForms({ id: 'w-abla-1', say: 'Abla' })).toEqual(['ablam', 'ablama', 'ablamı', 'ablamla']);
    expect(wordForms({ id: 'w-sofor-1', say: 'Şoför' })[0]).toBe('şoföre');
    expect(wordForms({ id: 'w-tamir-1', say: 'Tamir et' })[1]).toBe('tamir ettim');
    expect(wordForms({ id: 'w-balik-1', say: 'Balık tut' })[1]).toBe('balık tuttum');
    expect(wordForms({ id: 'w-yagmurluk-1', say: 'Yağmurluk' })[0]).toBe('yağmurluğu');
    expect(wordForms({ id: 'w-uzgun-1', say: 'üzgün' })[0]).toBe('üzgünüm');
    expect(wordForms({ id: 'w-dis-1', say: 'Diş fırçala' })[1]).toBe('dişlerimi fırçaladım');
    expect(wordForms({ id: 'duygu-mutlu', say: 'mutlu' })[0]).toBe('mutluyum');
    expect(wordForms({ id: 'temel-ben', say: 'ben' })[0]).toBe('bana');
    expect(wordForms({ id: 'gunluk-aciktim', say: 'acıktım' })).toContain('acıktın mı');
    expect(wordForms({ id: 'lib-x', say: 'buzdolabı' })).toContain('buzdolabında');
    expect(wordForms({ id: 'lib-y', say: 'reklam' })).toContain('reklamı geç');
    expect(wordForms({ id: 'w-topla-1', say: 'Topla' })[0]).toBe('topluyorum');
    expect(wordForms({ id: 'w-soyle-1', say: 'Söyle' })[0]).toBe('söylüyorum');
    expect(wordForms({ id: 'w-in-1', say: 'İn' })[0]).toBe('iniyorum'); // Turkish dotted İ lowercases to i
    expect(wordForms({ id: 'w-tisort-1', say: 'Tişört' })).toContain('tişörtüm');
  });

  it('gives the 2026-12-08 verbs their forms, but not a person called Gül', () => {
    expect(wordForms({ id: 'w-kos-1', say: 'Koş', category: 'eylem' })).toContain('koştu');
    expect(wordForms({ id: 'w-zipla-1', say: 'Zıpla', category: 'eylem' })).toContain('zıpladım');
    expect(wordForms({ id: 'w-gul-1', say: 'Gül', category: 'eylem' })).toContain('güldü');
    expect(wordForms({ id: 'w-gul-2', say: 'Gül', category: 'kisiler' })).toEqual([]);
  });

  it('says "Kolum acıyor" for Kol + acıyor, and leaves everything else alone', () => {
    const kol = { id: 'vucut-kol', say: 'kol' } as Word;
    expect(formBefore({ word: kol }, { say: 'acıyor' })).toBe('kolum');
    expect(formBefore({ word: { id: 'vucut-karin', say: 'karın' } as Word }, { say: 'acıyor' })).toBe('karnım');
    expect(formBefore({ word: { id: 'w-goz-1', say: 'göz' } as Word }, { say: 'kaşınıyor' })).toBe('gözüm');
    expect(formBefore({ word: kol }, { say: 'ver' })).toBeUndefined(); // not about pain
    expect(formBefore({ word: kol, form: 'kollarım' }, { say: 'acıyor' })).toBeUndefined(); // chosen form stays
    expect(formBefore({ word: { id: 'gunluk-su', say: 'su' } as Word }, { say: 'acıyor' })).toBeUndefined();
    // 2026-12-10 body parts and states
    expect(formBefore({ word: { id: 'w-burun-1', say: 'Burun' } as Word }, { say: 'akıyor' })).toBe('burnum');
    expect(formBefore({ word: { id: 'w-mide-1', say: 'Mide' } as Word }, { say: 'bulanıyor' })).toBe('midem');
    expect(formBefore({ word: { id: 'vucut-bas', say: 'baş' } as Word }, { say: 'dönüyor' })).toBe('başım');
    expect(formBefore({ word: { id: 'w-parmak-1', say: 'Parmak' } as Word }, { say: 'uyuştu' })).toBe('parmağım');
  });
});
