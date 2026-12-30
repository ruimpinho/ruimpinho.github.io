import React, { FC } from 'react';
import { PersonalCard } from '../styles/components';
import { personal, slug } from '../content';

const INPUTS = ['Solar panels', 'Energy meters', 'Market prices', 'Cameras'];
const OUTPUTS = ['Car charging', 'Energy reports', 'Security alerts'];
const inputY = (i: number) => 50 + i * 80;
const outputY = (i: number) => 70 + i * 100;

// What feeds the home hub and what it drives.
const Flow: FC = () => (
  <svg viewBox="0 0 520 340" role="img" aria-label={`${INPUTS.join(', ')} feed Home Assistant, which drives ${OUTPUTS.join(', ').toLowerCase()}`}>
    {INPUTS.map((name, i) => <path key={name} className="wire" d={`M150 ${inputY(i)}C200 ${inputY(i)} 190 170 222 170`} />)}
    {OUTPUTS.map((name, i) => <path key={name} className="wire out" d={`M298 170C330 170 320 ${outputY(i)} 370 ${outputY(i)}`} />)}
    <rect className="hub" x="216" y="126" width="88" height="88" rx="24" />
    <path className="house" d="M238 172l22-20 22 20M244 168v22h32v-22" />
    {INPUTS.map((name, i) => <g key={name}><rect className="node" x="10" y={inputY(i) - 22} width="140" height="44" rx="12" /><text x="80" y={inputY(i) + 5}>{name}</text></g>)}
    {OUTPUTS.map((name, i) => <g key={name}><rect className="node" x="370" y={outputY(i) - 22} width="140" height="44" rx="12" /><text x="440" y={outputY(i) + 5}>{name}</text></g>)}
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
