import React, { FC } from 'react';
import { PageContainer, HeroSection, TimelineSection, TimelineItem, Actions } from '../styles/components';
import { summary, experience } from '../content';
import ruipic from '../logo512.png';

const Home: FC = () => (
  <PageContainer>
    <HeroSection>
      <img src={ruipic} alt="Rui Pinho" />
      <h1>Rui Pinho</h1>
      <h2>Senior IT Project Manager</h2>
      <p>{summary}</p>
      <Actions>
        <a className="primary" href="/Rui-Pinho-CV.pdf" download>Download CV</a>
        <a href="https://www.linkedin.com/in/rmapinho/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="mailto:rmapinho@gmail.com">Email</a>
      </Actions>
    </HeroSection>

    <TimelineSection>
      <h2>Experience</h2>
      {experience.map((job) => (
        <TimelineItem key={job.company}>
          <div className="year">{job.years}</div>
          <div className="content">
            <h3>{job.role}</h3>
            <a href={job.url} target="_blank" rel="noopener noreferrer">{job.company}</a>
            <ul>{job.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </div>
        </TimelineItem>
      ))}
    </TimelineSection>
  </PageContainer>
);

export default Home;
