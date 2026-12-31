import React, { FC, PointerEvent, useEffect, useRef } from 'react';
import { ToolsBand } from '../styles/components';
import { tools } from '../content';
import { useReducedMotion } from '../utils/motion';

const SPEED = 28; // pixels per second

// Brand colours, shown only on the icon under the mouse. Black logos use the text colour.
const TONES: Record<string, string> = {
  jira: '#2684FF', confluence: '#2684FF', claude: '#D97757', miro: '#E8B400', trello: '#1D7FE0', microsoft: '#0091E2', powerbi: '#E0A800',
  salesforce: '#00A1E0', odoo: '#A2638F', grafana: '#F46800', docker: '#2496ED', kubernetes: '#326CE5', amazonaws: '#FF9900', microsoftazure: '#0091E2',
  git: '#F05032', react: '#149ECA', typescript: '#3178C6', javascript: '#DDBB00', nodedotjs: '#5FA04E', html5: '#E34F26', css3: '#2A86CF', sass: '#CC6699',
  bootstrap: '#8A5FD0', xcode: '#147EFB', sql: '#3E8ED0', csharp: '#8A63E6', python: '#4B8BBE', arduino: '#00979D', homeassistant: '#18BCF2', linux: '#E0A800',
};

// The list appears twice, so the row can loop without a visible jump. It can also be scrolled by hand.
const Row: FC<{ items: string[][]; direction: 1 | -1 }> = ({ items, direction }) => {
  const row = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const drag = useRef<{ x: number; left: number } | null>(null);

  useEffect(() => {
    const el = row.current;
    if (!el || still) return undefined;
    let frame = 0;
    let last = 0;
    let position = el.scrollLeft || (direction === 1 ? 0 : el.scrollWidth / 2);
    el.scrollLeft = position;

    const step = (time: number) => {
      const half = el.scrollWidth / 2;
      const elapsed = Math.min(time - last, 50);
      last = time;
      // Follow the visitor when they scroll the row themselves.
      if (Math.abs(el.scrollLeft - position) > 1.5) position = el.scrollLeft;
      if (!drag.current && !el.matches(':hover, :focus-visible')) position += (direction * SPEED * elapsed) / 1000;
      if (position >= half) position -= half;
      else if (position <= 0) position += half;
      el.scrollLeft = position;
      frame = requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame((time) => { last = time; step(time); });
    });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [direction, still]);

  const start = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current) event.currentTarget.scrollLeft = drag.current.left + drag.current.x - event.clientX;
  };
  const stop = () => { drag.current = null; };

  const list = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className={copy ? 'copy' : undefined}>
      {items.map(([name, icon]) => (
        <li key={name} style={{ '--tone': TONES[icon] } as React.CSSProperties}><svg width="26" height="26" fill="currentColor" aria-hidden="true"><use href={`/tools.svg#${icon}`} /></svg>{name}</li>
      ))}
    </ul>
  );

  return (
    <div className="row-band" ref={row} tabIndex={0} role="group" aria-label="Tools, scrollable" onPointerDown={start} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop}>
      {list(false)}{list(true)}
    </div>
  );
};

const Tools: FC = () => (
  <ToolsBand>
    <p>{tools.text}</p>
    {tools.rows.map((items, i) => <Row key={items[0][0]} items={items} direction={i % 2 ? -1 : 1} />)}
  </ToolsBand>
);

export default Tools;
