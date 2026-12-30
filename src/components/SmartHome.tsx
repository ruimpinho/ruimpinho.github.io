import React, { FC, useRef, useState } from 'react';
import Flow from './Flow';
import { smartHome } from '../content';

const { facts, steps, rooms, energy, morning, months, cameras } = smartHome;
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

// A real morning: the water heater runs in bursts, then the car takes over.
const watts = (value: number) => (value / 1500) * 200;
const MorningChart: FC = () => (
  <figure className="chart">
    <figcaption>
      <strong>A sunny December morning, in watts</strong>
      <span>Solar production</span><span className="heat">Water heater</span><span className="used">Car charging</span>
    </figcaption>
    <svg viewBox="0 0 640 250" role="img" aria-label="Solar production from 10:00 to 11:45. The water heater runs in bursts until about 11:10, then the car charges with the surplus.">
      {[0, 500, 1000, 1500].map((tick) => (
        <g key={tick}><line x1="46" x2="640" y1={215 - watts(tick)} y2={215 - watts(tick)} /><text x="40" y={219 - watts(tick)} textAnchor="end">{tick}</text></g>
      ))}
      {morning.solar.map((_, i) => {
        const x = 50 + i * 11.3;
        return (
          <g key={x}>
            <rect className="used" x={x} y={215 - watts(morning.car[i])} width="9.8" height={watts(morning.car[i])} />
            <rect className="heat" x={x} y={215 - watts(morning.car[i] + morning.heater[i])} width="9.8" height={watts(morning.heater[i])} />
          </g>
        );
      })}
      {['10:00', '10:30', '11:00', '11:30'].map((time, i) => <text key={time} x={50 + i * 169.5} y="238" textAnchor={i ? 'middle' : 'start'}>{time}</text>)}
      <polyline points={morning.solar.map((solar, i) => `${55 + i * 11.3},${215 - watts(solar)}`).join(' ')} />
    </svg>
    <p className="note">The water heater takes the surplus in bursts, then the car carries on from there. All seven 15-minute net metering periods closed between 0 and 22 Wh, so only about 2% of the energy produced was left for the grid.</p>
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
        <h2>Every watt has a job</h2>
        <div className="split">
          <ul>{energy.map(({ name, text }) => <li key={name}><strong>{name}</strong>{text}</li>)}</ul>
          <Flow />
        </div>
        <MorningChart />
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
