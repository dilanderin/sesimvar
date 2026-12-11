import { describe, expect, it, vi } from 'vitest';

vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => undefined, removeItem: () => undefined });
const { FAVORITES_LIMIT, addFavorite, clearHistory, getState, rememberSentence, toggleFavorite, upgradeState } = await import('../store');

describe('starred sentences', () => {
  it('stars and unstars a sentence, newest first', () => {
    toggleFavorite(['gunluk-su', 'core-istiyorum']);
    toggleFavorite(['gunluk-tuvalet::tuvalete', 'core-istiyorum']);
    expect(getState().favorites).toEqual([
      ['gunluk-tuvalet::tuvalete', 'core-istiyorum'],
      ['gunluk-su', 'core-istiyorum'],
    ]);
    toggleFavorite(['gunluk-su', 'core-istiyorum']);
    expect(getState().favorites).toEqual([['gunluk-tuvalet::tuvalete', 'core-istiyorum']]);
  });

  it('keeps them when the recent sentences are cleared, and after an update', () => {
    rememberSentence(['gunluk-su']);
    clearHistory();
    expect(getState().history).toEqual([]);
    expect(getState().favorites).toHaveLength(1);
    expect(upgradeState(getState()).favorites).toEqual(getState().favorites);
  });

  it('keeps the list to a sensible size', () => {
    for (let i = 0; i < FAVORITES_LIMIT + 5; i++) toggleFavorite([`w-x-${i}`]);
    expect(getState().favorites!.length).toBe(FAVORITES_LIMIT);
  });

  it('adds a sentence made in Ayarlar on top, once, without saying it', () => {
    addFavorite(['vucut-bas::başım', 'w-donuyor-1']);
    addFavorite(['vucut-bas::başım', 'w-donuyor-1']);
    const favs = getState().favorites!;
    expect(favs[0]).toEqual(['vucut-bas::başım', 'w-donuyor-1']);
    expect(favs.filter((f) => f.join('|') === 'vucut-bas::başım|w-donuyor-1')).toHaveLength(1);
    expect(getState().history[0]).not.toEqual(['vucut-bas::başım', 'w-donuyor-1']);
    addFavorite([]);
    expect(getState().favorites!.length).toBe(favs.length);
  });
});
