import React, { FC } from 'react';
import { Link, Redirect, useParams } from 'react-router-dom';
import { CaseStudy } from '../styles/components';
import { Arrow } from './Icon';
import Gallery from './Gallery';
import Phases from './Phases';
import SmartHome from './SmartHome';
import Video from './Video';
import VideoWall from './VideoWall';
import { projects, slug } from '../content';

const back = '/projects';

// One page per project, opened from its card.
const ProjectPage: FC = () => {
  const { id } = useParams<{ id: string }>();
  const index = projects.findIndex(({ name }) => slug(name) === slug(id));
  if (index < 0) return <Redirect to="/" />;

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const { facts, did, result } = project.details;

  return (
    <CaseStudy key={id}>
      <p><Link to={back}>All projects</Link></p>
      <p className="years">{project.year}</p>
      <h1>{project.title || project.name}</h1>
      <p className="intro">{project.text}</p>

      {project.diagram ? <SmartHome /> : (
        <>
          <div className={`project-cover ${project.imageMode || ''}`}>
            {project.image ? <img src={project.image} alt="" /> : project.video && <Video id={project.video} title={project.name} />}
          </div>
          <div className="columns">
            <div>
              {project.logo && <img className="project-logo" src={project.logo} alt={`${project.name} logo`} width="409" height="183" />}
              <dl>{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            </div>
            <div>
              <h2>What I did</h2>
              <ul>{did.map((item) => <li key={item}>{item}</li>)}</ul>
              {result && <><h2>The result</h2><p>{result}</p></>}
              {project.photos && <Gallery auto id="rsna" className="photos" label="RSNA 2019">{project.photos.map(({ src, alt }) => <img key={src} src={src} alt={alt} loading="lazy" />)}</Gallery>}
              <div className="project-links">
                {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer">{project.linkLabel}<Arrow /></a>}
                {project.moreLinks?.map(({ label, url }) => <a key={url} href={url} target="_blank" rel="noopener noreferrer">{label}<Arrow /></a>)}
              </div>
            </div>
          </div>
          {project.phases && <section><h2>Steps I followed</h2><Phases phases={project.phases} /></section>}
          {project.videoGroups && <VideoWall groups={project.videoGroups} />}
          {project.tour && (
            <section className={`tour ${project.tour.image ? '' : 'wide'}`}>
              <div>
                <h2>{project.tour.title}</h2>
                <p className="lead">{project.tour.text}</p>
                <ul>{project.tour.points.map(([name, text]) => <li key={name}><strong>{name}</strong>{text}</li>)}</ul>
              </div>
              {project.tour.image && <a href={project.tour.image} target="_blank" rel="noopener noreferrer" title="Open the full image"><img src={project.tour.image} alt={project.tour.alt} loading="lazy" /></a>}
            </section>
          )}
        </>
      )}

      <Link className="next" to={`/projects/${slug(next.name)}`}><small>Next project</small>{next.title || next.name}<Arrow /></Link>
    </CaseStudy>
  );
};

export default ProjectPage;
