import React, { FC } from 'react';
import { Link } from 'react-router-dom';
import { ProjectCard } from '../styles/components';
import { Arrow } from './Icon';
import { petProjects } from '../content';

// One card for all the small things, the same size as the others.
const PetProjects: FC = () => (
  <ProjectCard id="pet-projects" className="project reveal">
    <div className="project-preview">
      <img src={petProjects.image.src} alt={petProjects.image.alt} loading="lazy" />
    </div>
    <div className="project-info">
      <h2 className="card-title">{petProjects.name}<small className="project-year">{petProjects.year}</small></h2>
      <p>{petProjects.text}</p>
      <div className="project-links"><Link to="/contact">Get in touch to know more<Arrow /></Link></div>
    </div>
  </ProjectCard>
);

export default PetProjects;
