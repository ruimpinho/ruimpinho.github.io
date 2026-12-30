import React, { FC } from 'react';
import { RoadmapChart } from '../styles/components';
import useGoTo from '../utils/useGoTo';
import { experience, methods, personal, projects, slug } from '../content';

const FIRST = 2013;
const LAST = 2027;
const position = (year: number) => ((year - FIRST) / (LAST - FIRST)) * 100;

const span = (years: string) => {
  const [from, to] = years.split(' - ');
  const start = Number(from);
  // Dates are in years, so the last year counts in full.
  const end = to === 'Today' ? LAST : Number(to || from) + 1;
  // Bars shorter than two years carry their label outside.
  const label = end - start >= 2 ? '' : end === LAST ? 'before' : 'after';
  return { className: `bar ${label}`, style: { left: `${position(start)}%`, width: `${position(end) - position(start)}%` } };
};

const groups = [
  { label: 'Roles', path: '/home', items: experience.map((job) => ({ name: job.short || job.company, years: job.years, id: slug(job.company) })) },
  { label: 'Delivery', path: '/about', items: methods.map(({ name, spans }) => ({ name, years: spans.join(', '), id: 'scrum' })) },
  { label: 'Projects', path: '/about', items: projects.map((p) => ({ name: p.name, years: p.year, id: slug(p.name) })) },
  { label: 'Personal', path: '/about', items: [{ name: personal.short, years: personal.year, id: slug(personal.name) }] },
];
const ticks = Array.from({ length: (LAST - FIRST) / 2 + 1 }, (_, i) => FIRST + i * 2);

const Roadmap: FC<{ onOpen: () => void }> = ({ onOpen }) => {
  const goTo = useGoTo();

  return (
    <RoadmapChart>
      <div className="axis" aria-hidden="true">
        {ticks.map((year) => <span key={year} style={{ left: `${position(year)}%` }}>{year}</span>)}
      </div>
      {groups.map(({ label, path, items }) => (
        <section key={label} className={label.toLowerCase()} aria-label={label}>
          <h3>{label}</h3>
          {items.map(({ name, years, id }) => (
            <button key={name} type="button" onClick={() => { onOpen(); goTo(path, id); }} aria-label={`${name}, ${years}`}>
              <span className="name">{name}</span>
              <span className="lane">{years.split(', ').map((part) => <span key={part} {...span(part)}><small>{part}</small></span>)}</span>
            </button>
          ))}
        </section>
      ))}
    </RoadmapChart>
  );
};

export default Roadmap;
