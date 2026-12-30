import React, { FC, useRef, useState } from 'react';
import { Slides } from '../styles/components';
import { Arrow } from './Icon';

// Pictures and videos that scroll sideways, one at a time.
const Gallery: FC<{ label: string; id?: string; className?: string }> = ({ label, id, className = '', children }) => {
  const strip = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const total = React.Children.toArray(children).length;
  const go = (step: number) => {
    const el = strip.current;
    if (el) el.scrollTo({ left: ((current + step + total) % total) * el.clientWidth });
  };

  return (
    <Slides className={`slides ${className}`} id={id}>
      <div
        className="strip"
        ref={strip}
        tabIndex={0}
        role="group"
        aria-label={`${label}, scrollable`}
        onScroll={({ currentTarget: el }) => setCurrent(Math.round(el.scrollLeft / el.clientWidth))}
      >
        {children}
      </div>
      <div className="controls">
        <button type="button" className="previous" onClick={() => go(-1)} aria-label="Previous picture"><Arrow /></button>
        <span aria-live="polite">{current + 1} / {total}</span>
        <button type="button" onClick={() => go(1)} aria-label="Next picture"><Arrow /></button>
      </div>
    </Slides>
  );
};

export default Gallery;
