import React, { FC, FocusEvent, KeyboardEvent, MouseEvent, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Nav } from 'react-bootstrap';
import useGoTo from '../utils/useGoTo';
import { MenuEntry } from '../menu';

// A page link that shows shortcuts to the page's sections under the mouse or with the keyboard.
const NavItem: FC<MenuEntry & { close: () => void }> = ({ name, path, sections, pages = [], close }) => {
  const [open, setOpen] = useState(false);
  const goTo = useGoTo();

  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
  };
  const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
  const go = (event: MouseEvent, id: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    setOpen(false);
    close();
    goTo(path, id);
  };

  return (
    <div
      className="nav-entry" onBlur={onBlur} onKeyDown={onKeyDown}
      onFocus={(event) => { if (event.target.matches(':focus-visible')) setOpen(true); }}
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') setOpen(true); }}
      onPointerLeave={() => setOpen(false)}
    >
      <Nav.Link
        as={NavLink} to={path} onClick={() => { setOpen(false); close(); }}
        isActive={(_: unknown, { pathname }: { pathname: string }) => path === '/' ? pathname === '/' : pathname.startsWith(path)}
      >
        {name}
      </Nav.Link>
      {sections.length + pages.length > 0 && (
        <div className={`submenu ${open ? 'open' : ''}`}>
          <ul aria-label={pages.length ? `All ${name.toLowerCase()}` : `${name} sections`}>
            {sections.map(([label, id]) => <li key={id}><a href={`${path}#${id}`} onClick={(event) => go(event, id)}>{label}</a></li>)}
            {pages.map((page) => <li key={page.path}><Link lang={page.lang} to={page.path} onClick={() => { setOpen(false); close(); }}>{page.name}</Link></li>)}
          </ul>
        </div>
      )}
    </div>
  );
};

export default NavItem;
