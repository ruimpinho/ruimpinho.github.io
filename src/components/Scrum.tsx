import React, { FC } from 'react';
import { ScrumBoard } from '../styles/components';
import { scrum } from '../content';

// The Scrum cycle: backlog, sprint with its daily loop, increment and retrospective.
const Cycle: FC = () => (
  <svg className="cycle" viewBox="0 0 460 320" role="img" aria-label="Scrum cycle: the backlog feeds a sprint with a daily stand-up, which delivers an increment, followed by a review and a retrospective">
    <g className="line">
      <path d="M84 170h52M326 170h50" markerEnd="url(#tip)" />
      <path className="feedback" d="M412 218c0 78-60 84-182 84S44 296 44 222" markerEnd="url(#tip)" />
    </g>
    <g className="card"><rect x="12" y="136" width="64" height="18" rx="5" /><rect x="12" y="160" width="64" height="18" rx="5" /><rect x="12" y="184" width="64" height="18" rx="5" /></g>
    <circle className="ring" cx="232" cy="170" r="84" />
    <circle className="run sprint" cx="232" cy="170" r="84" pathLength="100" />
    <circle className="ring small" cx="232" cy="50" r="34" />
    <circle className="run daily" cx="232" cy="50" r="34" pathLength="100" />
    <rect className="done" x="384" y="140" width="58" height="58" rx="13" />
    <path className="tick" d="m401 170 9 9 17-19" />
    <g className="label">
      <text x="44" y="122">Backlog</text><text x="232" y="177" className="big">Sprint</text><text x="232" y="56">Daily</text>
      <text x="413" y="126">Increment</text><text x="232" y="288">Review and retrospective</text>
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
