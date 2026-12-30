import { useEffect, useState } from 'react';

type Title = 'dark' | 'light';

const KEY = 'theme-choice'; // also read in index.html, before the first paint
const system = () => window.matchMedia('(prefers-color-scheme: dark)');
const saved = (): Title | null => {
  try {
    const value = localStorage.getItem(KEY);
    return value === 'dark' || value === 'light' ? value : null;
  } catch { return null; }
};

// Follows the visitor's system or browser, until they pick a theme with the switch.
export default function useThemeTitle(): [Title, (title: Title) => void] {
  const [choice, setChoice] = useState(saved);
  const [dark, setDark] = useState(() => system().matches);

  useEffect(() => {
    const query = system();
    const update = () => setDark(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  const choose = (title: Title) => {
    try { localStorage.setItem(KEY, title); } catch { /* the choice then lasts for this visit */ }
    setChoice(title);
  };
  return [choice || (dark ? 'dark' : 'light'), choose];
}
