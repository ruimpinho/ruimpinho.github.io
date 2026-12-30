import React, { FC } from 'react';
import { Link } from 'react-router-dom';
import { ProjectCard } from '../styles/components';
import Gallery from './Gallery';
import { Arrow } from './Icon';
import { petProjects } from '../content';

// One card for all the small things, the same size as the others.
const PetProjects: FC = () => (
  <ProjectCard id="pet-projects" className="project reveal">
    <Gallery label="Small pet projects">
      {petProjects.images.map(({ src, alt }) => <img key={src} src={src} alt={alt} loading="lazy" />)}
    </Gallery>
    <div className="project-info">
      <h4>{petProjects.name}<small className="project-year">{petProjects.year}</small></h4>
      <p>{petProjects.text}</p>
      <div className="project-links"><Link to="/contact">Get in touch to know more<Arrow /></Link></div>
    </div>
  </ProjectCard>
);

export default PetProjects;
