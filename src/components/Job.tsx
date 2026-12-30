import React, { FC } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageContainer, TimelineItem } from '../styles/components';
import ExperienceBullet from './ExperienceBullet';
import SiteLink from './SiteLink';
import { Arrow } from './Icon';
import { experience, slug } from '../content';

// One page per job, with everything the journey on the home page leaves out.
const Job: FC = () => {
  const { id } = useParams<{ id: string }>();
  const index = experience.findIndex(({ company }) => slug(company) === id);
  if (index < 0) return <PageContainer className="job-page"><h1>Page not found</h1><Link to="/">Back to the start</Link></PageContainer>;

  const job = experience[index];
  const next = experience[(index + 1) % experience.length];

  return (
    <PageContainer className="job-page">
      <p className="years">{job.years}</p>
      <h1>{job.role}</h1>
      <p className="company">
        <img src={job.logo} alt="" />
        <a href={job.url} target="_blank" rel="noopener noreferrer">{job.company}<Arrow /></a>
      </p>
      <TimelineItem className="job-card">
      <div className="content">
        <ul>{job.bullets.map((bullet) => <li key={bullet}><ExperienceBullet text={bullet} links={job.inlineLinks} /></li>)}</ul>
        {job.clients && (
          <div className="clients">
            <small>Companies I worked with</small>
            <ul>
              {job.clients.map(({ name, logo, width, height }) => (
                <li key={name} title={name}>
                  {logo
                    ? <span className="logo" role="img" aria-label={name} style={{ width, height, WebkitMaskImage: `url(/clients/${logo})`, maskImage: `url(/clients/${logo})` }} />
                    : name}
                </li>
              ))}
            </ul>
          </div>
        )}
        {job.media && (
          <div className="media">
            {job.media.map(({ label, image, url }) => (
              <SiteLink key={url} href={url}>
                <img src={image} alt="" loading="lazy" />
                <span>{label}<Arrow /></span>
              </SiteLink>
            ))}
          </div>
        )}
        {job.links && (
          <div className="project-links">
            {job.links.map((link) => <SiteLink key={link.url} href={link.url}>{link.name}<Arrow /></SiteLink>)}
          </div>
        )}
        {job.tags && (
          <ul className="tags" aria-label="Tools and technologies">
            {job.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        )}
      </div>
      </TimelineItem>
      <Link className="next" to={`/experience/${slug(next.company)}`}><small>{next.years}</small>{next.role}, {next.short || next.company}<Arrow /></Link>
    </PageContainer>
  );
};

export default Job;
