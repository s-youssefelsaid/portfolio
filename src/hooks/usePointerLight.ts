import { useCallback } from 'react';
import type { PointerEvent } from 'react';

/** Writes pointer position into CSS variables (--px/--py and --lx/--ly) on the target element. */
export function usePointerLight() {
  return useCallback((e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = `${e.clientX - r.left}px`;
    const y = `${e.clientY - r.top}px`;
    el.style.setProperty('--px', x);
    el.style.setProperty('--py', y);
    el.style.setProperty('--lx', x);
    el.style.setProperty('--ly', y);
  }, []);
}
