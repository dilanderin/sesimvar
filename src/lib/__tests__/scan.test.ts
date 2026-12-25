import { describe, expect, it } from 'vitest';
import { scanRows, scanSelect, scanStep, type ScanState } from '../scan';

const box = (top: number, left: number, h = 100) => ({ top, bottom: top + h, left });

describe('switch scanning', () => {
  it('groups buttons into rows, left to right', () => {
    // Two cards of a row (slightly uneven tops), a small chip in the middle of the first row, a second row.
    const rects = [box(300, 400), box(10, 200, 40), box(0, 0), box(4, 500, 92), box(300, 0), box(30, 300, 40)];
    expect(scanRows(rects)).toEqual([[2, 1, 5, 3], [4, 0]]);
  });

  it('steps rows, then the buttons of the chosen row, and gives up after two rounds', () => {
    const rows = [[0, 1], [2, 3, 4]];
    let s: ScanState = { stage: 'rows', row: 0 };
    s = scanStep(s, rows);
    expect(s).toEqual({ stage: 'rows', row: 1 });
    expect(scanStep(s, rows)).toEqual({ stage: 'rows', row: 0 });

    const sel = scanSelect(s, rows);
    expect(sel.choose).toBeNull();
    s = sel.next;
    expect(s).toEqual({ stage: 'items', row: 1, item: 0, loops: 0 });
    for (let i = 0; i < 5; i++) s = scanStep(s, rows); // 1, 2, 0 (second round), 1, 2
    expect(s).toMatchObject({ stage: 'items', item: 2, loops: 1 });
    expect(scanSelect(s, rows)).toEqual({ next: { stage: 'rows', row: 0 }, choose: 4 });
    expect(scanStep(s, rows)).toEqual({ stage: 'rows', row: 1 }); // missed twice: back to rows
  });

  it('chooses a lone button at once and copes with a board that changed', () => {
    expect(scanSelect({ stage: 'rows', row: 1 }, [[0, 1], [2]])).toEqual({ next: { stage: 'rows', row: 0 }, choose: 2 });
    expect(scanStep({ stage: 'items', row: 5, item: 3, loops: 0 }, [[0]])).toEqual({ stage: 'rows', row: 0 });
    expect(scanSelect({ stage: 'items', row: 0, item: 9, loops: 0 }, [[0, 1]]).choose).toBe(1);
    expect(scanStep({ stage: 'rows', row: 0 }, [])).toEqual({ stage: 'rows', row: 0 });
  });
});

describe('scanning pauses when nobody presses', () => {
  it('pauses after three quiet rounds of the rows, never inside an open row', async () => {
    const { scanIdle, SCAN_ROUNDS_BEFORE_PAUSE } = await import('../scan');
    const rows = [[0, 1], [2], [3, 4]];
    let idle = 0;
    let steps = 0;
    for (;;) {
      const r = scanIdle(idle, { stage: 'rows', row: steps % rows.length }, rows);
      idle = r.idle;
      steps++;
      if (r.pause) break;
    }
    expect(steps).toBe(rows.length * SCAN_ROUNDS_BEFORE_PAUSE);
    expect(scanIdle(100, { stage: 'items', row: 0, item: 1, loops: 1 }, rows)).toEqual({ idle: 100, pause: false });
  });
});
