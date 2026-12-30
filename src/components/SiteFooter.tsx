import React, { FC } from 'react';

const SiteFooter: FC = () => (
  <footer className="site-footer" id="contact">
    <div className="wrap">
      <h2>Contact</h2>
      <a className="email" href="mailto:rmapinho@gmail.com">rmapinho@gmail.com</a>
      <ul>
        <li><a href="https://www.linkedin.com/in/rmapinho/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
        <li><a href="https://github.com/ruimpinho/" target="_blank" rel="noopener noreferrer">GitHub</a></li>
        <li><a href="/Rui-Pinho-CV.pdf" download>CV (PDF)</a></li>
      </ul>
      <p>Vale de Cambra, Aveiro, Portugal. 2027</p>
    </div>
  </footer>
);

export default SiteFooter;
