/** Switch scanning ("Tarama"): the pure parts, kept apart so they can be tested.
 *  Buttons are grouped into rows by where they sit on the screen, then a
 *  highlight steps row by row and, inside the chosen row, button by button. */

export interface ScanRect {
  top: number;
  bottom: number;
  left: number;
}

/** Group items into rows (top to bottom, each row left to right). An item
 *  joins a row when its vertical centre lies within that row's first item. */
export function scanRows(rects: ScanRect[]): number[][] {
  const order = rects.map((_, i) => i).sort((a, b) => rects[a].top - rects[b].top || rects[a].left - rects[b].left);
  const rows: { top: number; bottom: number; items: number[] }[] = [];
  for (const i of order) {
    const r = rects[i];
    const mid = (r.top + r.bottom) / 2;
    const row = rows.find((x) => mid >= x.top && mid <= x.bottom);
    if (row) row.items.push(i);
    else rows.push({ top: r.top, bottom: r.bottom, items: [i] });
  }
  return rows.map((x) => x.items.sort((a, b) => rects[a].left - rects[b].left));
}

export type ScanState = { stage: 'rows'; row: number } | { stage: 'items'; row: number; item: number; loops: number };

/** One step of the highlight. Inside a row it goes round twice at most, then
 *  back to stepping rows, so a missed chance never leaves the person stuck. */
export function scanStep(s: ScanState, rows: number[][]): ScanState {
  if (!rows.length) return { stage: 'rows', row: 0 };
  if (s.stage === 'rows') return { stage: 'rows', row: (s.row + 1) % rows.length };
  const len = rows[s.row]?.length ?? 0;
  if (!len) return { stage: 'rows', row: 0 };
  const item = s.item + 1;
  if (item < len) return { ...s, item };
  return s.loops >= 1 ? { stage: 'rows', row: s.row } : { ...s, item: 0, loops: s.loops + 1 };
}

/** The switch was pressed. Returns the next state and, when a button is
 *  chosen, its index (a row with one button chooses it at once). */
export function scanSelect(s: ScanState, rows: number[][]): { next: ScanState; choose: number | null } {
  const row = rows[s.row];
  if (!row?.length) return { next: { stage: 'rows', row: 0 }, choose: null };
  if (s.stage === 'rows') {
    if (row.length === 1) return { next: { stage: 'rows', row: 0 }, choose: row[0] };
    return { next: { stage: 'items', row: s.row, item: 0, loops: 0 }, choose: null };
  }
  return { next: { stage: 'rows', row: 0 }, choose: row[Math.min(s.item, row.length - 1)] };
}

/** Full rounds of the rows without a press before scanning pauses by itself,
 *  so the highlight does not keep flashing when nobody is using the board.
 *  The next press only wakes it (from the first row); it never chooses. */
export const SCAN_ROUNDS_BEFORE_PAUSE = 3;

/** Count a step the highlight took by itself; returns the new count and
 *  whether scanning should now pause. Only row steps count, so a person who
 *  opened a row is never cut off mid-choice. */
export function scanIdle(idle: number, s: ScanState, rows: number[][]): { idle: number; pause: boolean } {
  if (s.stage !== 'rows' || !rows.length) return { idle, pause: false };
  const next = idle + 1;
  return { idle: next, pause: next >= rows.length * SCAN_ROUNDS_BEFORE_PAUSE };
}
