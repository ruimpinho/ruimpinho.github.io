import React from 'react';
import { Container } from './styles';
import { Icon, icons } from '../Icon';

const year = Math.max(2027, new Date().getFullYear());
const pages = [['Experience', '/home'], ['Projects', '/projects'], ['About', '/about'], ['Contact', '/contact']];

const toTop = () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
};

// It sits outside the router, so the links use the hash directly.
const Footer: React.FC = () => (
  <Container>
    <p>Rui Pinho, {year}</p>
    <nav aria-label="Footer">
      {pages.map(([name, path]) => <a key={path} href={`#${path}`}>{name}</a>)}
    </nav>
    <div className="actions">
      <a href="https://www.linkedin.com/in/rmapinho/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon path={icons.linkedin} /></a>
      <a href="https://github.com/ruimpinho/" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon path={icons.github} /></a>
      <button type="button" className="top" onClick={toTop}>
        Back to top
        <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 10V2M2.5 5.5 6 2l3.5 3.5" /></svg>
      </button>
    </div>
  </Container>
);

export default Footer;
