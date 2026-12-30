import React, { FC, useState } from 'react';
import { ToolsBand } from '../styles/components';
import { tools } from '../content';

// The list appears twice, so the band can loop without a visible jump. Without motion it is a plain list.
const Tools: FC = () => {
  const [paused, setPaused] = useState(false);
  const list = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className={copy ? 'copy' : undefined}>
      {tools.items.map(([name, icon]) => (
        <li key={name}><svg width="26" height="26" fill="currentColor" aria-hidden="true"><use href={`/tools.svg#${icon}`} /></svg>{name}</li>
      ))}
    </ul>
  );

  return (
    <ToolsBand>
      <p>{tools.text}</p>
      <div className={`band ${paused ? 'paused' : ''}`}><div className="track">{list(false)}{list(true)}</div></div>
      <button type="button" onClick={() => setPaused(!paused)}>{paused ? 'Play' : 'Pause'}</button>
    </ToolsBand>
  );
};

export default Tools;
