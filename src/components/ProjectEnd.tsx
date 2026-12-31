import React, { FC } from 'react';
import { Link } from 'react-router-dom';
import { ProjectLinks } from '../styles/components';
import { Arrow, BackArrow } from './Icon';
import { projects, slug, unlisted } from '../content';

type Project = typeof projects[number];

const companyOf = ({ details }: Project) => details.facts.find(([label]) => label === 'Company')?.[1];

// The end of a project page leads to its sister project, to the others from the same company, or to the next one.
// The oldest project has no next one.
const related = (name: string): [string, Project[]] => {
  const index = projects.findIndex((project) => project.name === name);
  const project = projects[index] || unlisted.find((draft) => draft.name === name)!;
  const sister = projects.find((other) => other.name === project.mention?.project);
  if (sister) return ['Sister project', [sister]];

  const company = companyOf(project);
  const others = projects.filter((other) => company && other !== project && companyOf(other) === company);
  if (others.length) return [`Other projects I worked on at ${company}`, others];
  return ['Next project', index < 0 ? [] : projects.slice(index + 1, index + 2)];
};

const ProjectEnd: FC<{ name: string }> = ({ name }) => {
  const [title, links] = related(name);
  return (
    <ProjectLinks aria-label="More projects">
      {links.length > 0 && <p>{title}</p>}
      {links.length > 0 && <ul>{links.map((project) => <li key={project.name}><Link lang={project.lang} to={`/projects/${slug(project.name)}`}>{project.title || project.name}<Arrow /></Link></li>)}</ul>}
      <Link className="back" to="/projects"><BackArrow />Back to all projects</Link>
    </ProjectLinks>
  );
};

export default ProjectEnd;
