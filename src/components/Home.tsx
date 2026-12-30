import React, { FC } from 'react';
import { Link } from 'react-router-dom';
import Journey from './Journey';
import Stats from './Stats';
import { Arrow, Icon, icons } from './Icon';
import { summary, projects } from '../content';

const Home: FC = () => (
  <>
    <section className="cover">
      <svg className="cover-path" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M -20 430 C 160 430, 270 215, 520 230 S 800 690, 1040 560 S 1240 120, 1460 190" /></svg>
      <h1><span>Rui</span><span>Pinho</span></h1>
      <img className="cover-portrait" src="/portrait.avif" alt="Rui Pinho" width="1000" height="1000" />
      <div className="cover-text">
        <h2>Senior IT Project Manager</h2>
        <p>{summary}</p>
        <div className="cover-links">
          <a className="solid" href="/Rui-Pinho-CV.pdf" download>Download CV</a>
          <a href="https://www.linkedin.com/in/rmapinho/" target="_blank" rel="noopener noreferrer"><Icon path={icons.linkedin} />LinkedIn</a>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </section>

    <Journey />

    <section className="numbers" aria-label="In numbers"><Stats /></section>

    <section className="latest">
      <h2>What I am building now</h2>
      <div>
        {projects.slice(0, 2).map((p) => (
          <Link key={p.name} to="/projects">
            <img src={p.image} alt="" loading="lazy" />
            <span>{p.name}<Arrow /></span>
          </Link>
        ))}
      </div>
      <Link className="more" to="/projects">See all projects<Arrow /></Link>
    </section>
  </>
);

export default Home;
