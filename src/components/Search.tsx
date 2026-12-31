import React, { FC, KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react';
import { SearchDialog } from '../styles/components';
import useGoTo from '../utils/useGoTo';
import { education, experience, projects, scrum, skills, tools, certifications, languages, strengths, slug } from '../content';

interface Entry { group: string; title: string; detail: string; text: string; path?: string; id?: string; url?: string }

const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Everything on the site, as one searchable index.
const entries: Entry[] = [
  // First, so that the names of the methods lead to the chart that compares the projects.
  { group: 'Career roadmap: every project and how it was delivered', title: 'Projects by method: Waterfall, Agile and Scrum', detail: '', path: '/', id: 'roadmap-projects', text: 'timeline gantt methodology' },
  ...experience.map((job) => ({
    group: 'Experience', title: `${job.role}, ${job.company}`, detail: job.years, path: '/', id: slug(job.company),
    text: [...job.bullets, ...(job.tags || []), ...(job.clients || []).map(({ name }) => name)].join(' '),
  })),
  ...projects.map((p) => ({
    group: 'Projects', title: p.title || p.name, detail: [p.year, p.method].filter(Boolean).join(', '), path: '/projects', id: slug(p.name), text: [p.text, p.note, ...p.topics].join(' '),
  })),
  { group: 'Agile', title: 'Agile & Scrum', detail: '', path: '/', id: 'scrum', text: `agile ${scrum.text} ${scrum.events.map(({ name }) => name).join(' ')}` },
  ...skills.flatMap(({ area, items }) => items.map(([title]) => ({ group: 'Skills', title, detail: area, path: '/about', id: 'skills', text: '' }))),
  ...tools.rows.flat().map(([name]) => ({ group: 'Tools', title: name, detail: '', path: '/about', id: 'tools', text: 'technology' })),
  ...languages.map(([name, , note]) => ({ group: 'Languages', title: name, detail: note || '', path: '/about', id: 'languages', text: 'language' })),
  ...strengths.map(({ title, text }) => ({ group: 'Leadership', title, detail: '', path: '/about', id: 'leadership', text })),
  ...certifications.map(({ name, url }) => ({ group: 'Certifications', title: name, detail: '', ...(url ? { url } : { path: '/about', id: 'languages' }), text: 'certificate' })),
  ...education.map(({ title, place, years, text, bullets = [] }) => ({ group: 'Education', title, detail: years, path: '/about', id: 'education', text: `degree thesis ${place} ${text || ''} ${bullets.join(' ')}` })),
  { group: 'Contact', title: 'Email, location and time zone', detail: '', path: '/contact', text: 'contact hire cv remote' },
  { group: 'Contact', title: 'Download CV', detail: 'PDF', url: '/Rui-Pinho-CV.pdf', text: 'resume curriculum' },
];
const index = entries.map((entry) => ({ entry, title: normalize(entry.title), all: normalize(`${entry.title} ${entry.group} ${entry.detail} ${entry.text}`) }));

const Search: FC = () => {
  const goTo = useGoTo();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  const results = useMemo(() => {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    if (!words.length) return entries.filter(({ group }) => group === 'Experience' || group === 'Contact');
    return index
      .filter(({ all }) => words.every((word) => all.includes(word)))
      .sort((a, b) => Number(b.title.includes(words[0])) - Number(a.title.includes(words[0])))
      .slice(0, 8)
      .map(({ entry }) => entry);
  }, [query]);

  const open = () => {
    setQuery('');
    setActive(0);
    if (!dialog.current?.open) dialog.current?.showModal();
  };

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        open();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const go = (entry?: Entry) => {
    if (!entry) return;
    dialog.current?.close();
    if (entry.url) {
      window.open(entry.url, '_blank', 'noopener');
      return;
    }
    goTo(entry.path!, entry.id);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      if (results.length) setActive((active + step + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      go(results[active]);
    }
  };

  return (
    <>
      <button type="button" className="search-button" onClick={open} aria-label="Search this site">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.75" /><path d="m10.6 10.6 3.4 3.4" /></svg>
      </button>
      <SearchDialog ref={dialog} aria-label="Search this site" onClick={(event) => event.target === dialog.current && dialog.current?.close()}>
        <div className="panel">
          <input
            autoFocus type="search" value={query} placeholder="Search experience, projects and skills" onKeyDown={onKeyDown}
            onChange={(event) => { setQuery(event.target.value); setActive(0); }}
            role="combobox" aria-label="Search" aria-expanded={results.length > 0} aria-autocomplete="list" aria-controls="search-results" aria-activedescendant={results.length ? `result-${active}` : undefined}
          />
          <ul id="search-results" role="listbox" aria-label="Results">
            {results.map((entry, i) => (
              <li key={entry.group + entry.title} id={`result-${i}`} role="option" aria-selected={i === active} onMouseMove={() => i !== active && setActive(i)} onClick={() => go(entry)}>
                <span><b>{entry.title}</b><small>{entry.group}</small></span>
                <small>{entry.detail}</small>
              </li>
            ))}
          </ul>
          <p className="visually-hidden" role="status">{query && results.length ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : ''}</p>
          {!results.length && <p role="alert">No results for "{query}". Try a company, a tool or a topic.</p>}
        </div>
      </SearchDialog>
    </>
  );
};

export default Search;
