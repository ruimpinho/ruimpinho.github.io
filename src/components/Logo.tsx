import React, { FC } from 'react';

// The initials RP: the leg of the R runs under the P, with the same gap all around it. The colours follow the theme.
const Logo: FC = () => (
  <svg className="logo me-2" viewBox="2.3 2.3 44.2 35.7" width="42" height="34" fill="none" strokeWidth="3.4" aria-hidden="true">
    <path stroke="currentColor" d="M4 40V4H14.5a8.5 8.5 0 0 1 0 17H12L32 42" />
    <path className="inner" d="M29.3 28V4h7a8.5 8.5 0 0 1 0 17h-1.5" />
    <path className="foot" d="M27.6 27h3.4v7.3l-3.4-3.6z" />
  </svg>
);

export default Logo;
