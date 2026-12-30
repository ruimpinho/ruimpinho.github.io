import React, { FC } from 'react';
import { FlowChart } from '../styles/components';

const HUB = { x: 240, y: 163 };
const NODES = [
  { name: 'Solar panels', x: 60, y: 44, logo: 'solax' },
  { name: 'Shelly', x: 60, y: 152, logo: 'shelly' },
  { name: 'OMIE', x: 60, y: 260, logo: 'omie' },
  { name: 'Water heater', x: 240, y: 31, icon: 'M-12-16h24v28h-24zM-6 12v5M6 12v5M0-10c5 6 6 8 6 10a6 6 0 0 1-12 0c0-2 1-4 6-10z', out: true },
  { name: 'Lights', x: 240, y: 274, logo: 'ikea', out: true },
  { name: 'Car charging', x: 412, y: 44, logo: 'tesla', out: true, detail: ['Adaptive load', 'balancing'] },
  { name: 'Cameras', x: 412, y: 160, icon: 'M-16-9h21v18h-21zM5-3l11-6v18l-11-6' },
  { name: 'LLMs', x: 412, y: 260, text: 'AI', out: true },
];

// The integrations around the home hub. Wires run towards the hub, or away from what it controls.
const Flow: FC = () => (
  <FlowChart viewBox="0 -10 480 346" role="img" aria-label="Home Assistant connected to SolaX solar panels, Shelly, OMIE, a water heater, IKEA lights, Tesla car charging with adaptive load balancing, cameras and LLMs">
    {NODES.map(({ name, x, y, out }) => {
      if (x === HUB.x) return <path key={name} className="wire out" d={y < HUB.y ? `M${x} ${HUB.y - 46}V${y + 50}` : `M${x} ${HUB.y + 46}V${y - 29}`} />;
      const side = x < HUB.x ? 1 : -1;
      const from = `${x + side * 30} ${y}`;
      const to = `${HUB.x - side * 44} ${HUB.y}`;
      const bend = (HUB.x + x) / 2 - side * 10;
      return <path key={name} className={`wire ${out ? 'out' : ''}`} d={out ? `M${to}C${bend} ${HUB.y} ${bend} ${y} ${from}` : `M${from}C${bend} ${y} ${bend} ${HUB.y} ${to}`} />;
    })}
    <rect className="tile" x={HUB.x - 44} y={HUB.y - 44} width="88" height="88" rx="24" />
    <image href="/integrations/home-assistant.png" x={HUB.x - 31} y={HUB.y - 31} width="62" height="62" />
    {NODES.map(({ name, x, y, logo, icon, text, detail }) => (
      <g key={name} transform={`translate(${x} ${y})`}>
        <rect className="tile" x="-27" y="-27" width="54" height="54" rx="15" />
        {logo && <image href={`/integrations/${logo}.png`} x="-18" y="-18" width="36" height="36" />}
        {icon && <path className="icon" d={icon} />}
        {text && <text className="letters" y="7">{text}</text>}
        <text y="44">{name}</text>
        {detail?.map((line, i) => <text key={line} className="detail" y={60 + i * 15}>{line}</text>)}
      </g>
    ))}
  </FlowChart>
);

export default Flow;
