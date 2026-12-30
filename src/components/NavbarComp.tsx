import React, { FC, useContext, useLayoutEffect, useState } from 'react';
import { HashRouter as Router, Switch, Route, Link, NavLink, useLocation } from 'react-router-dom';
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
import Search from './Search';
import { Icon, icons } from './Icon';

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
  const { pathname } = useLocation();
  // The braces matter: scrollTo returns a Promise in recent browsers, which React would treat as a cleanup.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <main key={pathname} className="page">
      <Switch>
        <Route path="/" exact component={Home} />
        <Route path="/home" component={Home} />
        <Route path="/experience/:id" component={Job} />
        <Route path="/projects/rose" component={RoseCase} />
        <Route path="/projects/:id" component={ProjectPage} />
        <Route path="/projects" component={Projects} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
      </Switch>
    </main>
  );
};

const NavbarComp: FC<NavbarCompProps> = ({ toggleTheme }) => {
  const [expanded, setExpanded] = useState(false);
  const { title } = useContext(ThemeContext);
  const close = () => setExpanded(false);

  return (
    <Router>
      <div>
        <Navbar variant={title === 'dark' ? 'dark' : 'light'} expand="md" fixed="top" expanded={expanded} onToggle={() => setExpanded(!expanded)}>
          <Container>
            <Navbar.Brand as={Link} to="/home" onClick={close}>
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
                <Nav.Link as={NavLink} onClick={close} to="/home" isActive={(_: unknown, { pathname }: { pathname: string }) => pathname === '/' || /^\/(home|experience)/.test(pathname)}>
                  Experience
                </Nav.Link>
                <Nav.Link as={NavLink} onClick={close} to="/projects">
                  Projects
                </Nav.Link>
                <Nav.Link as={NavLink} onClick={close} to="/about">
                  About
                </Nav.Link>
                <Nav.Link as={NavLink} onClick={close} to="/contact">
                  Contact
                </Nav.Link>
              </Nav>
              <div className="d-none d-md-flex ms-md-3">
                <ThemeToggle toggleTheme={toggleTheme} />
              </div>
            </Navbar.Collapse>
          </Container>
        </Navbar>
      </div>
      <Pages />
    </Router>
  );
};

export default NavbarComp;