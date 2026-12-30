import React, { FC, useRef, useState } from 'react';
import DayChart from './DayChart';
import Flow from './Flow';
import { Arrow } from './Icon';
import Phases from './Phases';
import { smartHome } from '../content';

const { facts, returns, phases, integrations, rooms, together, cameras } = smartHome;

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
      <ul className="numbers-row">{facts.map(([value, label]) => <li key={label}><strong>{value}</strong>{label}</li>)}</ul>

      <section>
        <h2>Automated ROI for your solar installation</h2>
        <p className="stat"><strong>{smartHome.roi.value}</strong>{smartHome.roi.text}</p>
        <ul className="split">{returns.map(({ name, text }) => <li key={name}><strong>{name}</strong>{text}</li>)}</ul>
        <p className="note">{smartHome.roiNote}</p>
      </section>

      <section>
        <h2>Project phases</h2>
        <Phases phases={phases} />
      </section>

      <section>
        <h2>Integrations I use</h2>
        <p className="lead">Everything runs on <a href="https://www.home-assistant.io/" target="_blank" rel="noopener noreferrer">Home Assistant</a>, an open source platform. These are some of the integrations that connect it to my devices and data.</p>
        <div className="integrations">
          {integrations.map(({ title, items }) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>
                {items.map(([name, logo, url, use]) => (
                  <li key={name}>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      <img src={`/integrations/${logo}.png`} alt="" width="40" height="40" loading="lazy" />
                      <span><strong>{name}<Arrow /></strong>{use}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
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
