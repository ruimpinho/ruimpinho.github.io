import React, { AnchorHTMLAttributes, FC } from 'react';
import { Link } from 'react-router-dom';

// Pages of this site open in place; other websites open in a new tab.
const SiteLink: FC<AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }> = ({ href, children, ...rest }) => (
  href.startsWith('/')
    ? <Link to={href} {...rest}>{children}</Link>
    : <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
);

export default SiteLink;
