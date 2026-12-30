import React, { FC, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ProjectCard } from '../styles/components';
import { Arrow } from './Icon';
import { petProjects } from '../content';

// One card for all the small things, the same size as the others. The pictures scroll sideways.
const PetProjects: FC = () => {
  const gallery = useRef<HTMLDivElement>(null);
  const next = () => {
    const el = gallery.current;
    if (!el) return;
    const last = el.scrollLeft + el.clientWidth * 1.5 > el.scrollWidth;
    el.scrollTo({ left: last ? 0 : el.scrollLeft + el.clientWidth });
  };

  return (
    <ProjectCard id="pet-projects" className="project reveal pets">
      <div className="project-preview">
        <div className="gallery" ref={gallery} tabIndex={0} role="group" aria-label="Pictures, scrollable">
          {petProjects.images.map(({ src, alt }) => <img key={src} src={src} alt={alt} loading="lazy" width="800" height="450" />)}
        </div>
        <button type="button" onClick={next} aria-label="Next picture"><Arrow /></button>
      </div>
      <div className="project-info">
        <h4>{petProjects.name}<small className="project-year">{petProjects.year}</small></h4>
        <p>{petProjects.text}</p>
        <div className="project-links"><Link to="/contact">Get in touch to know more<Arrow /></Link></div>
      </div>
    </ProjectCard>
  );
};

export default PetProjects;
