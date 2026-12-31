import React, { FC } from 'react';
import { Link, Redirect, useParams } from 'react-router-dom';
import { CaseStudy } from '../styles/components';
import { Arrow } from './Icon';
import Gallery from './Gallery';
import Phases from './Phases';
import ProjectEnd from './ProjectEnd';
import SmartHome from './SmartHome';
import Video from './Video';
import VideoWall from './VideoWall';
import { projects, slug } from '../content';

const back = '/projects';

// One page per project, opened from its card.
const ProjectPage: FC = () => {
  const { id } = useParams<{ id: string }>();
  // The project was called RED before, so its old address still works.
  if (id === 'recursos-educativos-digitais-red') return <Redirect to={`/projects/${id}s`} />;
  const project = projects.find(({ name }) => slug(name) === slug(id));
  if (!project) return <Redirect to="/" />;

  const { facts, about, did, result } = project.details;
  const { mention } = project;
  const withLink = (item: string) => {
    if (!mention || !item.includes(mention.words)) return item;
    const [before, after] = item.split(mention.words);
    return <>{before}<Link to={`/projects/${slug(mention.project)}`}>{mention.words}</Link>{after}</>;
  };

  return (
    <CaseStudy key={id}>
      <p><Link to={back}>All projects</Link></p>
      <p className="years">{project.year}</p>
      <h1>{project.title || project.name}</h1>
      {project.meaning && <p className="meaning">{project.meaning}</p>}
      <p className="intro">{project.text}</p>

      {project.diagram ? <SmartHome /> : (
        <>
          <div className="columns">
            <div>
              {project.logo && <img className={`project-logo ${project.logo.background ? 'mark' : ''}`} src={project.logo.image} alt={`${project.name} logo`} style={{ background: project.logo.background }} />}
              <dl>{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
              {project.seals && <div className="seals">{project.seals.map(({ image, alt, width, height, background }) => <img key={image} src={image} alt={alt} width={width} height={height} style={{ background }} loading="lazy" />)}</div>}
            </div>
            <div>
              {about && <><h2>The project</h2><p>{about}</p></>}
              <h2>What I did</h2>
              <ul>{did.map((item) => <li key={item}>{withLink(item)}</li>)}</ul>
              {result && <><h2>The result</h2><p>{result}</p></>}
              <div className="project-links">
                {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer">{project.linkLabel}<Arrow /></a>}
                {project.moreLinks?.map(({ label, url }) => <a key={url} href={url} target="_blank" rel="noopener noreferrer">{label}<Arrow /></a>)}
              </div>
              {project.photos && <Gallery auto id="rsna" className="photos" label="RSNA 2019">{project.photos.map(({ src, alt }) => <img key={src} src={src} alt={alt} loading="lazy" />)}</Gallery>}
              {/* The large picture or video comes after the text. When it is only the logo, it is already next to the facts. */}
              {project.image !== project.logo?.image && (
                <div className={`project-cover ${project.imageMode || ''}`} id={project.video && 'video'}>
                  {project.cover ? <img src={project.cover.src} alt={project.cover.alt} /> : project.image ? <img src={project.image} alt="" /> : project.video && <Video ready id={project.video} title={project.name} />}
                </div>
              )}
            </div>
          </div>
          {project.phases && <section><h2>Project phases</h2><Phases phases={project.phases} /></section>}
          {project.videoGroups && <VideoWall groups={project.videoGroups} />}
          {project.tour && (
            <section className={`tour ${project.tour.image || project.tour.picture ? '' : 'wide'}`}>
              <div>
                <h2>{project.tour.title}</h2>
                <p className="lead">{project.tour.text}</p>
                <ul>{project.tour.points.map(([name, text]) => <li key={name}><strong>{name}</strong>{text}</li>)}</ul>
                {project.tour.article && <p className="article">I explained this in a bit more detail in <a href={project.tour.article} target="_blank" rel="noopener noreferrer">a blog post</a>.</p>}
              </div>
              {project.tour.image && <a href={project.tour.image} target="_blank" rel="noopener noreferrer" title="Open the full image"><img src={project.tour.image} alt={project.tour.alt} loading="lazy" /></a>}
              {project.tour.picture && <img className="picture" {...project.tour.picture} alt={project.tour.picture.alt} loading="lazy" />}
            </section>
          )}
        </>
      )}

      <ProjectEnd name={project.name} />
    </CaseStudy>
  );
};

export default ProjectPage;
