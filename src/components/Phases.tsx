import React, { FC } from 'react';
import { PhaseMap } from '../styles/components';
import { Phase } from '../content';

// The five phases of a project, from the idea to the close.
const Phases: FC<{ phases: Phase[] }> = ({ phases }) => (
  <PhaseMap>
    {phases.map(({ name, items }, i) => (
      <li key={name}>
        <div className="ring"><h3>{name}</h3><span className="number">{i + 1}</span></div>
        <ul>{items.map(([title, text]) => <li key={title}><strong>{title}</strong>{text}</li>)}</ul>
      </li>
    ))}
  </PhaseMap>
);

export default Phases;
