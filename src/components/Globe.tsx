import React, { FC, KeyboardEvent, PointerEvent, useContext, useEffect, useRef } from 'react';
import { ThemeContext } from 'styled-components';
import { reducedMotion } from '../utils/motion';

type Point = [number, number, number];

const HOME: [number, number] = [-8.39, 40.85];
const VIEW = { lon: -12, lat: 32 };
// Places Rui works with or can work with remotely.
const PLACES: [string, number, number][] = [
  ['New York', -74, 40.7], ['Florida', -81.5, 28.1], ['Texas', -97.7, 30.3], ['Ireland', -6.3, 53.3], ['United Kingdom', -0.1, 51.5],
  ['Netherlands', 4.9, 52.4], ['Germany', 13.4, 52.5], ['Switzerland', 8.5, 47.4], ['Finland', 24.9, 60.2], ['United Arab Emirates', 55.3, 25.2],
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
    const lift = 1 + 0.19 * angle * Math.sin(Math.PI * t);
    return [0, 1, 2].map((k) => (u * a[k] + v * b[k]) * lift) as Point;
  });
};
const ROUTES = PLACES.map(([name, lon, lat]) => ({ name, end: onSphere(lon, lat), path: route([lon, lat]) }));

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
  const view = useRef({ ...VIEW, speed: 0, touched: 0, pointer: null as { x: number; y: number } | null, drag: false });
  const redraw = useRef<() => void>(() => undefined);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return undefined;
    const still = reducedMotion();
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
      const { lon, lat, pointer, drag } = view.current;
      const c = size / 2;
      const r = c * 0.965;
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

      const routes = ROUTES.map(({ name, end, path }) => ({ name, end: project(end), path: path.map(project) }));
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

      const near = pointer && !drag && [...routes, { name: 'Portugal', end: home }]
        .map(({ name, end }) => ({ name, end, away: Math.hypot(px(end) - pointer.x, py(end) - pointer.y) }))
        .filter(({ end, away }) => end[2] > 0 && away < 16)
        .sort((a, b) => a.away - b.away)[0];
      if (near) {
        ctx.font = '600 13px system-ui, sans-serif';
        const width = ctx.measureText(near.name).width + 16;
        const x = Math.max(4, Math.min(px(near.end) - width / 2, size - width - 40));
        const y = py(near.end) - 36;
        ctx.fillStyle = 'rgba(9, 20, 40, 0.9)';
        ctx.fillRect(x, y, width, 25);
        ctx.fillStyle = '#fff';
        ctx.fillText(near.name, x + 8, y + 17);
      }
    };

    const step = (time: number) => {
      const elapsed = Math.min(time - last, 50);
      last = time;
      const v = view.current;
      if (!v.drag) {
        v.lon += v.speed * elapsed;
        v.speed *= 0.94;
        // Some seconds after the last touch, Portugal comes back to the front.
        if (v.touched && time - v.touched > 5000) {
          const gap = ((VIEW.lon - v.lon + 540) % 360 + 360) % 360 - 180;
          v.lon += gap * 0.04;
          v.lat += (VIEW.lat - v.lat) * 0.04;
          if (Math.abs(gap) < 0.05) v.touched = 0;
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
    v.touched = performance.now();
    redraw.current();
  };
  const down = (event: PointerEvent<HTMLCanvasElement>) => {
    Object.assign(view.current, { drag: true, speed: 0, pointer: place(event) });
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const move = (event: PointerEvent<HTMLCanvasElement>) => {
    const v = view.current;
    const now = place(event);
    if (v.drag && v.pointer) {
      const scale = 115 / event.currentTarget.clientWidth;
      const lon = (v.pointer.x - now.x) * scale;
      turn(lon, (now.y - v.pointer.y) * scale);
      v.speed = Math.max(-0.12, Math.min(0.12, lon / 16));
    }
    v.pointer = now;
    redraw.current();
  };
  const up = () => { view.current.drag = false; };
  const leave = () => { view.current.pointer = null; redraw.current(); };
  const key = (event: KeyboardEvent) => {
    const step = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 8], ArrowDown: [0, -8] }[event.key];
    if (!step) return;
    event.preventDefault();
    turn(step[0], step[1]);
  };

  return (
    <canvas
      ref={canvas} className="globe" role="img" tabIndex={0}
      aria-label={`Globe with connections between Portugal and ${PLACES.map(([name]) => name).join(', ')}. Drag it or use the arrow keys to turn it.`}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={leave} onKeyDown={key}
    />
  );
};

export default Globe;
