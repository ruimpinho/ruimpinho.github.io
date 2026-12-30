import React, { FC, useRef, useState } from 'react';
import Flow from './Flow';
import { PhaseMap } from '../styles/components';
import { smartHome } from '../content';
import { summerDay } from '../utils/summerDay';

const { facts, returns, phases, brands, rooms, together, cameras } = smartHome;

// Solar energy that nothing used on the simulated day, without and with the automation, in kWh.
const kWh = (key: 'unused' | 'bought' | 'wasted') => summerDay.reduce((sum, period) => sum + period[key], 0) / 4000;
const before = kWh('unused');
const after = kWh('wasted');
const saved = Math.floor((1 - after / before) * 100);

// Both charts share the same day and scale, so they can be compared at a glance.
const watts = (value: number) => (value / 2500) * 230;
const layers = [
  { key: 'home', name: 'Fridge, lights and plugs' },
  { key: 'oven', name: 'Oven' },
  { key: 'heat', name: 'Water heater' },
  { key: 'used', name: 'EV charging' },
  { key: 'sent', name: 'Wasted' },
];
const DayChart: FC<{ automated?: boolean }> = ({ automated }) => {
  const shown = layers.filter(({ key }) => automated || key !== 'heat');
  return (
    <figure className="chart">
      <figcaption>
        <strong>{automated ? `After: ${after.toFixed(1)} kWh wasted` : `Before: ${before.toFixed(1)} kWh wasted, ${kWh('bought').toFixed(1)} kWh bought from the grid`}</strong>
        <span className="solar">Solar production</span>
        {shown.slice().reverse().map(({ key, name }) => <span key={key} className={key}>{name}</span>)}
      </figcaption>
      <svg
        viewBox="0 0 640 290" role="img"
        aria-label={automated
          ? 'Simulated summer day with the automation, in watts. The water heater runs from 10:00 to 11:45 while the EV charges with fewer amps. The EV slows down when the oven is on and when clouds pass, so almost all the solar production is used.'
          : 'The same day without the automation, in watts. The EV charges at a fixed 5 A, buys energy from the grid when clouds pass and leaves part of the midday peak unused.'}
      >
        {[0, 500, 1000, 1500, 2000, 2500].map((tick) => (
          <g key={tick}><line x1="46" x2="640" y1={255 - watts(tick)} y2={255 - watts(tick)} /><text x="40" y={259 - watts(tick)} textAnchor="end">{tick}</text></g>
        ))}
        {summerDay.map(({ time, solar, home, oven, heater, ev, amps, fixed, unused, wasted }, i) => {
          let top = 255;
          const lost = automated ? wasted : unused;
          return (
            <g key={time}>
              {[home, oven, automated ? heater : 0, automated ? ev : fixed, lost].map((value, layer) => {
                if (!value) return null;
                top -= watts(value);
                return <rect key={layers[layer].key} className={layers[layer].key} x={50 + i * 12.25} y={top} width="10.75" height={watts(value)} />;
              })}
              {i % 8 === 0 && <text x={i ? 50 + i * 12.25 : 46} y="279" textAnchor={i ? 'middle' : 'start'}>{time}</text>}
              <rect className="hit" x={49 + i * 12.25} y="25" width="12.25" height="230">
                <title>{`${time}: solar ${solar} W, ${automated ? `EV ${ev} W (${amps} A), water heater ${heater} W` : `EV ${fixed} W`}, oven ${oven} W, rest of the home ${home} W, wasted ${lost} W`}</title>
              </rect>
            </g>
          );
        })}
        <polyline points={summerDay.map(({ solar }, i) => `${55.4 + i * 12.25},${255 - watts(solar)}`).join(' ')} />
        {automated && (
          <g className="on-fill">
            <text x="191" textAnchor="middle"><tspan x="191" y="172">Water</tspan><tspan x="191" dy="17">heater</tspan></text>
            <text x="313" y="196" textAnchor="middle">Oven</text>
          </g>
        )}
        <g className="callout"><text x="440" y="38" textAnchor="middle">Clouds</text></g>
      </svg>
      <p className="note">{automated ? smartHome.day.after : smartHome.day.before}</p>
    </figure>
  );
};

const SmartHome: FC = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(rooms[0]);
  const show = (room: typeof open) => { setOpen(room); dialog.current?.showModal(); };
  const shot = (room: typeof open) => (
    <button key={room.image} type="button" className="shot" onClick={() => show(room)} aria-label={`Enlarge: ${room.name}`}>
      <img src={room.image} alt={`${room.name} dashboard`} loading="lazy" width="1280" height="799" />
      <span><strong>{room.name}</strong>{room.text}</span>
    </button>
  );

  return (
    <>
      <figure className="flow"><Flow /></figure>
      {shot(rooms[0])}
      <ul className="numbers-row">{[...facts, [`${saved}%`, 'less solar surplus wasted, in a simulated summer day']].map(([value, label]) => <li key={label}><strong>{value}</strong>{label}</li>)}</ul>

      <section>
        <h2>Automated ROI for your solar installation</h2>
        <p className="stat"><strong>{smartHome.roi.value}</strong>{smartHome.roi.text}</p>
        <ul className="split">{returns.map(({ name, text }) => <li key={name}><strong>{name}</strong>{text}</li>)}</ul>
        <p className="note">{smartHome.roiNote}</p>
      </section>

      <section>
        <h2>Steps I followed</h2>
        <PhaseMap>
          {phases.map(({ name, items }, i) => (
            <li key={name}>
              <div className="ring"><h3>{name}</h3><span className="number">{i + 1}</span></div>
              <ul>{items.map(([title, text]) => <li key={title}><strong>{title}</strong>{text}</li>)}</ul>
            </li>
          ))}
        </PhaseMap>
        <ul className="brands" aria-label="Integrated technologies">
          {brands.map(([name, logo]) => <li key={name}><img src={`/integrations/${logo}.png`} alt="" width="28" height="28" loading="lazy" />{name}</li>)}
        </ul>
      </section>

      <section>
        <h2>An interface for every room</h2>
        <p className="lead">I designed the dashboards myself. Each area has its own illustrated background and only the controls it needs. Select a screen to enlarge it.</p>
        <div className="shots-grid">{rooms.slice(1).map(shot)}</div>
        <p className="note">Security, people and location details are blurred or left out on purpose.</p>
      </section>

      <section>
        <h2>Everything works together</h2>
        <p className="lead">Home Assistant brings all the devices into one system that decides, acts and keeps me informed.</p>
        <ul className="split">{together.map(({ name, text }) => <li key={name}><strong>{name}</strong>{text}</li>)}</ul>
        <h3>A summer day with passing clouds</h3>
        <DayChart />
        <DayChart automated />
        <p className="note">{smartHome.day.note}</p>
      </section>

      <section>
        <h2>Cameras and AI</h2>
        {cameras.map((text) => <p className="lead" key={text}>{text}</p>)}
      </section>

      <dialog ref={dialog} className="lightbox" aria-label={open.name} onClick={() => dialog.current?.close()}>
        <img src={open.image} alt={`${open.name} dashboard`} />
        <button type="button" autoFocus>Close</button>
      </dialog>
    </>
  );
};

export default SmartHome;
