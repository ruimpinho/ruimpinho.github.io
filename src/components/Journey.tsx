import React, { FC } from 'react';
import { Link } from 'react-router-dom';
import ExperienceBullet from './ExperienceBullet';
import { Scale } from '../styles/components';
import SiteLink from './SiteLink';
import { Arrow } from './Icon';
import { scrollToStop } from '../utils/journey';
import { experience, slug } from '../content';

const WIDTH = 1000;
const total = experience.length * WIDTH;

// The path rises and falls once per stop.
const path = experience.reduce((d, _, i) => {
  const x = i * WIDTH;
  return `${d} C ${x + 250} 700, ${x + 250} 300, ${x + 500} 300 S ${x + 750} 700, ${x + WIDTH} 700`;
}, 'M 0 700');

const Journey: FC = () => (
  <section className="journey" id="experience" aria-label="Experience" style={{ '--stops': experience.length } as React.CSSProperties}>
    <div className="frame">
      <div className="track">
        <svg className="path" viewBox={`0 0 ${total} 1000`} preserveAspectRatio="none" aria-hidden="true"><path d={path} vectorEffect="non-scaling-stroke" /></svg>
        {experience.map((job) => {
          const id = slug(job.company);
          return (
            <article className="stop" id={id} key={id} onFocus={(event) => { if (event.target.matches(':focus-visible')) scrollToStop(event.currentTarget); }}>
              <div className="when" aria-label={job.years}><span>{job.years.slice(0, 4)}</span></div>
              <div className="who">
                <img src={job.logo} alt="" />
                <h2>{job.role}</h2>
                <p>{job.company}, {job.years}</p>
              </div>
              <div className="what">
                {job.facts && <Scale>{job.facts.map(([value, label]) => <li key={label}><strong>{value}</strong>{label}</li>)}</Scale>}
                <ul>{job.bullets.slice(0, 3).map((bullet) => <li key={bullet}><ExperienceBullet text={bullet} links={job.inlineLinks} /></li>)}</ul>
                {job.media && (
                  <div className="shots">
                    {job.media.slice(0, 3).map(({ label, image, url }) => (
                      <SiteLink key={url} href={url} aria-label={label}><img src={image} alt="" loading="lazy" /></SiteLink>
                    ))}
                  </div>
                )}
                <Link className="more" to={`/experience/${id}`}>Everything I did here<Arrow /></Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default Journey;
