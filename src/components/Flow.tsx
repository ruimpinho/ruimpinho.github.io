import React, { FC } from 'react';
import { FlowChart } from '../styles/components';

const HUB = { x: 240, y: 140 };
const NODES = [
  { name: 'Solar panels', x: 60, y: 44, icon: 'M-15 13l5-24h20l5 24zM-12.5 1h25M0-11v24' },
  { name: 'Shelly', x: 60, y: 138, logo: 'shelly' },
  { name: 'OMIE', x: 60, y: 232, logo: 'omie' },
  { name: 'Car charging', x: 412, y: 40, logo: 'tesla', out: true, detail: ['Adaptive load', 'balancing'] },
  { name: 'Cameras', x: 412, y: 150, icon: 'M-16-9h21v18h-21zM5-3l11-6v18l-11-6' },
  { name: 'LLMs', x: 412, y: 232, text: 'AI', out: true },
];

// The integrations around the home hub. Wires run towards the hub, or away from what it controls.
const Flow: FC = () => (
  <FlowChart viewBox="0 0 480 290" role="img" aria-label="Home Assistant connected to solar panels, Shelly, OMIE, Tesla car charging with adaptive load balancing, cameras and LLMs">
    {NODES.map(({ name, x, y, out }) => {
      const side = x < HUB.x ? 1 : -1;
      const from = `${x + side * 30} ${y}`;
      const to = `${HUB.x - side * 44} ${HUB.y}`;
      const bend = (HUB.x + x) / 2 - side * 10;
      return <path key={name} className={`wire ${out ? 'out' : ''}`} d={out ? `M${to}C${bend} ${HUB.y} ${bend} ${y} ${from}` : `M${from}C${bend} ${y} ${bend} ${HUB.y} ${to}`} />;
    })}
    <rect className="tile" x={HUB.x - 44} y={HUB.y - 44} width="88" height="88" rx="24" />
    <image href="/integrations/home-assistant.png" x={HUB.x - 31} y={HUB.y - 31} width="62" height="62" />
    <text x={HUB.x} y={HUB.y + 66}>Home Assistant</text>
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
