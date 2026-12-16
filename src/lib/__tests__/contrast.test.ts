import { describe, expect, it } from 'vitest';
import { DAY, NIGHT, highContrast } from '../theme';

describe('high contrast', () => {
  it('turns grey hints into the full text colour and keeps everything else', () => {
    for (const t of [DAY, NIGHT]) {
      const c = highContrast(t);
      expect(c.contrast).toBe(true);
      expect(c.muted).toBe(t.text);
      expect(c.bg).toBe(t.bg);
      expect(c.oku).toBe(t.oku);
      expect(t.contrast).toBeUndefined(); // the normal theme is untouched
    }
  });
});
