import React, { FC } from 'react';
import { Link } from 'react-router-dom';
import { AboutMe, NextPage, PageContainer, Panel, TimelineSection, TimelineItem, Columns, Bar, StrengthsGrid } from '../styles/components';
import { Arrow } from './Icon';
import Tools from './Tools';
import { aboutMe, education, skills, languages, certifications, strengths } from '../content';
import newTab from '../utils/newTab';

const Level: FC<{ name: string; level: number; note?: string }> = ({ name, level, note }) => (
  <Bar level={level}>
    <div><span>{name}</span>{note && <small>{note}</small>}</div>
    <div className="track" role="meter" aria-label={name} aria-valuemin={0} aria-valuemax={5} aria-valuenow={level} aria-valuetext={`${level} out of 5`}>
      <div />
    </div>
  </Bar>
);

const About: FC = () => {
  return (
    <PageContainer>
      <h1 className="visually-hidden">Skills, tools and education</h1>
      <AboutMe id="me">
        <h2>Who am I?</h2>
        <div>
          <div>{aboutMe.map((text) => <p key={text}>{text}</p>)}</div>
          <img src="/rui-pinho.jpg" alt="Rui Pinho with his arms crossed, in a dark blue suit and a white shirt" width="710" height="1000" />
        </div>
      </AboutMe>

      <TimelineSection id="tools">
        <h2>Tools and technologies</h2>
        <Tools />
      </TimelineSection>

      <Panel as={Columns}>
        <section id="skills" className="skills">
          <h2>Skills</h2>
          {skills.map(({ area, items }) => (
            <React.Fragment key={area}>
              <h3>{area}</h3>
              {items.map(([name, level]) => <Level key={name} name={name} level={level} />)}
            </React.Fragment>
          ))}
        </section>
        <section id="languages">
          <h2>Languages</h2>
          {languages.map(([name, level, note]) => <Level key={name} name={name} level={level} note={note} />)}
          <h2 className="spaced">Certifications and training</h2>
          <ul className="certifications">{certifications.map(({ name, url }) => <li key={name}>{url ? <a href={url} {...newTab}>{name}</a> : name}</li>)}</ul>
        </section>
      </Panel>

      <TimelineSection id="leadership">
        <h2>Leadership &amp; Business</h2>
        <StrengthsGrid>
          {strengths.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
        </StrengthsGrid>
      </TimelineSection>

      <TimelineSection id="education" className="compact">
        <h2>Education</h2>
        {education.map(({ years, title, place, url, logo, text, bullets, media }) => (
          <TimelineItem key={title}>
            <div className="job-meta">
              <div className="year">{years}</div>
              <a href={url} {...newTab} tabIndex={-1} aria-hidden="true"><img src={logo} alt="University of Coimbra logo" /></a>
            </div>
            <div className="content">
              <h3>{title}</h3>
              <a href={url} {...newTab}>{place}</a>
              {text && <p>{text}</p>}
              {bullets && <ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
              {media && (
                <div className="media">
                  {media.map(({ label, image, url: link }) => (
                    <a key={link} href={link} {...newTab}><img src={image} alt="" loading="lazy" /><span>{label}<Arrow /></span></a>
                  ))}
                </div>
              )}
            </div>
          </TimelineItem>
        ))}
      </TimelineSection>

      <NextPage><Link to="/projects">Projects I've worked on<Arrow /></Link></NextPage>
    </PageContainer>
  );
};

export default About;
