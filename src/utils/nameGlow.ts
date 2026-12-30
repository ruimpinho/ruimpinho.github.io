import { PointerEvent } from 'react';

// The light position and size are registered as lengths, so CSS can ease them and the light glides behind the pointer.
if (typeof CSS !== 'undefined' && 'registerProperty' in CSS) {
  ['--x', '--y', '--r'].forEach((name) => {
    try {
      CSS.registerProperty({ name, syntax: '<length>', inherits: false, initialValue: '0px' });
    } catch { /* already registered */ }
  });
}

const words = (event: PointerEvent<HTMLElement>) => [...event.currentTarget.querySelectorAll<HTMLElement>('span')];

// A light that follows the pointer across the name and only colours the letters around it.
const nameGlow = {
  onPointerMove: (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') return;
    words(event).forEach((word) => {
      const { left, top } = word.getBoundingClientRect();
      word.style.setProperty('--x', `${event.clientX - left}px`);
      word.style.setProperty('--y', `${event.clientY - top}px`);
      word.style.setProperty('--r', '1.15em');
    });
  },
  onPointerLeave: (event: PointerEvent<HTMLElement>) => words(event).forEach((word) => word.style.setProperty('--r', '0px')),
};

export default nameGlow;
