import React, { FC } from 'react';
import { Link } from 'react-router-dom';
import { NextPage, PageContainer, HeroSection, TimelineSection, TimelineItem, Actions, Scale } from '../styles/components';
import ExperienceBullet from './ExperienceBullet';
import SiteLink from './SiteLink';
import { Arrow } from './Icon';
import Roadmap from './Roadmap';
import Scrum from './Scrum';
import Stats from './Stats';
import { summary, experience, slug } from '../content';
import nameGlow from '../utils/nameGlow';
import ruipic from '../portrait.jpg';
import newTab from '../utils/newTab';

const Home: FC = () => (
  <PageContainer>
    <HeroSection>
      <img src={ruipic} alt="Portrait of Rui Pinho" />
      <h1 {...nameGlow}><span>Rui Pinho</span></h1>
      <h2>Senior Technical Project Manager</h2>
      <p>{summary}</p>
      <Actions>
        <Link className="primary" to="/projects">Main projects</Link>
        <a className="quiet" href="/Rui-Pinho-CV.pdf" download>Download CV</a>
      </Actions>
    </HeroSection>
    <Stats />

    <TimelineSection id="roadmap">
      <h2>Career roadmap</h2>
      <Roadmap />
    </TimelineSection>

    <TimelineSection id="experience">
      <h2>Experience</h2>
      {experience.map((job) => (
        <TimelineItem key={job.company} id={slug(job.company)} className="reveal">
          <div className="job-meta">
            <div className="year">{job.years}</div>
            {/* The name below has the same link, so keyboards and screen readers skip this one. */}
            <a href={job.url} {...newTab} tabIndex={-1} aria-hidden="true">
              <img src={job.logo} alt={`${job.company} logo`} />
            </a>
          </div>
          <div className="content">
            <h3>{job.role}</h3>
            <a href={job.url} {...newTab}>{job.company}</a>
            {job.facts && <Scale>{job.facts.map(([value, label]) => <li key={label}><strong>{value}</strong>{label}</li>)}</Scale>}
            <ul>{job.bullets.map((bullet) => <li key={bullet}><ExperienceBullet text={bullet} links={job.inlineLinks} /></li>)}</ul>
            {job.clients && (
              <div className="clients">
                <small>Clients I delivered for at Sovos</small>
                <ul>
                  {job.clients.map(({ name, logo, width, height, tone }) => (
                    <li key={name} title={name}>
                      {logo
                        ? <span className="logo" role="img" aria-label={name} style={{ width, height, WebkitMaskImage: `url(/clients/${logo})`, maskImage: `url(/clients/${logo})`, '--tone': tone } as React.CSSProperties} />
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
      ))}
    </TimelineSection>

    <TimelineSection id="scrum">
      <h2>Agile &amp; Scrum</h2>
      <Scrum />
    </TimelineSection>

    <NextPage><Link to="/about">Find more about me<Arrow /></Link></NextPage>
  </PageContainer>
);

export default Home;
