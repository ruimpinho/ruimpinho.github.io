import React, { FC, useContext } from 'react';
import ReactSwitch from 'react-switch';
import { ThemeContext } from 'styled-components';
import { experience, skills, projects, strengths, languages, certifications, summary } from '../content';
import portrait from '../logo512.png';
import './PortfolioPrototype.css';

interface PortfolioPrototypeProps {
  toggleTheme: () => void;
}

const skillGroups = [
  { title: 'Project delivery', items: skills.slice(0, 2).map(([name]) => name) },
  { title: 'Platforms & collaboration', items: skills.slice(2, 4).map(([name]) => name) },
  { title: 'Technology', items: skills.slice(4).map(([name]) => name) },
];

const LinkedExperienceBullet: FC<{ text: string; links?: { label: string; url: string }[] }> = ({ text, links }) => {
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

const PortfolioPrototype: FC<PortfolioPrototypeProps> = ({ toggleTheme }) => {
  const { title } = useContext(ThemeContext);

  return (
    <div className="portfolio" data-theme={title}>
      <header className="portfolio-header">
        <a className="portfolio-brand" href="#top" aria-label="Rui Pinho, back to top">
          <img src="/favicon.ico" alt="" />
          <span>Rui Pinho</span>
        </a>
        <nav className="portfolio-nav" aria-label="Main navigation">
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#approach">Approach</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="portfolio-theme">
          <span aria-hidden="true">{title === 'light' ? '☼' : '☾'}</span>
          <ReactSwitch
            onChange={toggleTheme}
            checked={title === 'dark'}
            checkedIcon={false}
            uncheckedIcon={false}
            onColor="#d0b574"
            offColor="#aeb9c4"
            handleDiameter={18}
            height={24}
            width={42}
            aria-label="Toggle dark mode"
          />
        </div>
      </header>

      <main id="top">
        <section className="portfolio-hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Senior IT Project Manager <span /> Aveiro, Portugal</p>
            <h1 id="hero-title">Rui Pinho<span className="accent-dot">.</span></h1>
            <p className="hero-statement">Complex projects,<br /><em>thoughtfully delivered.</em></p>
            <p className="hero-summary">{summary}</p>
            <div className="hero-actions">
              <a className="action-primary" href="#projects">Explore selected work <span aria-hidden="true">↘</span></a>
              <a href="/Rui-Pinho-CV.pdf" download>Download CV <span aria-hidden="true">↓</span></a>
            </div>
            <p className="hero-note">Available for meaningful technology and product challenges.</p>
          </div>
          <figure className="hero-portrait">
            <img src={portrait} alt="Portrait of Rui Pinho" />
            <figcaption><span>01 / 04</span><span>People · products · progress</span></figcaption>
          </figure>
        </section>

        <section className="impact-strip" aria-label="Selected impact">
          <div><strong>40+</strong><span>tax compliance projects delivered</span></div>
          <div><strong>€200k+</strong><span>raised through R&amp;D proposals</span></div>
          <div><strong>9+</strong><span>years leading technology projects</span></div>
        </section>

        <section className="portfolio-section experience-section" id="experience">
          <div className="section-heading">
            <div><span className="section-index">01 / EXPERIENCE</span><h2>From strategy<br />to delivery.</h2></div>
            <p>Leading distributed teams through complex programmes, from early definition to launch and continuous improvement.</p>
          </div>
          <div className="experience-list">
            {experience.map((job, index) => (
              <article className="experience-row" key={job.company}>
                <div className="experience-meta">
                  <span className="experience-years">{job.years}</span>
                  <img src={job.logo} alt={`${job.company} logo`} />
                </div>
                <div className="experience-copy">
                  <div className="experience-title">
                    <div><h3>{job.role}</h3><a href={job.url} target="_blank" rel="noopener noreferrer">{job.company} <span aria-hidden="true">↗</span></a></div>
                    {index === 0 && <span className="current-label">CURRENT</span>}
                  </div>
                  <ul>{job.bullets.map((bullet) => <li key={bullet}><LinkedExperienceBullet text={bullet} links={job.inlineLinks} /></li>)}</ul>
                  {job.links && <div className="experience-links">{job.links.map((link) => <a href={link.url} key={link.url} target="_blank" rel="noopener noreferrer">{link.name} ↗</a>)}</div>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="portfolio-section">
            <div className="section-heading projects-heading">
              <div><span className="section-index">02 / SELECTED WORK</span><h2>Different fields.<br /><em>Real-world stakes.</em></h2></div>
              <p>Projects in learning, communications and healthcare, delivered with clear goals, partners and measurable constraints.</p>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => {
                const image = project.image || (project.video ? `https://img.youtube.com/vi/${project.video}/hqdefault.jpg` : undefined);
                const mediaUrl = project.video ? `https://youtu.be/${project.video}` : project.url;
                return (
                  <article className={`portfolio-project ${index === 0 ? 'project-featured' : ''}`} key={project.name}>
                    {image && (
                      <a className={`project-image ${project.imageMode || ''}`} href={mediaUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name}`}>
                        <img src={image} alt={`${project.name} project`} loading={index < 2 ? 'eager' : 'lazy'} />
                        <span className="image-index">{String(index + 1).padStart(2, '0')}</span>
                      </a>
                    )}
                    <div className="project-copy">
                      <div className="project-heading"><h3>{project.name}</h3>{project.year && <span>{project.year}</span>}</div>
                      <p>{project.text}</p>
                      {project.details && <ul className="project-details">{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}
                      <div className="project-links">
                        <a href={project.url} target="_blank" rel="noopener noreferrer">{project.linkLabel} <span aria-hidden="true">↗</span></a>
                        {project.video && <a href={mediaUrl} target="_blank" rel="noopener noreferrer">Watch demo <span aria-hidden="true">↗</span></a>}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="portfolio-section approach-section" id="approach">
          <div className="section-heading">
            <div><span className="section-index">03 / HOW I WORK</span><h2>Clarity creates<br /><em>momentum.</em></h2></div>
            <p>My strongest work happens where business priorities, technical constraints and people need to move in the same direction.</p>
          </div>
          <div className="strength-grid">
            {strengths.map((strength, index) => (
              <article key={strength.title}>
                <span className="strength-index">0{index + 1}</span>
                <h3>{strength.title}</h3>
                <p>{strength.text}</p>
              </article>
            ))}
          </div>
          <div className="capabilities">
            <div className="capability-title"><span className="section-index">CAPABILITIES</span><h3>Tools for the work.</h3></div>
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h4>{group.title}</h4>
                  <ul>{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
          <div className="education-row">
            <div><span className="section-index">EDUCATION</span><h3>MSc in Biomedical Engineering</h3><p>University of Coimbra · 2010–2015</p><p>Specialization in Biomedical Instrumentation and Biomaterials.</p></div>
            <div><span className="section-index">CERTIFICATION</span><a className="certification-link" href={certifications[0].url} target="_blank" rel="noopener noreferrer">{certifications[0].name} ↗</a></div>
            <div><span className="section-index">LANGUAGES</span><ul className="language-list">{languages.map(([language, , level]) => <li key={language}><span>{language}</span><span>{level}</span></li>)}</ul></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <span className="section-index">04 / GET IN TOUCH</span>
            <h2>Good work starts<br /><em>with a conversation.</em></h2>
            <p>Based in Aveiro, Portugal. Open to connecting about product delivery, digital learning and complex technology programmes.</p>
            <div className="contact-links">
              <a className="contact-email" href="mailto:rmapinho@gmail.com">rmapinho@gmail.com <span aria-hidden="true">↗</span></a>
              <a href="https://www.linkedin.com/in/rmapinho/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
              <a href="https://github.com/ruimpinho/" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer"><a href="#top"><img src="/favicon.ico" alt="" /> Rui Pinho</a><span>2027</span><a href="#top">Back to top ↑</a></footer>
    </div>
  );
};

export default PortfolioPrototype;