import React, { FC, useRef, useState } from 'react';
import Flow from './Flow';
import { smartHome } from '../content';
import { summerDay } from '../utils/summerDay';

const { facts, steps, rooms, together, months, cameras } = smartHome;
const MAX = 400;
const height = (kwh: number) => (kwh / MAX) * 200;

// Solar energy per month, split between what stayed at home and what went to the grid.
const SolarChart: FC = () => (
  <figure className="chart">
    <figcaption>
      <strong>Solar energy in 2026, kWh per month</strong>
      <span className="used">Used at home</span><span className="sent">Sent to the grid</span>
    </figcaption>
    <svg viewBox="0 0 640 250" role="img" aria-label="Monthly solar energy in 2026. About three quarters of it was used at home.">
      {[0, 100, 200, 300, 400].map((tick) => (
        <g key={tick}><line x1="38" x2="640" y1={215 - height(tick)} y2={215 - height(tick)} /><text x="30" y={219 - height(tick)} textAnchor="end">{tick}</text></g>
      ))}
      {months.map(([name, solar, sent], i) => {
        const x = 50 + i * 49;
        return (
          <g key={name}>
            <title>{`${name}: ${solar} kWh produced, ${solar - sent} used at home, ${sent} sent to the grid`}</title>
            <rect className="used" x={x} y={215 - height(solar - sent)} width="32" height={height(solar - sent)} />
            <rect className="sent" x={x} y={213 - height(solar)} width="32" height={height(sent)} />
            <text x={x + 16} y="238" textAnchor="middle">{name}</text>
          </g>
        );
      })}
    </svg>
  </figure>
);

// How the automation shares a summer day between the big consumers. Simulated, and labelled as such.
const watts = (value: number) => (value / 2500) * 230;
const layers = [
  { key: 'home', name: 'Fridge, lights and plugs' },
  { key: 'oven', name: 'Oven' },
  { key: 'heat', name: 'Water heater' },
  { key: 'used', name: 'Car charging' },
];
const SummerChart: FC = () => (
  <figure className="chart">
    <figcaption>
      <strong>A summer day with clouds, in watts (simulated example)</strong>
      <span>Solar production</span>
      {layers.slice().reverse().map(({ key, name }) => <span key={key} className={key}>{name}</span>)}
    </figcaption>
    <svg viewBox="0 0 640 290" role="img" aria-label="Simulated summer day. The water heater runs from 10:00 to 11:30 while the car takes the rest. The car pauses while the oven is on at lunchtime, slows down when clouds pass in the afternoon and speeds up again when the sun returns.">
      {[0, 500, 1000, 1500, 2000, 2500].map((tick) => (
        <g key={tick}><line x1="46" x2="640" y1={255 - watts(tick)} y2={255 - watts(tick)} /><text x="40" y={259 - watts(tick)} textAnchor="end">{tick}</text></g>
      ))}
      {summerDay.map(({ time, solar, home, oven, heater, car, amps }, i) => {
        let top = 255;
        return (
          <g key={time}>
            {[home, oven, heater, car].map((value, layer) => {
              if (!value) return null;
              top -= watts(value);
              return <rect key={layers[layer].key} className={layers[layer].key} x={50 + i * 12.25} y={top} width="10.75" height={watts(value)} />;
            })}
            {i % 8 === 0 && <text x={i ? 50 + i * 12.25 : 46} y="279" textAnchor={i ? 'middle' : 'start'}>{time}</text>}
            <rect className="hit" x={49 + i * 12.25} y="25" width="12.25" height="230">
              <title>{`${time}: solar ${solar} W, car ${car} W (${amps} A), water heater ${heater} W, oven ${oven} W, rest of the home ${home} W`}</title>
            </rect>
          </g>
        );
      })}
      <polyline points={summerDay.map(({ solar }, i) => `${55.4 + i * 12.25},${255 - watts(solar)}`).join(' ')} />
      <g className="on-fill">
        <text x="185" y="185" textAnchor="middle">Hot water</text>
        <text x="314" y="150" textAnchor="middle">Oven</text>
      </g>
      <g className="callout"><text x="425" y="38" textAnchor="middle">Clouds</text></g>
    </svg>
    <p className="note">Hot water is ready by 11:30. At lunchtime the oven needs the solar power, so the car pauses instead of drawing from the grid. When a cloud passes, the car charges with fewer amps, and it speeds up again when the sun comes back.</p>
    <p className="note">This day is simulated with the rules of my automation. On a real December morning, seven 15-minute net metering periods in a row closed between 0 and 22 Wh.</p>
    <details>
      <summary>Show the figures</summary>
      <div className="figures">
        <table>
          <thead><tr>{['Time', 'Solar', 'Car', 'Water heater', 'Oven', 'Rest of the home'].map((name) => <th key={name} scope="col">{name}</th>)}</tr></thead>
          <tbody>{summerDay.filter((_, i) => i % 2 === 0).map(({ time, solar, car, amps, heater, oven, home }) => (
            <tr key={time}><th scope="row">{time}</th><td>{solar} W</td><td>{car} W ({amps} A)</td><td>{heater} W</td><td>{oven} W</td><td>{home} W</td></tr>
          ))}</tbody>
        </table>
      </div>
    </details>
  </figure>
);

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
      {shot(rooms[0])}
      <ul className="numbers-row">{facts.map(([value, label]) => <li key={label}><strong>{value}</strong>{label}</li>)}</ul>

      <section>
        <h2>From A to Z, on my own</h2>
        <ol className="steps">{steps.map(({ name, text }) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ol>
      </section>

      <section>
        <h2>An interface for every room</h2>
        <p className="lead">I designed the dashboards myself. Each room has its own illustrated background and only the controls it needs. Select a screen to enlarge it.</p>
        <div className="shots-grid">{rooms.slice(1).map(shot)}</div>
        <p className="note">Security, people and location details are blurred or left out on purpose.</p>
      </section>

      <section>
        <h2>Everything works together</h2>
        <p className="lead">Home Assistant brings all the devices into one system that decides, acts and keeps me informed.</p>
        <div className="split">
          <ul>{together.map(({ name, text }) => <li key={name}><strong>{name}</strong>{text}</li>)}</ul>
          <Flow />
        </div>
        <h3>Energy as an example</h3>
        <SummerChart />
        <SolarChart />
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
