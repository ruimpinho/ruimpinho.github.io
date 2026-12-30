// On wide screens the journey is pinned and moves sideways, so a stop is reached by scrolling the page.
export function scrollToStop(target: Element) {
  const journey = target.closest<HTMLElement>('.journey');
  if (!journey) return false;
  const frame = journey.querySelector<HTMLElement>('.frame')!;
  if (getComputedStyle(frame).position !== 'sticky') return false;

  const stops = [...journey.querySelectorAll('.stop')];
  const top = journey.getBoundingClientRect().top + window.scrollY;
  const travel = journey.offsetHeight - window.innerHeight;
  window.scrollTo({ top: top + (travel * Math.max(stops.indexOf(target), 0)) / (stops.length - 1) });
  return true;
}
