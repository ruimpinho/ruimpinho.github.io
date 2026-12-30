import React, { FC } from 'react';

const SiteHeader: FC<{ isDark: boolean; toggleTheme: () => void }> = ({ isDark, toggleTheme }) => (
  <header className="site-header">
    <div className="wrap">
      <a className="brand" href="#top">Rui Pinho</a>
      <nav aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a href="#background">Background</a>
        <a href="#contact">Contact</a>
      </nav>
      <button type="button" onClick={toggleTheme}>{isDark ? 'Light mode' : 'Dark mode'}</button>
    </div>
  </header>
);

export default SiteHeader;
