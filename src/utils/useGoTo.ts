import { useHistory } from 'react-router-dom';
import { scrollToStop } from './journey';

// Opens a page, scrolls to one of its sections, or to a card, which is highlighted briefly.
export default function useGoTo() {
  const history = useHistory();
  return (path: string, id?: string) => {
    if (history.location.pathname !== path) history.push(path);
    // Wait for the page to render before looking for the target.
    setTimeout(() => {
      const target = id && document.getElementById(id);
      if (!target) return;
      if (!scrollToStop(target)) target.scrollIntoView({ block: target.matches('section, h1') ? 'start' : 'center' });
      if (target.matches('section, h1')) return;
      target.classList.add('found');
      setTimeout(() => target.classList.remove('found'), 2400);
    }, 80);
  };
}
