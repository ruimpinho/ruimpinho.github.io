import { useHistory } from 'react-router-dom';
import { scrollToStop } from './journey';

// Opens a page, scrolls to one of its cards and highlights it briefly.
export default function useGoTo() {
  const history = useHistory();
  return (path: string, id?: string) => {
    if (history.location.pathname !== path) history.push(path);
    // Wait for the page to render before looking for the target.
    setTimeout(() => {
      const target = id && document.getElementById(id);
      if (!target) return;
      if (!scrollToStop(target)) target.scrollIntoView({ block: 'center' });
      target.classList.add('found');
      setTimeout(() => target.classList.remove('found'), 2400);
    }, 80);
  };
}
