import React, { FC, KeyboardEvent, PointerEvent, useContext, useEffect, useRef } from 'react';
import { ThemeContext } from 'styled-components';
import { reducedMotion } from '../utils/motion';

type Point = [number, number, number];

const HOME: [number, number] = [-8.39, 40.85];
const VIEW = { lon: -12, lat: 32 };
// The globe opens on Portugal and western Europe and moves away. Once it shows in full, it sways gently from side to side.
const CLOSE = 2.2;
const HOLD = 1000;
const AWAY = 4500;
const MAX_ZOOM = 4;
const SWAY = { angle: 32, period: 40000 };
// Places Rui works with or can work with remotely.
const PLACES: [string, number, number][] = [
  ['New York', -74, 40.7], ['Florida', -81.5, 28.1], ['Texas', -97.7, 30.3], ['California', -119.4, 36.5], ['Seattle', -122.3, 47.6],
  ['Colombia', -74.1, 4.7], ['Brazil', -46.6, -23.6], ['Morocco', -7.6, 33.6], ['Angola', 13.2, -8.8], ['Spain', -3.7, 40.4], ['France', 2.4, 48.9], ['Italy', 12.5, 41.9],
  ['Ireland', -6.3, 53.3], ['United Kingdom', -0.1, 51.5],
  ['Netherlands', 4.9, 52.4], ['Germany', 13.4, 52.5], ['Switzerland', 8.5, 47.4], ['Finland', 24.9, 60.2], ['United Arab Emirates', 55.3, 25.2], ['India', 77.6, 13],
];

// Land tones: ice, sand, three greens and Portugal.
const PALETTES = {
  light: { sea: ['#8FD0F2', '#3E93D0', '#1F6AA8'], land: ['#F4F8FB', '#E6D3A3', '#8CC084', '#7AB375', '#9CCB8D', '#FF9F1C'], border: 'rgba(255, 255, 255, 0.55)' },
  dark: { sea: ['#2F78B7', '#1B4F87', '#0C2B52'], land: ['#D5E2EC', '#C9B27C', '#5E9A63', '#4F8A57', '#6EA86F', '#FFB020'], border: 'rgba(9, 25, 48, 0.45)' },
};

const rad = Math.PI / 180;
const onSphere = (lon: number, lat: number): Point => [
  Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lon * rad),
];

// The shortest way over the sphere, slightly raised so it reads as a connection.
const route = ([lon, lat]: [number, number]): Point[] => {
  const a = onSphere(...HOME);
  const b = onSphere(lon, lat);
  const angle = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2]);
  return Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    const u = Math.sin((1 - t) * angle) / Math.sin(angle);
    const v = Math.sin(t * angle) / Math.sin(angle);
    const lift = 1 + 0.13 * angle * Math.sin(Math.PI * t);
    return [0, 1, 2].map((k) => (u * a[k] + v * b[k]) * lift) as Point;
  });
};
const ROUTES = PLACES.map(([, lon, lat]) => ({ end: onSphere(lon, lat), path: route([lon, lat]) }));

type Land = { tone: number; rings: Point[][] }[];
let land: Land | undefined;
const loadLand = async () => {
  if (!land) {
    const { default: data } = await import('../world.json');
    land = (data as unknown as [number, number[][]][]).map(([tone, rings]) => ({
      tone,
      rings: rings.map((flat) => flat.reduce<Point[]>((points, value, i) => {
        if (i % 2) points.push(onSphere(flat[i - 1] / 10, value / 10));
        return points;
      }, [])),
    }));
  }
};

