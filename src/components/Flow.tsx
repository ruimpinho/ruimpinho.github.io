import React, { FC } from 'react';
import { FlowChart } from '../styles/components';

const HUB = { x: 320, y: 238 };
const INPUTS = [
  { name: 'Solar panels', logo: 'solax' },
  { name: 'Energy meters', logo: 'shelly' },
  { name: 'Market prices', logo: 'omie' },
  { name: 'Cameras', icon: 'M-16-9h21v18h-21zM5-3l11-6v18l-11-6' },
  { name: 'LLMs', text: 'AI' },
];
const OUTPUTS = [
  { name: 'Car charging', logo: 'tesla', detail: 'Adaptive load balancing' },
  { name: 'Water heater', icon: 'M-12-16h24v28h-24zM-6 12v5M6 12v5M0-10c5 6 6 8 6 10a6 6 0 0 1-12 0c0-2 1-4 6-10z' },
  { name: 'Lights', logo: 'ikea' },
  { name: 'Phone alerts', icon: 'M-9-17h18a3 3 0 0 1 3 3v28a3 3 0 0 1-3 3h-18a3 3 0 0 1-3-3v-28a3 3 0 0 1 3-3zM-3 12h6' },
];

interface Node { name: string; logo?: string; icon?: string; text?: string; detail?: string; x: number; y: number }
const column = (nodes: Omit<Node, 'x' | 'y'>[], x: number, step: number): Node[] => (
  nodes.map((node, i) => ({ ...node, x, y: HUB.y + (i - (nodes.length - 1) / 2) * step }))
);
const left = column(INPUTS, 82, 88);
const right = column(OUTPUTS, 558, 104);

// What the home senses and knows comes in on the left; what it controls goes out on the right.
const Flow: FC = () => (
  <FlowChart viewBox="0 0 640 476" role="img" aria-label={`Home Assistant takes information from ${INPUTS.map(({ name }) => name).join(', ')}, and controls ${OUTPUTS.map(({ name }) => name).join(', ')}`}>
    {left.map(({ name, x, y }) => <path key={name} className="wire" d={`M${x + 32} ${y}C${x + 120} ${y} ${HUB.x - 130} ${HUB.y} ${HUB.x - 56} ${HUB.y}`} />)}
    {right.map(({ name, x, y }) => <path key={name} className="wire out" d={`M${HUB.x + 56} ${HUB.y}C${HUB.x + 130} ${HUB.y} ${x - 120} ${y} ${x - 32} ${y}`} />)}
    <rect className="tile" x={HUB.x - 52} y={HUB.y - 52} width="104" height="104" rx="28" />
    <image href="/integrations/home-assistant.png" x={HUB.x - 37} y={HUB.y - 37} width="74" height="74" />
    <text x={HUB.x} y={HUB.y + 76}>Home Assistant</text>
    {[...left, ...right].map(({ name, x, y, logo, icon, text, detail }) => (
      <g key={name} transform={`translate(${x} ${y - 8})`}>
        <rect className="tile" x="-27" y="-27" width="54" height="54" rx="15" />
        {logo && <image href={`/integrations/${logo}.png`} x="-18" y="-18" width="36" height="36" />}
        {icon && <path className="icon" d={icon} />}
        {text && <text className="letters" y="7">{text}</text>}
        <text y="45">{name}</text>
        {detail && <text className="detail" y="61">{detail}</text>}
      </g>
    ))}
  </FlowChart>
);

export default Flow;
