import React, { FC } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageContainer, TimelineItem } from '../styles/components';
import { Arrow } from './Icon';
import { experience, slug } from '../content';

export const ExperienceBullet: FC<{ text: string; links?: { label: string; url: string }[] }> = ({ text, links }) => {
  const phraseLink = links?.find(({ label }) => text.includes(label));
  if (!phraseLink) return <>{text}</>;

  const linkStart = text.indexOf(phraseLink.label);
  return (
    <>
      {text.slice(0, linkStart)}
      <a href={phraseLink.url} target="_blank" rel="noopener noreferrer">{phraseLink.label}</a>
      {text.slice(linkStart + phraseLink.label.length)}
    </>
  );
};

// One page per job, with everything the journey on the home page leaves out.
const Job: FC = () => {
  const { id } = useParams<{ id: string }>();
  const index = experience.findIndex(({ company }) => slug(company) === id);
  if (index < 0) return <PageContainer className="job-page"><h1>Page not found</h1><Link to="/home">Back to the start</Link></PageContainer>;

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
        {job.tags && (
          <ul className="tags" aria-label="Tools and technologies">
            {job.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        )}
        {job.media && (
          <div className="media">
            {job.media.map(({ label, image, url }) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                <img src={image} alt="" loading="lazy" />
                <span>{label}<Arrow /></span>
              </a>
            ))}
          </div>
        )}
        {job.links && (
          <div className="project-links">
            {job.links.map((link) => <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.name}<Arrow /></a>)}
          </div>
        )}
      </div>
      </TimelineItem>
      <Link className="next" to={`/experience/${slug(next.company)}`}><small>{next.years}</small>{next.role}, {next.short || next.company}<Arrow /></Link>
    </PageContainer>
  );
};

export default Job;
