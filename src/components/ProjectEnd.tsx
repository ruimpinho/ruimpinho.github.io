import React, { FC } from 'react';
import { Link } from 'react-router-dom';
import { ProjectLinks } from '../styles/components';
import { Arrow } from './Icon';
import { projects, slug } from '../content';

type Project = typeof projects[number];

const companyOf = ({ details }: Project) => details.facts.find(([label]) => label === 'Company')?.[1];

// The end of a project page leads to its sister project, to the others from the same company, or to the next one.
const related = (name: string): [string, Project[]] => {
  const index = projects.findIndex((project) => project.name === name);
  const project = projects[index];
  const sister = projects.find((other) => other.name === project.mention?.project);
  if (sister) return ['Sister project', [sister]];

  const company = companyOf(project);
  const others = projects.filter((other) => company && other !== project && companyOf(other) === company);
  if (others.length) return [`Other projects I worked on at ${company}`, others];
  return ['Next project', [projects[(index + 1) % projects.length]]];
};

const ProjectEnd: FC<{ name: string }> = ({ name }) => {
  const [title, links] = related(name);
  return (
    <ProjectLinks aria-label={title}>
      <p>{title}</p>
      <ul>{links.map((project) => <li key={project.name}><Link to={`/projects/${slug(project.name)}`}>{project.title || project.name}<Arrow /></Link></li>)}</ul>
    </ProjectLinks>
  );
};

export default ProjectEnd;
