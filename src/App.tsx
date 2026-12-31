import { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.css';
import { ThemeProvider } from 'styled-components';
import NavbarComp from './components/NavbarComp';
import Footer from './components/Footer';
import GlobalStyle from './styles/global';
import useThemeTitle from './utils/useThemeTitle';
import { withTransition } from './utils/motion';
import light from './styles/themes/light';
import dark from './styles/themes/dark';

const App = () => {
  const [title, setTheme] = useThemeTitle();
  const [printing, setPrinting] = useState(false);

  // Paper is always light, whatever the theme on the screen.
  useEffect(() => {
    const start = () => setPrinting(true);
    const end = () => setPrinting(false);
    window.addEventListener('beforeprint', start);
    window.addEventListener('afterprint', end);
    return () => { window.removeEventListener('beforeprint', start); window.removeEventListener('afterprint', end); };
  }, []);

  const toggleTheme = () => {
    const next = title === 'dark' ? 'light' : 'dark';
    const root = document.documentElement;
    root.classList.add('theme-change');
    const transition = withTransition(() => setTheme(next));
    if (!transition) {
      root.classList.remove('theme-change');
      return;
    }

    // Reveal the new theme in a circle that grows from the switch.
    const toggle = [...document.querySelectorAll('.theme-toggle')].find((el) => el.getClientRects().length);
    const box = toggle?.getBoundingClientRect();
    const x = box ? box.right - 24 : window.innerWidth;
    const y = box ? box.top + box.height / 2 : 0;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    transition.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 600, easing: 'cubic-bezier(0.2, 0, 0, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    }).catch(() => undefined);
    transition.finished.finally(() => root.classList.remove('theme-change'));
  };

  return (
    <ThemeProvider theme={title === 'dark' && !printing ? dark : light}>
      <div className="App">
        <GlobalStyle />
        <a className="skip" href="#content" onClick={(event) => { event.preventDefault(); document.getElementById('content')?.focus(); }}>Skip to main content</a>
        <span id="new-tab" hidden>Opens in a new tab</span>
        <NavbarComp toggleTheme={toggleTheme} />
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;
