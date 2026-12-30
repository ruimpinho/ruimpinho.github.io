import React, { FC } from 'react';
import { PageContainer, Panel, TimelineSection, TimelineItem, Columns, Bar, StrengthsGrid } from '../styles/components';
import Roadmap from './Roadmap';
import Scrum from './Scrum';
import Tools from './Tools';
import { skills, languages, certifications, strengths } from '../content';

const Level: FC<{ name: string; level: number; note?: string }> = ({ name, level, note }) => (
  <Bar level={level}>
    <div><span>{name}</span>{note && <small>{note}</small>}</div>
    <div className="track" role="meter" aria-label={name} aria-valuemin={0} aria-valuemax={5} aria-valuenow={level}>
      <div />
    </div>
  </Bar>
);

const About: FC = () => {
  return (
    <PageContainer>
      <h1 className="page-title">How I work</h1>
      <Panel as={Columns}>
        <section id="skills">
          <h2>Skills</h2>
          {skills.map(([name, level]) => <Level key={name} name={name} level={level} />)}
        </section>
        <section id="languages">
          <h2>Languages</h2>
          {languages.map(([name, level, note]) => <Level key={name} name={name} level={level} note={note} />)}
          <h2>Certifications</h2>
          <ul>{certifications.map(({ name, url }) => <li key={name}><a href={url} target="_blank" rel="noopener noreferrer">{name}</a></li>)}</ul>
        </section>
      </Panel>

      <TimelineSection id="tools">
        <h2>Tools and technologies</h2>
        <Tools />
      </TimelineSection>

      <TimelineSection id="leadership">
        <h2>Leadership &amp; Business</h2>
        <StrengthsGrid>
          {strengths.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </StrengthsGrid>
      </TimelineSection>

      <TimelineSection id="scrum">
        <h2>Agile &amp; Scrum</h2>
        <Scrum />
      </TimelineSection>

      <TimelineSection id="roadmap">
        <h2>Career roadmap</h2>
        <Roadmap />
      </TimelineSection>


      <TimelineSection id="education" className="compact">
        <h2>Education</h2>
        <TimelineItem>
          <div className="job-meta">
            <div className="year">2010 - 2015</div>
            <a href="https://www.uc.pt/en/fctuc/df/teaching/biomedical-engineering/" target="_blank" rel="noopener noreferrer">
              <img src="/company-university-coimbra.png" alt="University of Coimbra" />
            </a>
          </div>
          <div className="content">
            <h3>MSc in Biomedical Engineering</h3>
            <a href="https://www.uc.pt/en/fctuc/df/teaching/biomedical-engineering/" target="_blank" rel="noopener noreferrer">University of Coimbra</a>
            <p>Specialization in Biomedical Instrumentation and Biomaterials.</p>
          </div>
        </TimelineItem>
      </TimelineSection>
    </PageContainer>
  );
};

export default About;
