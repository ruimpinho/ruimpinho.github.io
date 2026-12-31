import React, { FC } from 'react';
import { Link } from 'react-router-dom';
import { RoadmapChart } from '../styles/components';
import { Arrow } from './Icon';
import useGoTo from '../utils/useGoTo';
import { experience, projects, slug } from '../content';

const FIRST = 2017;
const LAST = 2028; // the axis ends after 2027, the year in progress
const position = (year: number) => ((year - FIRST) / (LAST - FIRST)) * 100;

const span = (years: string) => {
  const [from, to] = years.split(' - ');
  const start = Number(from);
  // Dates are in years, so the last year counts in full.
  const end = to === 'Today' ? LAST : Number(to || from) + 1;
  // Bars shorter than two years carry their label outside.
  const label = end - start >= 2 ? '' : end === LAST ? 'before' : 'after';
  return { className: `bar ${label} ${to === 'Today' ? 'ongoing' : ''}`, style: { left: `${position(start)}%`, width: `${position(end) - position(start)}%` } };
};

const groups: { label: string; path: string; items: { name: string; years: string; id: string; method?: string }[] }[] = [
  { label: 'Roles', path: '/', items: experience.map((job) => ({ name: job.company, years: job.years, id: slug(job.company) })) },
  { label: 'Projects', path: '/projects', items: projects.filter(({ year }) => Number(year.slice(0, 4)) >= FIRST).map((p) => ({ name: p.short || p.name, years: p.year, id: slug(p.name), method: p.method })) },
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
          <div className="heading">
            <h3>{label}</h3>
            {/* The shape and colour of each project tell how it was delivered. */}
            {label === 'Projects' && <p aria-hidden="true"><span className="waterfall"><i className="shape" />Waterfall</span><span className="agile"><i className="shape" />Agile</span></p>}
          </div>
          {items.map(({ name, years, id, method = '' }) => (
            <button key={name} type="button" className={method.toLowerCase()} onClick={() => goTo(path, id)} aria-label={[name, years, method].filter(Boolean).join(', ')}>
              <span className="name">{name}</span>
              <span className="lane"><span {...span(years)}><i className="shape" /><small>{years}</small></span></span>
            </button>
          ))}
        </section>
      ))}
      {/* The next line of the plan, still open. */}
      <Link className="stop" to="/contact">
        <span aria-hidden="true">☕</span>Next stop: your project?<Arrow />
      </Link>
    </RoadmapChart>
  );
};

export default Roadmap;
