import React, { FC, useEffect, useRef, useState } from 'react';
import { smartHome } from '../content';
import { summerDay } from '../utils/summerDay';

const HEIGHT = 255;
const pixels = (watts: number) => (watts / 3500) * 230;
const layers = [
  { key: 'home', name: 'Fridge, lights, plugs and residual consumption' },
  { key: 'oven', name: 'Oven' },
  { key: 'heat', name: 'Water heater' },
  { key: 'used', name: 'EV charging' },
  { key: 'sent', name: 'Wasted' },
];

// One simulated day: the bars move from how it was to how the automation runs it.
const DayChart: FC = () => {
  const [automated, setAutomated] = useState(false);
  const figure = useRef<HTMLElement>(null);
  const chosen = useRef(false);
  const choose = (value: boolean) => { chosen.current = true; setAutomated(value); };

  // The first time the chart is on screen, show the change once.
  useEffect(() => {
    if (!figure.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearTimeout(timer);
      if (!entry.isIntersecting) return;
      timer = window.setTimeout(() => { if (!chosen.current) setAutomated(true); observer.disconnect(); }, 2000);
    }, { threshold: 0.7 });
    observer.observe(figure.current);
    return () => { window.clearTimeout(timer); observer.disconnect(); };
  }, []);

  return (
    <figure className="chart" ref={figure}>
      <div className="switch" role="group" aria-label="Compare the same day">
        <button type="button" aria-pressed={!automated} onClick={() => choose(false)}>Before</button>
        <button type="button" aria-pressed={automated} onClick={() => choose(true)}>After</button>
      </div>
      <figcaption>
        <span className="solar">Solar production</span>
        {layers.slice().reverse().map(({ key, name }) => <span key={key} className={key}>{name}</span>)}
      </figcaption>
      <svg
        viewBox="0 0 640 290" role="img"
        aria-label={automated
          ? 'Simulated summer day with the automation, in watts. The water heater runs between 10:00 and 13:00 when there is sun, and the EV charges with fewer amps during clouds, so almost all the solar production is used.'
          : 'The same day without the automation, in watts. The EV charges at a fixed 5 A and the water heater runs from 10:00 to 12:00 under clouds. Together they buy energy from the grid, while part of the later solar production is wasted.'}
      >
        {[0, 500, 1000, 1500, 2000, 2500, 3000].map((tick) => (
          <g key={tick}><line x1="46" x2="640" y1={HEIGHT - pixels(tick)} y2={HEIGHT - pixels(tick)} /><text x="40" y={HEIGHT + 4 - pixels(tick)} textAnchor="end">{tick}</text></g>
        ))}
        {summerDay.map(({ time, solar, home, oven, heater, ev, fixedHeater, fixedEv, unused, wasted }, i) => {
          const heat = automated ? heater : fixedHeater;
          const car = automated ? ev : fixedEv;
          const lost = automated ? wasted : unused;
          let top = HEIGHT;
          return (
            <g key={time}>
              {[home, oven, heat, car, lost].map((value, layer) => {
                top -= pixels(value);
                return <rect key={layers[layer].key} className={layers[layer].key} x={50 + i * 12.25} width="10.75" y={top} height={pixels(value)} style={{ y: `${top}px`, height: `${pixels(value)}px` } as React.CSSProperties} />;
              })}
              {i % 8 === 0 && <text x={i ? 50 + i * 12.25 : 46} y="279" textAnchor={i ? 'middle' : 'start'}>{time}</text>}
              <rect className="hit" x={49 + i * 12.25} y="10" width="12.25" height={HEIGHT - 10}>
                <title>{`${time}: solar ${solar} W, EV ${car} W, water heater ${heat} W, oven ${oven} W, rest of the home ${home} W`}</title>
              </rect>
            </g>
          );
        })}
        <polyline points={summerDay.map(({ solar }, i) => `${55.4 + i * 12.25},${HEIGHT - pixels(solar)}`).join(' ')} />
        <g className="on-fill">
          <text x="197" textAnchor="middle"><tspan x="197" y="200">Water</tspan><tspan x="197" dy="17">heater</tspan></text>
          <text x="319" y="188" textAnchor="middle">Oven</text>
          <text x="399" textAnchor="middle"><tspan x="399" y="200">EV</tspan><tspan x="399" dy="17">charging</tspan></text>
        </g>
        <g className="callout"><text x="452" y="50" textAnchor="middle">Clouds</text></g>
      </svg>
      <p className="note">{automated ? smartHome.day.after : smartHome.day.before}</p>
    </figure>
  );
};

export default DayChart;
