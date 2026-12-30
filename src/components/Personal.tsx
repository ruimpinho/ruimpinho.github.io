import React, { FC } from 'react';
import { PersonalCard } from '../styles/components';
import { personal, slug } from '../content';

const INPUTS = ['Solar panels', 'Energy meters', 'Market prices', 'Cameras'];
const OUTPUTS = ['Car charging', 'Energy reports', 'Security alerts'];
const inputY = (i: number) => 50 + i * 80;
const outputY = (i: number) => 70 + i * 100;
const LOGOS: Record<string, string> = { 'Energy meters': 'shelly', 'Market prices': 'omie', 'Car charging': 'tesla' };

const Node: FC<{ name: string; x: number; y: number }> = ({ name, x, y }) => (
  <g>
    <rect className="node" x={x} y={y - 24} width="150" height="48" rx="12" />
    {LOGOS[name] && <><rect className="tile" x={x + 7} y={y - 17} width="34" height="34" rx="8" /><image href={`/integrations/${LOGOS[name]}.png`} x={x + 10} y={y - 14} width="28" height="28" /></>}
    <text x={x + (LOGOS[name] ? 94 : 75)} y={y + 5}>{name}</text>
  </g>
);

// What feeds the home hub and what it drives.
const Flow: FC = () => (
  <svg viewBox="0 0 520 340" role="img" aria-label={`${INPUTS.join(', ')} feed Home Assistant, which drives ${OUTPUTS.join(', ').toLowerCase()}. Integrations include Tesla, Shelly and OMIE.`}>
    {INPUTS.map((name, i) => <path key={name} className="wire" d={`M152 ${inputY(i)}C200 ${inputY(i)} 190 170 222 170`} />)}
    {OUTPUTS.map((name, i) => <path key={name} className="wire out" d={`M298 170C330 170 320 ${outputY(i)} 370 ${outputY(i)}`} />)}
    <rect className="hub" x="216" y="126" width="88" height="88" rx="24" />
    <image href="/integrations/home-assistant.png" x="230" y="140" width="60" height="60" />
    {INPUTS.map((name, i) => <Node key={name} name={name} x={2} y={inputY(i)} />)}
    {OUTPUTS.map((name, i) => <Node key={name} name={name} x={368} y={outputY(i)} />)}
  </svg>
);

const Personal: FC = () => (
  <PersonalCard id={slug(personal.name)}>
    <div>
      <h3>{personal.name}</h3>
      <p className="when">{personal.year}</p>
      <p>{personal.text}</p>
      <ul>{personal.parts.map(({ name, text }) => <li key={name}><strong>{name}</strong>{text}</li>)}</ul>
    </div>
    <Flow />
  </PersonalCard>
);

export default Personal;
