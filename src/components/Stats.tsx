import React, { FC, useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../utils/motion';
import { StatsGrid } from '../styles/components';
import { stats } from '../content';

const Count: FC<{ to: number }> = ({ to }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(reducedMotion() ? to : 0);

  useEffect(() => {
    if (reducedMotion() || !ref.current) return undefined;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, now - start) / 1400);
        setValue(Math.round(to * (1 - (1 - t) ** 4)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [to]);

  return <span ref={ref}>{value}</span>;
};

const Stats: FC = () => (
  <StatsGrid>
    {stats.map(({ prefix, value, suffix, label }) => (
      <li key={label}>
        <strong role="img" aria-label={`${prefix}${value}${suffix}`}>{prefix}<Count to={value} />{suffix}</strong>
        <span>{label}</span>
      </li>
    ))}
  </StatsGrid>
);

export default Stats;
