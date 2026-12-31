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
  return { className: to === 'Today' ? 'bar ongoing' : 'bar', style: { left: `${position(start)}%`, width: `${position(end) - position(start)}%` } };
};

// A Gantt chart goes down as time goes by, so the oldest comes first. New projects that are not listed go last.
const ORDER = ['PhysioSensing', 'ROSE', 'LEAVES', 'BodyCare', 'TWIN', 'Smart Home Automations', 'Ecossistema de Aprendizagem'];
const place = (name: string) => (ORDER.includes(name) ? ORDER.indexOf(name) : ORDER.length);

const charts: { label: string; path: string; items: { name: string; years: string; id: string; method?: string }[] }[] = [
  { label: 'Roles', path: '/', items: experience.map((job) => ({ name: job.company, years: job.years, id: slug(job.company) })).reverse() },
  {
    label: 'Projects', path: '/projects',
    items: projects.filter(({ year }) => Number(year.slice(0, 4)) >= FIRST)
      .sort((a, b) => place(a.name) - place(b.name))
      .map((p) => ({ name: p.short || p.name, years: p.year, id: slug(p.name), method: p.method })),
  },
];
const ticks = Array.from({ length: (LAST - FIRST) / 2 + 1 }, (_, i) => FIRST + i * 2);

const Roadmap: FC = () => {
  const goTo = useGoTo();

  return (
    <>
      {charts.map(({ label, path, items }) => (
        <RoadmapChart key={label} className={label.toLowerCase()} aria-label={label} style={{ '--years': LAST - FIRST } as React.CSSProperties}>
          <div className="heading">
            <h3>{label}</h3>
            {/* The shape and colour of each project tell how it was delivered. */}
            {label === 'Projects' && <p aria-hidden="true"><span className="waterfall"><i className="shape" />Waterfall</span><span className="agile"><i className="shape" />Agile</span></p>}
          </div>
          <div className="axis" aria-hidden="true">
            {ticks.map((year) => <span key={year} style={{ left: `${position(year)}%` }}>{year}</span>)}
          </div>
          {items.map(({ name, years, id, method = '' }) => (
            <button key={name} type="button" className={method.toLowerCase()} onClick={() => goTo(path, id)} aria-label={[name, years, method].filter(Boolean).join(', ')}>
              <span className="name">{name}</span>
              <span className="lane"><span {...span(years)}><i className="shape" /><small>{years}</small></span></span>
            </button>
          ))}
          {/* What comes after the newest project, still open. */}
          {label === 'Projects' && <Link className="stop" to="/contact"><span aria-hidden="true">☕</span>Next stop: your project?<Arrow /></Link>}
        </RoadmapChart>
      ))}
    </>
  );
};

export default Roadmap;
