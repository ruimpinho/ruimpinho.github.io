import React, { FC, useContext } from 'react';
import { HashRouter as Router, Switch, Route, Link } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';
import ReactSwitch from 'react-switch';
import { ThemeContext } from 'styled-components';
import Home from './Home';
import About from './About';
import Contact from './Contact';

interface NavbarCompProps {
  toggleTheme: () => void;
}

const ThemeToggle: FC<{ toggleTheme: () => void }> = ({ toggleTheme }) => {
  const { title, colors } = useContext(ThemeContext);

  return (
    <div className="d-flex align-items-center gap-2">
      <span aria-hidden="true">{title === 'light' ? '☀️' : '🌙'}</span>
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

const NavbarComp: FC<NavbarCompProps> = ({ toggleTheme }) => {
  return (
    <Router>
      <div>
        <Navbar bg="dark" variant="dark" expand="md" fixed="top">
          <Container>
            <Navbar.Brand as={Link} to="/home">
              <img src="https://ruimpinho.github.io/favicon.ico" width="36" alt="" className="me-2" />
              Rui Pinho
            </Navbar.Brand>
            <div className="d-flex align-items-center gap-2">
              <div className="d-md-none">
                <ThemeToggle toggleTheme={toggleTheme} />
              </div>
              <Navbar.Toggle aria-label="Toggle navigation" />
            </div>
            <Navbar.Collapse>
              <Nav className="ms-auto">
                <Nav.Link as={Link} to="/home">
                  Home
                </Nav.Link>
                <Nav.Link as={Link} to="/about">
                  About
                </Nav.Link>
                <Nav.Link as={Link} to="/contact">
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
      <div>
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/home" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/contact" component={Contact} />
        </Switch>
      </div>
    </Router>
  );
};

export default NavbarComp;