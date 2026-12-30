import React, { FC } from 'react';
import { Link } from 'react-router-dom';
import { projects, slug } from '../content';

const companyOf = (project: typeof projects[number]) => project.details.facts.find(([label]) => label === 'Company')?.[1];

// One sentence with links to the other projects from the same company.
const SameCompany: FC<{ name: string }> = ({ name }) => {
  const company = companyOf(projects.find((project) => project.name === name)!);
  const others = projects.filter((project) => company && project.name !== name && companyOf(project) === company);
  // A pair of projects is already linked in its own text.
  if (others.length < 2) return null;

  return (
    <p className="same-company">
      Other projects I worked on at {company}:{' '}
      {others.map((project, i) => (
        <React.Fragment key={project.name}>
          {i > 0 && (i === others.length - 1 ? ' and ' : ', ')}
          <Link to={`/projects/${slug(project.name)}`}>{project.name}</Link>
        </React.Fragment>
      ))}.
    </p>
  );
};

export default SameCompany;
