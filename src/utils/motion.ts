import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const KEY = 'motion';
const CHANGE = 'motion-change';

export const systemReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const paused = () => { try { return localStorage.getItem(KEY) === 'off'; } catch { return false; } };

// True when the device asks for less motion, or when the visitor paused the animations in the footer.
export const reducedMotion = () => systemReduced() || (typeof document !== 'undefined' && document.documentElement.classList.contains('still'));

// The class stops everything drawn with CSS; the parts drawn with code listen for the change.
const apply = (still: boolean) => document.documentElement.classList.toggle('still', still);
if (typeof document !== 'undefined') apply(paused());

export function setStill(still: boolean) {
  try { localStorage.setItem(KEY, still ? 'off' : 'on'); } catch { /* the choice then lasts for this visit */ }
  apply(still);
  window.dispatchEvent(new Event(CHANGE));
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(reducedMotion);
  useEffect(() => {
    const update = () => setReduced(reducedMotion());
    window.addEventListener(CHANGE, update);
    return () => window.removeEventListener(CHANGE, update);
  }, []);
  return reduced;
}

// Applies a state change inside a native View Transition, or directly where that isn't supported.
export function withTransition(update: () => void) {
  if (!document.startViewTransition || reducedMotion()) {
    update();
    return null;
  }
  return document.startViewTransition(() => flushSync(update));
}
