import React, { FC, useState } from 'react';
import { Link } from 'react-router-dom';
import { NextPage, PageContainer, TimelineSection, ProjectsGrid, ProjectCard, Chips } from '../styles/components';
import { Arrow } from './Icon';
import Flow from './Flow';
import Gallery from './Gallery';
import PetProjects from './PetProjects';
import Video from './Video';
import { withTransition } from '../utils/motion';
import { projects, slug } from '../content';

const topics = ['All', ...new Set(projects.flatMap((p) => p.topics))];

const pictures = (p: typeof projects[number]) => (p.gallery || []).map(({ src, alt, fit }) => <img key={src} className={fit} src={src} alt={alt} loading="lazy" />);

const isWide = (p: typeof projects[number]) => Boolean(p.diagram || p.featured);

// Between the full-width cards, the others share rows of two or three, so no row is left with a gap.
const widths = (wide: boolean[]) => wide.map((full, i) => {
  if (full) return 'wide';
  const start = wide.lastIndexOf(true, i) + 1;
  const end = wide.indexOf(true, i);
  const count = (end < 0 ? wide.length : end) - start;
  if (count === 1) return 'wide';
  const halves = [0, 4, 2][count % 3];
  return i - start < halves ? 'half' : '';
});

const Projects: FC = () => {
  const [topic, setTopic] = useState('All');
  const filter = (next: string) => {
    document.documentElement.classList.add('filtering');
    const done = () => document.documentElement.classList.remove('filtering');
    const transition = withTransition(() => setTopic(next));
    if (transition) transition.finished.finally(done);
    else done();
  };

  const shown = projects.filter((p) => topic === 'All' || p.topics.includes(topic));
  const width = widths([...shown.map(isWide), ...(topic === 'All' ? [false] : [])]);

  return (
    <PageContainer>
      <TimelineSection id="projects">
        <h1>Projects</h1>
        <Chips role="group" aria-label="Filter projects by topic">
          {topics.map((name) => (
            <button key={name} type="button" aria-pressed={name === topic} onClick={() => filter(name)}>{name}</button>
          ))}
        </Chips>
        <ProjectsGrid className="bento">
          {shown.map((p, i) => (
            <ProjectCard key={p.name} id={slug(p.name)} className={`project reveal ${width[i]}`} style={{ '--card': `card-${slug(p.name)}` } as React.CSSProperties}>
              {p.image ? (
                <div className={`project-preview ${p.imageMode || ''}`}>
                  <img src={p.image} alt={`${p.name} preview`} />
                </div>
              ) : p.gallery && p.video ? (
                <Gallery label={p.name}>
                  {pictures(p).slice(0, 1)}
                  <Video id={p.video} title={p.name} />
                  {pictures(p).slice(1)}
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
      <NextPage><Link to="/contact">Have a project in mind? Contact me<Arrow /></Link></NextPage>
    </PageContainer>
  );
};

export default Projects;
