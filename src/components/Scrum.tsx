import React, { FC } from 'react';
import { ScrumBoard } from '../styles/components';
import { scrum } from '../content';

// The Scrum cycle: backlog, sprint with its daily loop, value that grows with each increment, and retrospective.
const Cycle: FC = () => (
  <svg className="cycle" viewBox="0 0 490 320" role="img" aria-label="Scrum cycle: the backlog feeds a sprint with a daily stand-up, which delivers more value with each increment, followed by a review and a retrospective">
    <g className="line">
      <path d="M84 170h52M326 170h42" markerEnd="url(#tip)" />
      <path className="feedback" d="M427 222c0 76-66 80-196 80S44 296 44 222" markerEnd="url(#tip)" />
    </g>
    <g className="card"><rect x="12" y="136" width="64" height="18" rx="5" /><rect x="12" y="160" width="64" height="18" rx="5" /><rect x="12" y="184" width="64" height="18" rx="5" /></g>
    <circle className="ring" cx="232" cy="170" r="84" />
    <circle className="run sprint" cx="232" cy="170" r="84" pathLength="100" />
    <circle className="ring small" cx="232" cy="50" r="34" />
    <circle className="run daily" cx="232" cy="50" r="34" pathLength="100" />
    <rect className="market" x="378" y="130" width="98" height="80" rx="13" />
    <path className="area" d="M390 190L402 178L412 184L426 163L437 170L450 149L464 142V198H390Z" />
    <path className="rise" d="M390 190L402 178L412 184L426 163L437 170L450 149L464 142" pathLength="100" />
    <g className="label">
      <text x="44" y="122">Backlog</text><text x="232" y="177" className="big">Sprint</text><text x="232" y="56">Daily</text>
      <text x="427" y="118">Value</text><text x="232" y="288">Review and retrospective</text>
    </g>
    <defs><marker id="tip" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M1 1l7 4-7 4" /></marker></defs>
  </svg>
);

const Scrum: FC = () => (
  <ScrumBoard>
    <div>
      <h3>{scrum.title}</h3>
      <p className="where">{scrum.where}</p>
      <p>{scrum.text}</p>
      <ul>{scrum.events.map(({ name, text }) => <li key={name}><strong>{name}</strong>{text}</li>)}</ul>
      <p>{scrum.today}</p>
    </div>
    <Cycle />
  </ScrumBoard>
);

export default Scrum;
