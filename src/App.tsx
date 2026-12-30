import { ThemeProvider, DefaultTheme } from 'styled-components';
import PortfolioPrototype from './components/PortfolioPrototype';
import GlobalStyle from './styles/global';
import usePeristedState from './utils/usePersistedState';
import light from './styles/themes/light';
import dark from './styles/themes/dark';

const App = () => {
  const [theme, setTheme] = usePeristedState<DefaultTheme>('theme', light);

  const toggleTheme = () => {
    setTheme(theme.title === 'light' ? dark : light);
  };

  return (
    <ThemeProvider theme={theme}>
      <div className="App">
        <GlobalStyle />
        <PortfolioPrototype toggleTheme={toggleTheme} />
      </div>
    </ThemeProvider>
  );
};

export default App;