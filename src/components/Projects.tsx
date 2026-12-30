import React, { FC, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageContainer, TimelineSection, ProjectsGrid, ProjectCard, Chips } from '../styles/components';
import { Arrow } from './Icon';
import Flow from './Flow';
import Gallery from './Gallery';
import PetProjects from './PetProjects';
import Video from './Video';
import { withTransition } from '../utils/motion';
import { projects, slug } from '../content';

const topics = ['All', ...new Set(projects.flatMap((p) => p.topics))];
// The main projects come first when all are shown; a filter keeps them by date.
const rank = (p: typeof projects[number]) => (p.year === '2026' ? 0 : p.diagram ? 1 : p.featured ? 2 : 3);
const mainFirst = [...projects].sort((a, b) => rank(a) - rank(b));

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
        <ProjectsGrid className={topic === 'All' ? 'bento' : ''}>
          {(topic === 'All' ? mainFirst : projects.filter((p) => p.topics.includes(topic))).map((p) => (
            <ProjectCard key={p.name} id={slug(p.name)} className={`project reveal ${p.diagram || p.featured ? 'wide' : ''}`} style={{ '--card': `card-${slug(p.name)}` } as React.CSSProperties}>
              {p.image ? (
                <div className={`project-preview ${p.imageMode || ''}`}>
                  <img src={p.image} alt={`${p.name} preview`} />
                </div>
              ) : p.gallery && p.video ? (
                <Gallery label={p.name}>
                  <Video id={p.video} title={p.name} />
                  {p.gallery.map(({ src, alt, fit }) => <img key={src} className={fit} src={src} alt={alt} loading="lazy" />)}
                </Gallery>
              ) : p.video ? (
                <Video id={p.video} title={p.name} />
              ) : p.diagram ? (
                <Flow />
              ) : null}
              <div className="project-info">
                <h4>{p.title || p.name}<small className="project-year">{p.year}</small></h4>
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
          {topic === 'All' && <PetProjects />}
        </ProjectsGrid>
      </TimelineSection>
    </PageContainer>
  );
};

export default Projects;
