import { flushSync } from 'react-dom';

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Applies a state change inside a native View Transition, or directly where that isn't supported.
export function withTransition(update: () => void) {
  if (!document.startViewTransition || reducedMotion()) {
    update();
    return null;
  }
  return document.startViewTransition(() => flushSync(update));
}
