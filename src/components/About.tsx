import React, { FC } from 'react';
import { PageContainer, TimelineSection, TimelineItem, ProjectsGrid, ProjectCard, Columns, Bar } from '../styles/components';
import { skills, languages, certifications, projects, strengths } from '../content';

const Level: FC<{ name: string; level: number; note?: string }> = ({ name, level, note }) => (
  <Bar level={level}>
    <div><span>{name}</span>{note && <small>{note}</small>}</div>
    <div className="track" role="meter" aria-label={name} aria-valuemin={0} aria-valuemax={5} aria-valuenow={level}>
      <div />
    </div>
  </Bar>
);

const About: FC = () => (
  <PageContainer>
    <Columns>
      <section>
        <h2>Skills</h2>
        {skills.map(([name, level]) => <Level key={name} name={name} level={level} />)}
      </section>
      <section>
        <h2>Languages</h2>
        {languages.map(([name, level, note]) => <Level key={name} name={name} level={level} note={note} />)}
        <h2>Certifications</h2>
        <ul>{certifications.map(({ name, url }) => <li key={name}><a href={url} target="_blank" rel="noopener noreferrer">{name}</a></li>)}</ul>
      </section>
    </Columns>

    <TimelineSection>
      <h2>Leadership &amp; Business</h2>
      <ul>
        {strengths.map(({ title, text }) => <li key={title}><strong>{title}:</strong> {text}</li>)}
      </ul>
    </TimelineSection>

    <h2 style={{ textAlign: 'center' }}>Projects</h2>
    <ProjectsGrid>
      {projects.map((p) => (
        <ProjectCard key={p.name}>
          {p.image ? (
            <a className={`project-preview ${p.imageMode || ''}`} href={p.url} target="_blank" rel="noopener noreferrer">
              <img src={p.image} alt={`${p.name} preview`} />
            </a>
          ) : p.video ? (
            <iframe src={`https://www.youtube.com/embed/${p.video}`} title={p.name} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen />
          ) : null}
          <div className="project-info">
            <h4>{p.name}<small className="project-year">{p.year}</small></h4>
            <p>{p.text}</p>
            {p.note && <p className="project-note">{p.note}</p>}
            <div className="project-links">
              <a href={p.url} target="_blank" rel="noopener noreferrer">{p.linkLabel}</a>
              {p.moreLinks?.map(({ label, url }) => <a key={url} href={url} target="_blank" rel="noopener noreferrer">{label}</a>)}
            </div>
          </div>
        </ProjectCard>
      ))}
    </ProjectsGrid>

    <TimelineSection className="compact">
      <h2>Education</h2>
      <TimelineItem>
        <div className="job-meta">
          <div className="year">2010 - 2015</div>
          <a href="https://www.uc.pt/en/fctuc/df/teaching/biomedical-engineering/" target="_blank" rel="noopener noreferrer">
            <img src="/company-university-coimbra.png" alt="University of Coimbra" />
          </a>
        </div>
        <div className="content">
          <h3>MSc in Biomedical Engineering</h3>
          <a href="https://www.uc.pt/en/fctuc/df/teaching/biomedical-engineering/" target="_blank" rel="noopener noreferrer">University of Coimbra</a>
          <p>Specialization in Biomedical Instrumentation and Biomaterials.</p>
        </div>
      </TimelineItem>
    </TimelineSection>
  </PageContainer>
);

export default About;
