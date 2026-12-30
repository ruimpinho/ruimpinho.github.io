import React, { FC, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageContainer, Panel, TimelineSection, TimelineItem, ProjectsGrid, ProjectCard, Columns, Bar, Chips, StrengthsGrid } from '../styles/components';
import { Arrow } from './Icon';
import Flow from './Flow';
import Roadmap from './Roadmap';
import Scrum from './Scrum';
import Tools from './Tools';
import Video from './Video';
import { withTransition } from '../utils/motion';
import { skills, languages, certifications, projects, strengths, slug } from '../content';

const Level: FC<{ name: string; level: number; note?: string }> = ({ name, level, note }) => (
  <Bar level={level}>
    <div><span>{name}</span>{note && <small>{note}</small>}</div>
    <div className="track" role="meter" aria-label={name} aria-valuemin={0} aria-valuemax={5} aria-valuenow={level}>
      <div />
    </div>
  </Bar>
);

const topics = ['All', ...new Set(projects.flatMap((p) => p.topics))];

const Projects: FC<{ topic: string; setTopic: (topic: string) => void }> = ({ topic, setTopic }) => {
  const filter = (next: string) => {
    document.documentElement.classList.add('filtering');
    const done = () => document.documentElement.classList.remove('filtering');
    const transition = withTransition(() => setTopic(next));
    if (transition) transition.finished.finally(done);
    else done();
  };

  return (
    <>
      <Chips role="group" aria-label="Filter projects by topic">
        {topics.map((name) => (
          <button key={name} type="button" aria-pressed={name === topic} onClick={() => filter(name)}>{name}</button>
        ))}
      </Chips>
      <ProjectsGrid>
        {projects.filter((p) => topic === 'All' || p.topics.includes(topic)).map((p) => (
          <ProjectCard key={p.name} id={slug(p.name)} className="project reveal" style={{ '--card': `card-${slug(p.name)}` } as React.CSSProperties}>
            {p.image ? (
              <a className={`project-preview ${p.imageMode || ''}`} href={p.url} target="_blank" rel="noopener noreferrer">
                <img src={p.image} alt={`${p.name} preview`} />
              </a>
            ) : p.video ? (
              <Video id={p.video} title={p.name} />
            ) : p.diagram ? (
              <Flow />
            ) : null}
            <div className="project-info">
              <h4>{p.name}<small className="project-year">{p.year}</small></h4>
              <p>{p.text}</p>
              {p.note && <p className="project-note">{p.note}</p>}
              <div className="project-links">
                <Link className="main-link" to={`/projects/${slug(p.name)}`} aria-label={`Find more about ${p.name}`}>Find more<Arrow /></Link>
                {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer">{p.linkLabel}<Arrow /></a>}
                {p.moreLinks?.map(({ label, url }) => <a key={url} href={url} target="_blank" rel="noopener noreferrer">{label}<Arrow /></a>)}
              </div>
            </div>
          </ProjectCard>
        ))}
      </ProjectsGrid>
    </>
  );
};

const About: FC = () => {
  const [topic, setTopic] = useState('All');

  return (
    <PageContainer>
      <h1 className="visually-hidden">Skills, Agile, Scrum and projects</h1>
      <TimelineSection id="tools">
        <h2>Tools and technologies</h2>
        <Tools />
      </TimelineSection>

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
        <Roadmap onOpen={() => setTopic('All')} />
      </TimelineSection>

      <TimelineSection id="projects">
        <h2>Projects</h2>
        <Projects topic={topic} setTopic={setTopic} />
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
