import React, { FC, useRef } from 'react';
import { Slides } from '../styles/components';
import { Arrow } from './Icon';

// Pictures and videos that scroll sideways, one at a time.
const Gallery: FC<{ label: string }> = ({ label, children }) => {
  const strip = useRef<HTMLDivElement>(null);
  const next = () => {
    const el = strip.current;
    if (!el) return;
    const last = el.scrollLeft + el.clientWidth * 1.5 > el.scrollWidth;
    el.scrollTo({ left: last ? 0 : el.scrollLeft + el.clientWidth });
  };

  return (
    <Slides className="slides">
      <div className="strip" ref={strip} tabIndex={0} role="group" aria-label={`${label}, scrollable`}>{children}</div>
      <button type="button" onClick={next} aria-label="Next picture"><Arrow /></button>
    </Slides>
  );
};

export default Gallery;
