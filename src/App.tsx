import 'bootstrap/dist/css/bootstrap.css';
import { ThemeProvider } from 'styled-components';
import NavbarComp from './components/NavbarComp';
import Footer from './components/Footer';
import GlobalStyle from './styles/global';
import usePersistedState from './utils/usePersistedState';
import { withTransition } from './utils/motion';
import './styles/site.css';
import light from './styles/themes/light';
import dark from './styles/themes/dark';

const systemTheme = () => ({ title: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' });

const App = () => {
  // Only the title is read back, so palette changes reach returning visitors.
  const [{ title }, setTheme] = usePersistedState<{ title: string }>('theme', systemTheme());

  const toggleTheme = () => {
    const next = { title: title === 'dark' ? 'light' : 'dark' };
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
    <ThemeProvider theme={title === 'dark' ? dark : light}>
      <div className="App">
        <GlobalStyle />
        <NavbarComp toggleTheme={toggleTheme} />
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;
