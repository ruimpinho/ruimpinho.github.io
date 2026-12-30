import React, { FC, useContext, useLayoutEffect, useRef, useState } from 'react';
import { Switch, Route, Redirect, Link, useLocation } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';
import ReactSwitch from 'react-switch';
import { ThemeContext } from 'styled-components';
import Home from './Home';
import About from './About';
import Job from './Job';
import ProjectPage from './ProjectPage';
import Projects from './Projects';
import RoseCase from './RoseCase';
import Contact from './Contact';
import NavItem from './NavItem';
import Search from './Search';
import { Icon, icons } from './Icon';
import { menu } from '../menu';
import { pages } from '../pages';

interface NavbarCompProps {
  toggleTheme: () => void;
}

const ThemeToggle: FC<{ toggleTheme: () => void }> = ({ toggleTheme }) => {
  const { title, colors } = useContext(ThemeContext);

  return (
    <div className="theme-toggle d-flex align-items-center gap-2">
      <Icon path={title === 'light' ? icons.sun : icons.moon} />
      <ReactSwitch
        onChange={toggleTheme}
        checked={title === 'dark'}
        checkedIcon={false}
        uncheckedIcon={false}
        onColor={colors.accent}
        handleDiameter={20}
        height={26}
        width={46}
        aria-label="Toggle dark mode"
      />
    </div>
  );
};

const Pages: FC = () => {
  const { pathname, hash, key } = useLocation();
  const lastPath = useRef('');
  // The braces matter: scrollTo returns a Promise in recent browsers, which React would treat as a cleanup.
  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    if (!target || !samePage) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const page = pages.find(({ path }) => path === pathname.replace(/(.)[-/]$/, '$1'));
    document.title = (page || pages[0]).title;
    // A link such as /projects/rose#rsna opens at that part of the page. On the same page, it scrolls there.
    if (target) target.scrollIntoView({ behavior: (samePage ? 'auto' : 'instant') as ScrollBehavior });
  }, [pathname, hash, key]);

  return (
    <main key={pathname} className="page">
      <Switch>
        <Route path="/" exact component={Home} />
        <Redirect from="/home" to="/" />
        <Route path="/experience/:id" component={Job} />
        <Route path="/projects/rose" component={RoseCase} />
        <Redirect from="/projects/smart-home-with-home-assistant" to="/projects/smart-home-automations" />
        <Route path="/projects/:id" component={ProjectPage} />
        <Route path="/projects" component={Projects} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        <Redirect to="/" />
      </Switch>
    </main>
  );
};

const NavbarComp: FC<NavbarCompProps> = ({ toggleTheme }) => {
  const [expanded, setExpanded] = useState(false);
  const { title } = useContext(ThemeContext);
  const close = () => setExpanded(false);

  return (
    <>
      <div>
        <Navbar variant={title === 'dark' ? 'dark' : 'light'} expand="md" fixed="top" expanded={expanded} onToggle={() => setExpanded(!expanded)}>
          <Container>
            <Navbar.Brand as={Link} to="/" onClick={close}>
              <img src="/logo.svg" width="32" height="32" alt="" className="me-2" />
              Rui Pinho
            </Navbar.Brand>
            <div className="nav-tools d-flex align-items-center gap-2 order-md-3">
              <Search />
              <div className="d-md-none">
                <ThemeToggle toggleTheme={toggleTheme} />
              </div>
              <Navbar.Toggle aria-label="Toggle navigation" />
            </div>
            <Navbar.Collapse>
              <Nav className="ms-auto">
                {menu.map((entry) => <NavItem key={entry.name} {...entry} close={close} />)}
              </Nav>
              <div className="d-none d-md-flex ms-md-3">
                <ThemeToggle toggleTheme={toggleTheme} />
              </div>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </div>
      <Pages />
    </>
  );
};

export default NavbarComp;