import React, { FC, useEffect, useRef, useState } from 'react';
import { Slides } from '../styles/components';
import { Arrow } from './Icon';
import { useReducedMotion } from '../utils/motion';

// Pictures and videos that scroll sideways, one at a time. With `auto`, they change by themselves.
const Gallery: FC<{ label: string; id?: string; className?: string; auto?: boolean }> = ({ label, id, className = '', auto, children }) => {
  const box = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const target = useRef(0);
  const settled = useRef<number>();
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const still = useReducedMotion();
  const total = React.Children.toArray(children).length;
  // Counting from the target, not from the scroll position, lets quick clicks add up.
  const go = (step: number) => {
    const el = strip.current;
    if (!el) return;
    const next = (target.current + step + total) % total;
    el.scrollTo({ left: next * el.clientWidth, behavior: (Math.abs(next - target.current) > 1 ? 'instant' : 'smooth') as ScrollBehavior });
    target.current = next;
    setCurrent(next);
  };
  const move = (step: number) => { setPlaying(false); go(step); };

  useEffect(() => () => window.clearTimeout(settled.current), []);

  useEffect(() => {
    if (auto) setPlaying(!still);
  }, [auto, still]);

  useEffect(() => {
    if (!playing || !box.current) return undefined;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.5 });
    observer.observe(box.current);
    const timer = window.setInterval(() => { if (visible && !document.hidden) go(1); }, 2000);
    return () => { window.clearInterval(timer); observer.disconnect(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  return (
    <Slides className={`slides ${className}`} id={id} ref={box}>
      <div
        className="strip"
        ref={strip}
        tabIndex={0}
        role="group"
        aria-label={`${label}, scrollable`}
        onPointerDown={() => setPlaying(false)}
        onWheel={(event) => { if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) setPlaying(false); }}
        onScroll={({ currentTarget: el }) => {
          window.clearTimeout(settled.current);
          settled.current = window.setTimeout(() => {
            target.current = Math.round(el.scrollLeft / el.clientWidth);
            setCurrent(target.current);
          }, 150);
        }}
      >
        {children}
      </div>
      <div className="controls">
        {auto && (
          <button type="button" className="pause" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause the slideshow' : 'Play the slideshow'}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d={playing ? 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z' : 'M8 5v14l11-7z'} /></svg>
          </button>
        )}
        <button type="button" className="previous" onClick={() => move(-1)} aria-label="Previous picture"><Arrow /></button>
        <span aria-live={playing ? 'off' : 'polite'}>{current + 1} / {total}</span>
        <button type="button" onClick={() => move(1)} aria-label="Next picture"><Arrow /></button>
      </div>
    </Slides>
  );
};

export default Gallery;
