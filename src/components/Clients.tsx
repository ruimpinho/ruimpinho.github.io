import React, { FC } from 'react';
import { ClientLogos } from '../styles/components';
import { experience } from '../content';

type List = NonNullable<typeof experience[number]['clients']>;

const Clients: FC<{ label: string; clients: List }> = ({ label, clients }) => (
  <ClientLogos>
    <small>{label}</small>
    <ul>
      {clients.map(({ name, logo, width, height, tone }) => (
        <li key={name} title={name}>
          {logo
            ? <span className="logo" role="img" aria-label={name} style={{ width, height, WebkitMaskImage: `url(/clients/${logo})`, maskImage: `url(/clients/${logo})`, '--tone': tone } as React.CSSProperties} />
            : name}
        </li>
      ))}
    </ul>
  </ClientLogos>
);

export default Clients;
