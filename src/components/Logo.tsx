import React, { FC } from 'react';

// The initials RP as parallel tracks: the R outside and the P inside. The colours follow the theme.
const Logo: FC = () => (
  <svg className="logo me-2" viewBox="2.3 2.3 36 35.7" width="36" height="35.7" fill="none" strokeWidth="3.4" strokeLinejoin="round" aria-hidden="true">
    <path stroke="currentColor" strokeLinejoin="miter" d="M4 40V4H24" />
    <path stroke="currentColor" d="M24 4a11 11 0 0 1 3.5 21.4L38.3 41.4" />
    <path className="inner" strokeLinejoin="miter" d="M10.8 40V10.8H24a4.2 4.2 0 0 1 0 8.4H10.8" />
  </svg>
);

export default Logo;
