import React, { FC } from 'react';
import { Link } from 'react-router-dom';
import { PetGrid } from '../styles/components';
import { petProjects } from '../content';

const PetProjects: FC = () => (
  <PetGrid>
    <p>Small things I built to learn or to try an idea, with Next.js, React, Supabase, Stripe, SCSS, HTML and CSS.</p>
    <ul className="pets">
      {petProjects.map(({ name, year, image, tags }) => (
        <li key={name}>
          <div className="picture"><img src={image} alt={`${name} screenshot`} loading="lazy" width="800" height="450" /></div>
          <h3>{name}<small>{year}</small></h3>
          <ul className="tags" aria-label="Technologies">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        </li>
      ))}
    </ul>
    <p>Would you like to know more about any of them? <Link to="/contact">Get in touch</Link>.</p>
  </PetGrid>
);

export default PetProjects;