// A globe to turn by hand. Dots travel along each route in both directions, like information in a network.
const Globe: FC = () => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { title } = useContext(ThemeContext);
  const palette = useRef(PALETTES.light);
  palette.current = PALETTES[title === 'dark' ? 'dark' : 'light'];
  const view = useRef({ ...VIEW, zoom: 1, intro: -1, sway: 0, speed: 0, touched: 0, pointer: null as { x: number; y: number } | null, drag: false, pinch: 0 });
  const fingers = useRef(new Map<number, { x: number; y: number }>());
  const redraw = useRef<() => void>(() => undefined);

  const zoomBy = (factor: number) => {
    const v = view.current;
    v.zoom = Math.max(1, Math.min(MAX_ZOOM, v.zoom * factor));
    v.intro = -1; // zooming by hand ends the opening
    v.speed = 0;
    v.touched = performance.now();
    redraw.current();
  };

  // A pinch over the globe zooms the globe. Everywhere else it still zooms the page.
  useEffect(() => {
    const el = canvas.current;
    if (!el) return undefined;
    const touch = (event: TouchEvent) => { if (event.touches.length > 1 && event.cancelable) event.preventDefault(); };
    // Browsers report a trackpad pinch as a wheel turn with the control key.
    const wheel = (event: WheelEvent) => {
      if (!event.ctrlKey) return;
      event.preventDefault();
      zoomBy(Math.exp(-Math.max(-40, Math.min(40, event.deltaY)) * 0.01));
    };
    // Safari has its own events, which on a phone come on top of the two fingers.
    let scale = 1;
    const gesture = (event: Event) => {
      event.preventDefault();
      const next = (event as Event & { scale: number }).scale;
      if (event.type === 'gesturechange' && !fingers.current.size) zoomBy(next / scale);
      scale = next;
    };
    const options = { passive: false };
    el.addEventListener('touchstart', touch, options);
    el.addEventListener('touchmove', touch, options);
    el.addEventListener('wheel', wheel, options);
    el.addEventListener('gesturestart', gesture, options);
    el.addEventListener('gesturechange', gesture, options);
    return () => {
      el.removeEventListener('touchstart', touch);
      el.removeEventListener('touchmove', touch);
      el.removeEventListener('wheel', wheel);
      el.removeEventListener('gesturestart', gesture);
      el.removeEventListener('gesturechange', gesture);
    };
  }, []);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return undefined;
    const still = reducedMotion();
    if (!still) Object.assign(view.current, { lat: HOME[1], zoom: CLOSE, intro: 0 });
    let frame = 0;
    let last = 0;
    let visible = false;

    const draw = (time: number) => {
      const size = el.clientWidth;
      const density = Math.min(window.devicePixelRatio || 1, 2);
      if (el.width !== Math.round(size * density)) {
        el.width = Math.round(size * density);
        el.height = el.width;
      }
      const { sea, land: tones, border } = palette.current;
      const { lon, lat, zoom } = view.current;
      const c = size / 2;
      const base = c * 0.832; // the margin leaves room for the raised routes
      const r = base * zoom;
      const [sinLon, cosLon, sinLat, cosLat] = [Math.sin(lon * rad), Math.cos(lon * rad), Math.sin(lat * rad), Math.cos(lat * rad)];
      const project = ([x, y, z]: Point): Point => {
        const east = x * cosLon - z * sinLon;
        const front = x * sinLon + z * cosLon;
        return [east, y * cosLat - front * sinLat, y * sinLat + front * cosLat];
      };
      const px = (p: Point) => c + p[0] * r;
      const py = (p: Point) => c - p[1] * r;
      // Routes rise above the surface, so they stay visible a little past the edge.
      const shown = (p: Point) => p[2] > 0 || Math.hypot(p[0], p[1]) > 1;
      const dot = (p: Point, radius: number) => { ctx.beginPath(); ctx.arc(px(p), py(p), radius, 0, 7); ctx.fill(); };

      ctx.setTransform(density, 0, 0, density, 0, 0);
      ctx.clearRect(0, 0, size, size);
      // Up close the globe is seen through a circle, which opens for the routes at the end.
      const open = Math.min(Math.max((1.04 - zoom) / 0.04, 0), 1);
      ctx.save();
      ctx.beginPath(); ctx.arc(c, c, base * 1.04 + (c - base * 1.04) * open, 0, 7); ctx.clip();
      const ocean = ctx.createRadialGradient(c - r * 0.35, c - r * 0.4, r * 0.1, c, c, r);
      sea.forEach((color, i) => ocean.addColorStop(i / 2, color));
      ctx.fillStyle = ocean;
      ctx.beginPath(); ctx.arc(c, c, r, 0, 7); ctx.fill();

      ctx.strokeStyle = border;
      ctx.lineWidth = 0.6;
      land?.forEach(({ tone, rings }) => {
        ctx.fillStyle = tones[tone];
        rings.forEach((ring) => {
          const points = ring.map(project);
          if (!points.some((p) => p[2] > 0)) return;
          ctx.beginPath();
          points.forEach((p) => {
            const edge = p[2] < 0 ? Math.hypot(p[0], p[1]) || 1 : 1; // points behind the globe rest on its edge
            ctx.lineTo(c + (p[0] / edge) * r, c - (p[1] / edge) * r);
          });
          ctx.closePath(); ctx.fill(); ctx.stroke();
        });
      });

      const shade = ctx.createRadialGradient(c - r * 0.3, c - r * 0.35, r * 0.5, c, c, r);
      shade.addColorStop(0, 'rgba(4, 20, 45, 0)');
      shade.addColorStop(1, 'rgba(4, 20, 45, 0.34)');
      ctx.fillStyle = shade;
      ctx.beginPath(); ctx.arc(c, c, r, 0, 7); ctx.fill();

      const routes = ROUTES.map(({ end, path }) => ({ end: project(end), path: path.map(project) }));
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 1.3;
      ctx.setLineDash([4, 4]);
      routes.forEach(({ path }) => {
        ctx.beginPath();
        path.forEach((p, i) => (i && shown(p) && shown(path[i - 1]) ? ctx.lineTo(px(p), py(p)) : ctx.moveTo(px(p), py(p))));
        ctx.stroke();
      });
      ctx.setLineDash([]);

      ctx.fillStyle = '#fff';
      routes.forEach(({ end }) => { if (end[2] > 0) dot(end, 2.6); });
      const home = project(onSphere(...HOME));
      if (home[2] > 0) dot(home, 3.4);

      if (!still) {
        ctx.fillStyle = '#FFE08A';
        routes.forEach(({ path }, i) => {
          const turn = 3600 + (i % 3) * 700;
          [((time + i * 900) % turn) / turn, 1 - ((time + i * 900 + 1900) % turn) / turn].forEach((t) => {
            const at = t * (path.length - 1);
            const from = path[Math.floor(at)];
            const to = path[Math.ceil(at)];
            const p = from.map((value, k) => value + (to[k] - value) * (at % 1)) as Point;
            if (shown(p)) dot(p, 1.7);
          });
        });
        if (home[2] > 0) {
          const beat = (time % 2600) / 2600;
          ctx.strokeStyle = `rgba(255, 255, 255, ${1 - beat})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(px(home), py(home), 4 + beat * 13, 0, 7); ctx.stroke();
        }
      }
      ctx.restore();
    };

    // The opening waits until the middle of the globe is in the part of the screen being read.
    const inView = () => {
      const { top, height } = el.getBoundingClientRect();
      const middle = top + height / 2;
      return middle > 0 && middle < window.innerHeight * 0.75;
    };

    const step = (time: number) => {
      const elapsed = Math.min(time - last, 50);
      last = time;
      const v = view.current;
      if (v.intro >= 0) {
        if (land && !v.drag && (v.intro > 0 || inView())) v.intro += elapsed;
        const t = Math.min(Math.max((v.intro - HOLD) / AWAY, 0), 1);
        v.zoom = CLOSE ** (1 - t * t * (3 - 2 * t));
        if (t === 1) v.intro = -1;
      } else if (!v.drag) {
        v.lon += v.speed * elapsed;
        v.speed *= 0.94;
        if (!v.touched && !still) {
          v.sway += elapsed;
          const ease = Math.min(v.sway / 4000, 1) ** 2;
          v.lon = VIEW.lon - SWAY.angle * ease * Math.sin((2 * Math.PI * v.sway) / SWAY.period);
          v.lat += (VIEW.lat - v.lat) * ease * Math.min(elapsed / 900, 1);
        }
        // Some seconds after the last touch, Portugal comes back to the front. A closer look gets more time.
        if (v.touched && time - v.touched > (v.zoom > 1.05 ? 10000 : 5000)) {
          const gap = ((VIEW.lon - v.lon + 540) % 360 + 360) % 360 - 180;
          v.lon += gap * 0.04;
          v.lat += (VIEW.lat - v.lat) * 0.04;
          v.zoom += (1 - v.zoom) * 0.04;
          if (Math.abs(gap) < 0.05 && v.zoom < 1.002) Object.assign(v, { touched: 0, zoom: 1, speed: 0, sway: 0 });
        }
      }
      draw(time);
      frame = requestAnimationFrame(step);
    };

    redraw.current = () => { if (still && visible) draw(0); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (!visible) return;
      loadLand().then(() => redraw.current()).catch(() => undefined);
      if (still) draw(0);
      else frame = requestAnimationFrame((time) => { last = time; step(time); });
    });
    observer.observe(el);
    const resize = () => redraw.current();
    window.addEventListener('resize', resize);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('resize', resize); };
  }, []);

  useEffect(() => redraw.current(), [title]);

  const place = (event: PointerEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };
  const turn = (lon: number, lat: number) => {
    const v = view.current;
    v.lon += lon;
    v.lat = Math.max(-60, Math.min(75, v.lat + lat));
    v.intro = -1; // turning it by hand ends the opening
    v.touched = performance.now();
    redraw.current();
  };
  const down = (event: PointerEvent<HTMLCanvasElement>) => {
    fingers.current.set(event.pointerId, place(event));
    Object.assign(view.current, { drag: true, speed: 0, pointer: place(event), pinch: 0 });
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const move = (event: PointerEvent<HTMLCanvasElement>) => {
    const v = view.current;
    const now = place(event);
    if (!fingers.current.has(event.pointerId)) return;
    fingers.current.set(event.pointerId, now);
    if (fingers.current.size > 1) {
      const [a, b] = [...fingers.current.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (v.pinch) zoomBy(distance / v.pinch);
      v.pinch = distance;
      v.pointer = null;
      return;
    }
    if (v.pointer) {
      // A page scroll that starts on the globe must not end the opening.
      if (v.intro >= 0 && Math.abs(now.x - v.pointer.x) < 5) return;
      const scale = 133 / event.currentTarget.clientWidth / v.zoom;
      const lon = (v.pointer.x - now.x) * scale;
      turn(lon, (now.y - v.pointer.y) * scale);
      v.speed = Math.max(-0.12, Math.min(0.12, lon / 16));
    }
    v.pointer = now;
  };
  const up = (event: PointerEvent<HTMLCanvasElement>) => {
    fingers.current.delete(event.pointerId);
    // The finger that stays goes on turning the globe from where it is.
    Object.assign(view.current, { drag: fingers.current.size > 0, pointer: null, pinch: 0 });
  };
  const key = (event: KeyboardEvent) => {
    const zoom = !event.ctrlKey && !event.metaKey && { '+': 1.25, '=': 1.25, '-': 0.8 }[event.key];
    if (zoom) {
      event.preventDefault();
      zoomBy(zoom);
      return;
    }
    const step = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[event.key];
    if (!step) return;
    event.preventDefault();
    turn(step[0], step[1]);
  };

  return (
    <canvas
      ref={canvas} className="globe" role="img" tabIndex={0}
      aria-label={`Globe with connections between Portugal and ${PLACES.map(([name]) => name).join(', ')}. Drag it or use the arrow keys to turn it, and pinch it or use the plus and minus keys to zoom.`}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}
    />
  );
};

export default Globe;
