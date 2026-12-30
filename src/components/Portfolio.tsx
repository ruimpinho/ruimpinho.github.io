import React, { FC } from 'react';
import { experience, skills, projects, strengths, languages, certifications } from '../content';

const skillNames = skills.map(([name]) => name);

const LinkedBullet: FC<{ text: string; links?: { label: string; url: string }[] }> = ({ text, links }) => {
  const link = links?.find(({ label }) => text.includes(label));
  if (!link) return <>{text}</>;

  const [before, after] = text.split(link.label);
  return <>{before}<a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>{after}</>;
};

const Portfolio: FC = () => {
  const otherProjects = projects.filter((project) => !project.caseStudy);

  return (
    <main id="top">
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <div className="hero-copy">
            <h1 id="hero-title">I manage technology projects in healthcare, telecoms, tax and education.</h1>
            <p>
              I’m Rui Pinho, Senior IT Project Manager at Skill‑Up Technologies. I have around nine years of
              experience leading distributed teams, and a master’s in biomedical engineering.
            </p>
            <div className="hero-links">
              <a className="button" href="/Rui-Pinho-CV.pdf" download>Download CV</a>
              <a href="#work">See my work</a>
            </div>
          </div>
          <picture>
            <source srcSet="/portrait.avif" type="image/avif" />
            <img src="/ruipinho.png" width="1000" height="1000" alt="Rui Pinho" />
          </picture>
        </div>
      </section>

      <section className="section wrap" id="work">
        <h2>Work</h2>
        <article className="lead-project">
          <a href="#/work/rose" tabIndex={-1} aria-hidden="true">
            <img src="https://img.youtube.com/vi/b-PXUVOqjZY/maxresdefault.jpg" alt="" />
          </a>
          <div>
            <h3><a href="#/work/rose">ROSE: ultrasound exams by robot, over the internet</a></h3>
            <p>
              A doctor moves a probe in one place and a robot arm repeats the movement on a patient somewhere else.
              I managed the four-year, €1M project and helped build its software.
            </p>
            <p className="meta">Sensing Future Technologies, 2017 - 2020</p>
            <a className="more" href="#/work/rose">Read the case study</a>
          </div>
        </article>

        <ul className="project-list">
          {otherProjects.map((project) => (
            <li key={project.name}>
              <img
                className={project.imageMode}
                src={project.image || `https://img.youtube.com/vi/${project.video}/hqdefault.jpg`}
                alt=""
                loading="lazy"
              />
              <div>
                <h3>{project.name}</h3>
                <p>{project.text}{project.note && ` ${project.note}`}</p>
                <p className="project-links">
                  <a href={project.url} target="_blank" rel="noopener noreferrer">{project.linkLabel}</a>
                  {project.moreLinks?.filter((link) => !link.url.includes(project.video || ' ')).map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
                  ))}
                  {project.video && !project.url.includes(project.video) && (
                    <a href={`https://youtu.be/${project.video}`} target="_blank" rel="noopener noreferrer">Watch the video</a>
                  )}
                </p>
              </div>
              <span className="meta">{project.year}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap" id="experience">
        <h2>Experience</h2>
        <ol className="jobs">
          {experience.map((job) => (
            <li key={job.company}>
              <div className="job-side">
                <span className="meta">{job.years}</span>
                <img src={job.logo} alt="" loading="lazy" />
              </div>
              <div>
                <h3>{job.role}</h3>
                <p className="company"><a href={job.url} target="_blank" rel="noopener noreferrer">{job.company}</a></p>
                <ul>{job.bullets.map((bullet) => <li key={bullet}><LinkedBullet text={bullet} links={job.inlineLinks} /></li>)}</ul>
                {(job.media || job.links) && (
                  <p className="project-links">
                    {job.media?.map(({ label, url }) => <a href={url} key={url} target="_blank" rel="noopener noreferrer">{label}</a>)}
                    {job.links?.map((link) => <a href={link.url} key={link.url} target="_blank" rel="noopener noreferrer">{link.name}</a>)}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section wrap" id="background">
        <h2>Background</h2>
        <dl className="facts">
          <div>
            <dt>Education</dt>
            <dd>
              <strong>MSc in Biomedical Engineering</strong>, University of Coimbra, 2010 - 2015.
              Specialization in Biomedical Instrumentation and Biomaterials.
            </dd>
          </div>
          <div>
            <dt>Certifications</dt>
            {certifications.map(({ name, url }) => (
              <dd key={url}><a href={url} target="_blank" rel="noopener noreferrer">{name}</a></dd>
            ))}
          </div>
          <div>
            <dt>Delivery</dt>
            {skillNames.slice(0, 2).map((name) => <dd key={name}>{name}</dd>)}
          </div>
          <div>
            <dt>Tools</dt>
            {skillNames.slice(2, 4).map((name) => <dd key={name}>{name}</dd>)}
          </div>
          <div>
            <dt>Technical</dt>
            {skillNames.slice(4).map((name) => <dd key={name}>{name}</dd>)}
          </div>
          <div>
            <dt>Leadership and business</dt>
            {strengths.map(({ title, text }) => <dd key={title}>{text}</dd>)}
          </div>
          <div>
            <dt>Languages</dt>
            {languages.map(([name, , level]) => <dd key={name}>{name} <span className="meta">{level}</span></dd>)}
          </div>
        </dl>
      </section>
    </main>
  );
};

export default Portfolio;
