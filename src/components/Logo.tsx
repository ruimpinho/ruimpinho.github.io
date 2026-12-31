import React, { FC } from 'react';

// The initials RP: the leg of the R runs under the P, with the same gap all around it. The colours follow the theme.
const Logo: FC = () => (
  <svg className="logo" viewBox="0 0 47.7 36" width="30.5" height="23" fill="none" aria-hidden="true">
    <path stroke="currentColor" strokeWidth="5" d="M2.5 36V2.5H13a8 8 0 0 1 0 16H7.2" />
    <path fill="currentColor" d="M7.2 16L14.1 16L33.1 36L26.2 36z" />
    <path className="inner" strokeWidth="5" d="M28.2 25.01V2.5H37.2a8 8 0 0 1 0 16H32.9" />
    <path className="foot" d="M25.7 24.52L30.7 24.52L30.7 30.28L25.7 25.02z" />
  </svg>
);

export default Logo;
