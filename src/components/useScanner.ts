import { useEffect, useRef, type RefObject } from 'react';
import { scanIdle, scanRows, scanSelect, scanStep, type ScanState } from '../lib/scan';
import { unlockAudio } from '../lib/speech';

/** Switch scanning ("Tarama", Ayarlar → Görünüm), for someone who can press
 *  one big switch but not reach every card. A highlight steps through the
 *  board's buttons row by row; pressing the switch picks the row, then the
 *  button. The switch is a tap anywhere on the board, or Space / Enter from
 *  a Bluetooth switch or keyboard. The settings gear keeps working as usual.
 *  Off (stepMs 0) the board behaves exactly as without this hook.
 *  `onLight` is called with the first button each time the highlight moves on
 *  by itself (for "Sesli tarama"), not right after a choice, so it never talks
 *  over the word just chosen.
 *  After a few quiet rounds it pauses (nothing lit); the next press wakes it. */
export function useScanner(root: RefObject<HTMLElement | null>, stepMs: number, onLight?: (el: HTMLElement) => void) {
  const lightRef = useRef(onLight);
  lightRef.current = onLight;
  useEffect(() => {
    const main = root.current;
    if (!stepMs || !main) return;
    const board: HTMLElement = main;

    let state: ScanState = { stage: 'rows', row: 0 };
    let rows: HTMLElement[][] = [];
    let lit: HTMLElement[] = [];
    let timer: ReturnType<typeof setTimeout> | null = null;
    let ourClick = false;
    let lastSelect = 0;
    let idle = 0;
    let paused = false;

    const isGear = (el: Element | null) => !!el?.closest('button')?.getAttribute('aria-label')?.startsWith('Ayarlar');

    /** The buttons a finger could press right now: on screen, enabled, not
     *  under a popup's backdrop (the point test finds those) and not the gear. */
    const collect = () => {
      const view = main.getBoundingClientRect();
      const els: HTMLElement[] = [];
      const rects = [];
      for (const el of main.querySelectorAll<HTMLElement>('button:not(:disabled):not([aria-disabled="true"])')) {
        if (isGear(el)) continue;
        const r = el.getBoundingClientRect();
        if (r.width < 8 || r.height < 8) continue;
        const x = Math.min(Math.max(r.left + r.width / 2, view.left + 1), view.right - 1);
        const y = Math.min(Math.max(r.top + r.height / 2, view.top + 1), view.bottom - 1);
        const hit = document.elementFromPoint(x, y);
        if (!hit || !(el === hit || el.contains(hit))) continue;
        els.push(el);
        rects.push({ top: r.top, bottom: r.bottom, left: r.left });
      }
      rows = scanRows(rects).map((row) => row.map((i) => els[i]));
      if (state.row >= rows.length) state = { stage: 'rows', row: 0 };
    };

    const paint = () => {
      for (const el of lit) el.classList.remove('kb-scan');
      const row = rows[state.row] ?? [];
      lit = state.stage === 'rows' ? row : row[state.item] ? [row[state.item]] : [];
      for (const el of lit) el.classList.add('kb-scan');
    };

    const schedule = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(tick, stepMs);
    };

    function tick() {
      collect();
      const idx = rows.map((r) => r.map((_, i) => i));
      state = scanStep(state, idx);
      const quiet = scanIdle(idle, state, idx);
      idle = quiet.idle;
      if (quiet.pause) {
        // Nobody is pressing: stop flashing until the next press.
        paused = true;
        state = { stage: 'rows', row: 0 };
        for (const el of lit) el.classList.remove('kb-scan');
        lit = [];
        board.classList.add('kb-scan-paused');
        return;
      }
      paint();
      if (lit[0]) lightRef.current?.(lit[0]);
      schedule();
    }

    const select = () => {
      unlockAudio(); // iOS lets sound start only from a touch or key press
      const now = Date.now();
      if (now - lastSelect < 250) return; // a switch that bounces counts once
      lastSelect = now;
      idle = 0;
      collect();
      if (paused) {
        // Waking up only: start again from the first row, choose nothing.
        paused = false;
        main.classList.remove('kb-scan-paused');
        state = { stage: 'rows', row: 0 };
        paint();
        if (lit[0]) lightRef.current?.(lit[0]);
        schedule();
        return;
      }
      const { next, choose } = scanSelect(state, rows.map((r) => r.map((_, i) => i)));
      const el = choose === null ? null : rows[state.row]?.[choose];
      state = next;
      if (el) {
        ourClick = true;
        try {
          el.click();
        } finally {
          ourClick = false;
        }
        // The click may open or close a popup: look again before lighting.
        setTimeout(() => {
          collect();
          paint();
        }, 0);
      }
      collect();
      paint();
      // A row was opened: say its first button (a chosen word speaks for itself).
      if (!el && lit[0]) lightRef.current?.(lit[0]);
      schedule();
    };

    // A touch on the board is the switch: it never reaches the cards.
    const onPointer = (e: Event) => {
      if (ourClick || !(e.target instanceof Node) || !main.contains(e.target)) return;
      if (isGear(e.target as Element)) return;
      e.preventDefault();
      e.stopPropagation();
      if (e.type === 'pointerdown') select();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) select();
    };

    const blocked = ['pointerdown', 'pointerup', 'click', 'dblclick', 'contextmenu'];
    for (const t of blocked) document.addEventListener(t, onPointer, true);
    window.addEventListener('keydown', onKey, true);
    main.classList.add('kb-scanning');
    collect();
    paint();
    schedule();

    return () => {
      if (timer) clearTimeout(timer);
      for (const t of blocked) document.removeEventListener(t, onPointer, true);
      window.removeEventListener('keydown', onKey, true);
      for (const el of lit) el.classList.remove('kb-scan');
      main.classList.remove('kb-scanning', 'kb-scan-paused');
    };
  }, [root, stepMs]);
}
