import React, { FC } from 'react';
import { FlowChart } from '../styles/components';

const HUB = { x: 320, y: 200 };
const INPUTS = [
  { name: 'Solar panels', logo: 'solax' },
  { name: 'Energy meters', logo: 'shelly' },
  { name: 'Market prices', logo: 'omie' },
  { name: 'Weather forecast', logo: 'ipma' },
  { name: 'Home security', image: '/integrations/home-security.svg' },
];
// Not a source of data: it works with the hub, in both directions.
const AI = { name: 'AI models', detail: 'Voice and personal alerts', x: HUB.x, y: 400 };
const OUTPUTS = [
  { name: 'EV charging', logo: 'tesla', detail: 'Adaptive load balancing' },
  { name: 'Water heater', icon: 'M-12-16h24v28h-24zM-6 12v5M6 12v5M0-10c5 6 6 8 6 10a6 6 0 0 1-12 0c0-2 1-4 6-10z' },
  { name: 'Lights', logo: 'ikea' },
  { name: 'Phone alerts', icon: 'M-9-17h18a3 3 0 0 1 3 3v28a3 3 0 0 1-3 3h-18a3 3 0 0 1-3-3v-28a3 3 0 0 1 3-3zM-3 12h6' },
  { name: 'Detailed reports', icon: 'M-15-17h30v34h-30zM-8 9v-7M0 9v-15M8 9v-11' },
];

interface Node { name: string; logo?: string; image?: string; icon?: string; text?: string; detail?: string; x: number; y: number }
// Five on each side, from top to bottom. The first output has a second line of text, so more room follows it.
const place = (nodes: Omit<Node, 'x' | 'y'>[], x: number, rows: number[]): Node[] => nodes.map((node, i) => ({ ...node, x, y: rows[i] }));
const left = place(INPUTS, 82, [50, 143, 236, 329, 422]);
const right = place(OUTPUTS, 558, [50, 158, 246, 334, 422]);

// What the home senses and knows comes in on the left; what it controls goes out on the right.
const Flow: FC = () => (
  <FlowChart viewBox="0 0 640 476" role="img" aria-label={`Home Assistant takes information from ${INPUTS.map(({ name }) => name).join(', ')}, controls or produces ${OUTPUTS.map(({ name }) => name).join(', ')}, and works with ${AI.name} for ${AI.detail.toLowerCase()}`}>
    {left.map(({ name, x, y }) => <path key={name} className="wire" d={`M${x + 32} ${y}C${x + 120} ${y} ${HUB.x - 130} ${HUB.y} ${HUB.x - 56} ${HUB.y}`} />)}
    {right.map(({ name, x, y }) => <path key={name} className="wire out" d={`M${HUB.x + 56} ${HUB.y}C${HUB.x + 130} ${HUB.y} ${x - 120} ${y} ${x - 32} ${y}`} />)}
    <path className="wire ai" d={`M${AI.x} ${HUB.y + 90}V${AI.y - 42}`} />
    <rect className="tile" x={HUB.x - 52} y={HUB.y - 52} width="104" height="104" rx="28" />
    <image href="/integrations/home-assistant.png" x={HUB.x - 37} y={HUB.y - 37} width="74" height="74" />
    <text x={HUB.x} y={HUB.y + 76}>Home Assistant</text>
    {[...left, ...right, { ...AI, text: 'AI' } as Node].map(({ name, x, y, logo, image, icon, text, detail }) => (
      <g key={name} transform={`translate(${x} ${y - 8})`}>
        <rect className="tile" x="-27" y="-27" width="54" height="54" rx="15" />
        {logo && <image href={`/integrations/${logo}.png`} x="-18" y="-18" width="36" height="36" />}
        {image && <image href={image} x="-18" y="-18" width="36" height="36" />}
        {icon && <path className="icon" d={icon} />}
        {text && <text className="letters" y="7">{text}</text>}
        <text y="45">{name}</text>
        {detail && <text className="detail" y="61">{detail}</text>}
      </g>
    ))}
  </FlowChart>
);

export default Flow;
