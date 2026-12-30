import React, { FC, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageContainer, ProjectsGrid, ProjectCard, Chips, TimelineSection } from '../styles/components';
import { Arrow } from './Icon';
import Personal from './Personal';
import Video from './Video';
import { withTransition } from '../utils/motion';
import { projects, slug } from '../content';

const topics = ['All', ...new Set(projects.flatMap((p) => p.topics))];

const Projects: FC = () => {
  const [topic, setTopic] = useState('All');
  const filter = (next: string) => {
    document.documentElement.classList.add('filtering');
    const done = () => document.documentElement.classList.remove('filtering');
    const transition = withTransition(() => setTopic(next));
    if (transition) transition.finished.finally(done);
    else done();
  };

  return (
    <PageContainer>
      <h1 className="page-title">Projects</h1>
      <Chips role="group" aria-label="Filter projects by topic">
        {topics.map((name) => (
          <button key={name} type="button" aria-pressed={name === topic} onClick={() => filter(name)}>{name}</button>
        ))}
      </Chips>
      <ProjectsGrid className={topic === 'All' ? 'bento' : ''}>
        {projects.filter((p) => topic === 'All' || p.topics.includes(topic)).map((p) => (
          <ProjectCard key={p.name} id={slug(p.name)} className="project reveal" style={{ '--card': `card-${slug(p.name)}` } as React.CSSProperties}>
            {p.image ? (
              <a className={`project-preview ${p.imageMode || ''}`} href={p.url} target="_blank" rel="noopener noreferrer">
                <img src={p.image} alt={`${p.name} preview`} />
              </a>
            ) : p.video ? (
              <Video id={p.video} title={p.name} />
            ) : null}
            <div className="project-info">
              <h4>{p.name}<small className="project-year">{p.year}</small></h4>
              <p>{p.text}</p>
              {p.note && <p className="project-note">{p.note}</p>}
              <div className="project-links">
                {p.name === 'ROSE' && <Link to="/projects/rose">Read the case study</Link>}
                <a href={p.url} target="_blank" rel="noopener noreferrer">{p.linkLabel}<Arrow /></a>
                {p.moreLinks?.map(({ label, url }) => <a key={url} href={url} target="_blank" rel="noopener noreferrer">{label}<Arrow /></a>)}
              </div>
            </div>
          </ProjectCard>
        ))}
      </ProjectsGrid>
      <TimelineSection>
        <h2>Personal project</h2>
        <Personal />
      </TimelineSection>
    </PageContainer>
  );
};

export default Projects;
