import { useEffect, useLayoutEffect, useState } from 'react';
import { ThemeProvider, DefaultTheme } from 'styled-components';
import Portfolio from './components/Portfolio';
import RoseCase from './components/RoseCase';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import GlobalStyle from './styles/global';
import usePeristedState from './utils/usePersistedState';
import light from './styles/themes/light';
import dark from './styles/themes/dark';
import './components/portfolio.css';

// GitHub Pages only serves index.html, so case studies live behind a hash route.
const isRoseCase = () => window.location.hash === '#/work/rose';

const App = () => {
  const [theme, setTheme] = usePeristedState<DefaultTheme>('theme', light);
  const [showRose, setShowRose] = useState(isRoseCase);

  useEffect(() => {
    const onHashChange = () => setShowRose(isRoseCase());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useLayoutEffect(() => {
    document.title = showRose ? 'ROSE case study | Rui Pinho' : 'Rui Pinho | Senior IT Project Manager';
    const section = showRose ? null : document.getElementById(window.location.hash.slice(1));
    if (section) section.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [showRose]);

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <div className="site" data-theme={theme.title}>
        <SiteHeader isDark={theme.title === 'dark'} toggleTheme={() => setTheme(theme.title === 'light' ? dark : light)} />
        {showRose ? <RoseCase /> : <Portfolio />}
        <SiteFooter />
      </div>
    </ThemeProvider>
  );
};

export default App;
