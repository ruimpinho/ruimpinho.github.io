import React, { FC, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageContainer, TimelineSection, ProjectsGrid, ProjectCard, Chips } from '../styles/components';
import { Arrow } from './Icon';
import Flow from './Flow';
import PetProjects from './PetProjects';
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
      <TimelineSection id="projects">
        <h1>Projects</h1>
        <Chips role="group" aria-label="Filter projects by topic">
          {topics.map((name) => (
            <button key={name} type="button" aria-pressed={name === topic} onClick={() => filter(name)}>{name}</button>
          ))}
        </Chips>
        <ProjectsGrid>
          {projects.filter((p) => topic === 'All' || p.topics.includes(topic)).map((p) => (
            <ProjectCard key={p.name} id={slug(p.name)} className="project reveal" style={{ '--card': `card-${slug(p.name)}` } as React.CSSProperties}>
              {p.image ? (
                <div className={`project-preview ${p.imageMode || ''}`}>
                  <img src={p.image} alt={`${p.name} preview`} />
                </div>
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
      </TimelineSection>

      <TimelineSection id="pet-projects">
        <h2>Small pet projects</h2>
        <PetProjects />
      </TimelineSection>
    </PageContainer>
  );
};

export default Projects;
