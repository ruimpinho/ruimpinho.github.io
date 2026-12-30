import React, { FC } from 'react';
import { PageContainer, TimelineSection, TimelineItem, ProjectsGrid, ProjectCard, Columns, Bar } from '../styles/components';
import { skills, languages, certifications, projects } from '../content';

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
        <ul>{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
      </section>
    </Columns>

    <TimelineSection>
      <h2>Education</h2>
      <TimelineItem>
        <div className="year">2010 - 2015</div>
        <div className="content">
          <h3>MSc in Biomedical Engineering</h3>
          <a href="https://www.uc.pt/en/fctuc/df/teaching/biomedical-engineering/" target="_blank" rel="noopener noreferrer">University of Coimbra</a>
          <p>Specialization in Biomedical Instrumentation and Biomaterials.</p>
        </div>
      </TimelineItem>
    </TimelineSection>

    <h2 style={{ textAlign: 'center' }}>Projects</h2>
    <ProjectsGrid>
      {projects.map((p) => (
        <ProjectCard key={p.name}>
          <iframe src={`https://www.youtube.com/embed/${p.video}`} title={p.name} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen />
          <div className="project-info">
            <h4>{p.name}</h4>
            <p>{p.text}</p>
          </div>
        </ProjectCard>
      ))}
    </ProjectsGrid>
  </PageContainer>
);

export default About;
