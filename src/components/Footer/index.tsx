import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container, TopButton } from './styles';
import { Icon, icons } from '../Icon';
import { reducedMotion, setStill, systemReduced, useReducedMotion } from '../../utils/motion';
import { menu } from '../../menu';
import newTab from '../../utils/newTab';

const year = Math.max(2027, new Date().getFullYear());

const toTop = () => {
  window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
};

// Shown after one screen of scrolling, so short pages never get it. It rests above the footer.
const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <TopButton className={visible ? 'visible' : ''}>
      <button type="button" onClick={toTop} aria-label="Back to top" title="Back to top">
        <svg viewBox="0 0 12 12" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 10V2M2.5 5.5 6 2l3.5 3.5" /></svg>
      </button>
    </TopButton>
  );
};

// Stops everything that moves by itself. Devices that already ask for less motion do not need it.
const MotionButton: React.FC = () => {
  const still = useReducedMotion();
  if (systemReduced()) return null;
  return (
    <button type="button" onClick={() => setStill(!still)}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d={still ? 'M8 5v14l11-7z' : 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z'} /></svg>
      {still ? 'Play animations' : 'Pause animations'}
    </button>
  );
};

const Footer: React.FC = () => (
  <>
  <BackToTop />
  <Container>
    <p>Rui Pinho, {year}</p>
    <nav aria-label="Footer">
      {menu.map(({ name, path }) => <Link key={path} to={path}>{name}</Link>)}
    </nav>
    <div className="actions">
      <MotionButton />
      <a href="https://www.linkedin.com/in/rmapinho/" {...newTab} aria-label="LinkedIn"><Icon path={icons.linkedin} /></a>
      <a href="https://github.com/ruimpinho/" {...newTab} aria-label="GitHub"><Icon path={icons.github} /></a>
    </div>
  </Container>
  </>
);

export default Footer;
