import React, { FC } from 'react';
import { Link } from 'react-router-dom';
import { RoadmapChart } from '../styles/components';
import { Arrow } from './Icon';
import useGoTo from '../utils/useGoTo';
import { experience, methods, projects, slug } from '../content';

const FIRST = 2017;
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
  { label: 'Roles', path: '/', items: experience.map((job) => ({ name: job.company, years: job.years, id: slug(job.company) })) },
  { label: 'Delivery', path: '/', items: methods.map(({ name, spans }) => ({ name, years: spans.join(', '), id: 'scrum' })) },
  { label: 'Projects', path: '/projects', items: projects.filter(({ year }) => Number(year.slice(0, 4)) >= FIRST).map((p) => ({ name: p.short || p.name, years: p.year, id: slug(p.name) })) },
];
const ticks = Array.from({ length: (LAST - FIRST) / 2 + 1 }, (_, i) => FIRST + i * 2);

const Roadmap: FC = () => {
  const goTo = useGoTo();

  return (
    <RoadmapChart style={{ '--years': LAST - FIRST } as React.CSSProperties}>
      <div className="axis" aria-hidden="true">
        {ticks.map((year) => <span key={year} style={{ left: `${position(year)}%` }}>{year}</span>)}
      </div>
      {groups.map(({ label, path, items }) => (
        <section key={label} className={label.toLowerCase()} aria-label={label}>
          <h3>{label}</h3>
          {items.map(({ name, years, id }) => (
            <button key={name} type="button" onClick={() => goTo(path, id)} aria-label={`${name}, ${years}`}>
              <span className="name">{name}</span>
              <span className="lane">{years.split(', ').map((part) => <span key={part} {...span(part)}><small>{part}</small></span>)}</span>
            </button>
          ))}
        </section>
      ))}
      {/* The next line of the plan, still open. */}
      <Link className="stop" to="/contact">
        <span className="name">Next stop</span>
        <span className="open"><span aria-hidden="true">☕</span>Your project?<Arrow /></span>
      </Link>
    </RoadmapChart>
  );
};

export default Roadmap;
