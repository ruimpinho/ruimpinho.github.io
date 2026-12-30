import React, { FC } from 'react';
import { Link } from 'react-router-dom';
import { PageContainer, HeroSection, TimelineSection, TimelineItem, Actions } from '../styles/components';
import { Arrow, Icon, icons } from './Icon';
import Roadmap from './Roadmap';
import Scrum from './Scrum';
import Stats from './Stats';
import { summary, experience, slug } from '../content';
import nameGlow from '../utils/nameGlow';
import ruipic from '../portrait.jpg';

const ExperienceBullet: FC<{ text: string; links?: { label: string; url: string }[] }> = ({ text, links }) => {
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

const Home: FC = () => (
  <PageContainer>
    <HeroSection>
      <img src={ruipic} alt="Rui Pinho" />
      <h1 {...nameGlow}><span>Rui Pinho</span></h1>
      <h2>Senior IT Project Manager</h2>
      <p>{summary}</p>
      <Actions>
        <a className="primary" href="/Rui-Pinho-CV.pdf" download>Download CV</a>
        <a className="primary" href="https://www.linkedin.com/in/rmapinho/" target="_blank" rel="noopener noreferrer"><Icon path={icons.linkedin} />LinkedIn</a>
        <Link to="/contact">Contact</Link>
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
            <a href={job.url} target="_blank" rel="noopener noreferrer">
              <img src={job.logo} alt={job.company} />
            </a>
          </div>
          <div className="content">
            <h3>{job.role}</h3>
            <a href={job.url} target="_blank" rel="noopener noreferrer">{job.company}</a>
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
            {job.tags && (
              <ul className="tags" aria-label="Tools and technologies">
                {job.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            )}
          </div>
        </TimelineItem>
      ))}
      <Actions>
        <Link to="/projects">Find more about the projects I was involved in<Arrow /></Link>
      </Actions>
    </TimelineSection>

    <TimelineSection id="scrum">
      <h2>Agile &amp; Scrum</h2>
      <Scrum />
    </TimelineSection>
  </PageContainer>
);

export default Home;
