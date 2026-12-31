import React, { FC, KeyboardEvent, PointerEvent, useContext, useEffect, useRef } from 'react';
import { ThemeContext } from 'styled-components';
import { useReducedMotion } from '../utils/motion';

// A place on the sphere, with its longitude and Mercator height for the flat map.
type Point = [number, number, number, number, number];
type Spot = [number, number, number];

const HOME: [number, number] = [-8.61, 41.15]; // Porto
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
const between = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
const smooth = (value: number) => { const t = between(value, 0, 1); return t * t * (3 - 2 * t); };
const mercator = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (between(lat, -84, 84) * rad) / 2));
const onSphere = (lon: number, lat: number): Point => [
  Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lon * rad), lon * rad, mercator(lat),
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
    const [x, y, z] = [0, 1, 2].map((k) => u * a[k] + v * b[k]);
    return [x * lift, y * lift, z * lift, Math.atan2(x, z), mercator(Math.asin(y) / rad)] as Point;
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

// A small figure that stands on Portugal and waves.
const drawFigure = (ctx: CanvasRenderingContext2D, x: number, y: number, time: number) => {
  // It waves for a moment, rests and waves again.
  const swing = time % 4200 < 2400 ? Math.sin(time / 130) * 0.45 : 0;
  const hand = [Math.sin(0.65 + swing) * 9, -14 - Math.cos(0.65 + swing) * 9];
  ctx.save();
  ctx.translate(x, y - 3);
  ctx.scale(1.3, 1.3);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  [['#0B2545', 5.5, 5], ['#fff', 2.6, 3.6]].forEach(([color, width, head]) => {
    ctx.strokeStyle = color as string;
    ctx.fillStyle = color as string;
    ctx.lineWidth = width as number;
    ctx.beginPath();
    ctx.moveTo(-4, 0); ctx.lineTo(0, -7); ctx.lineTo(4, 0); // legs
    ctx.moveTo(0, -7); ctx.lineTo(0, -15); // body
    ctx.moveTo(-6, -9); ctx.lineTo(0, -14); ctx.lineTo(hand[0], hand[1]); // arms
    ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -20, head as number, 0, 7); ctx.fill();
  });
  ctx.restore();
};

// A globe to turn by hand. Dots travel along each route in both directions, like information in a network.
const Globe: FC = () => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { title } = useContext(ThemeContext);
  const still = useReducedMotion();
  const palette = useRef(PALETTES.light);
  palette.current = PALETTES[title === 'dark' ? 'dark' : 'light'];
  const view = useRef({ ...VIEW, zoom: 1, intro: -1, sway: 0, speed: 0, touched: 0, pointer: null as { x: number; y: number } | null, drag: false, pinch: 0, pinched: false });
  const fingers = useRef(new Map<number, { x: number; y: number }>());
  const redraw = useRef<() => void>(() => undefined);

  const zoomBy = (factor: number) => {
    const v = view.current;
    v.zoom = between(v.zoom * factor, 1, MAX_ZOOM);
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
    if (!still && view.current.intro < 0 && !view.current.touched) Object.assign(view.current, { lat: HOME[1], zoom: CLOSE, intro: 0 });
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
      // Like online maps: a flat map up close, which curves into a globe while zooming out.
      const flat = smooth((zoom - 1.15) / 0.75);
      const middle = mercator(lat);
      let near = 0; // the last longitude, so a shape never breaks where the map wraps around
      const project = ([x, y, z, spotLon, spotLat]: Point, surface = false): Spot => {
        let east = x * cosLon - z * sinLon;
        const depth = x * sinLon + z * cosLon;
        let up = y * cosLat - depth * sinLat;
        const front = y * sinLat + depth * cosLat;
        if (surface && front < 0) { // land behind the globe rests on its edge
          const edge = Math.hypot(east, up) || 1;
          east /= edge;
          up /= edge;
        }
        if (!flat) return [east, up, front];
        const gap = spotLon - lon * rad;
        near = gap - 2 * Math.PI * Math.round((gap - near) / (2 * Math.PI));
        return [east + (near * cosLat - east) * flat, up + ((spotLat - middle) * cosLat - up) * flat, front + (1 - front) * flat];
      };
      const shape = (points: Point[], surface = false) => { near = 0; return points.map((p) => project(p, surface)); };
      const px = (p: Spot) => c + p[0] * r;
      const py = (p: Spot) => c - p[1] * r;
      // Routes rise above the surface, so they stay visible a little past the edge.
      const shown = (p: Spot) => p[2] > 0 || Math.hypot(p[0], p[1]) > 1;
      const dot = (p: Spot, radius: number) => { ctx.beginPath(); ctx.arc(px(p), py(p), radius, 0, 7); ctx.fill(); };

      ctx.setTransform(density, 0, 0, density, 0, 0);
      ctx.clearRect(0, 0, size, size);
      // Up close the map fills a square. Its corners round into a circle, which opens for the routes at the end.
      const open = between((1.04 - zoom) / 0.04, 0, 1);
      const square = smooth((zoom - 1.45) / 0.45);
      const half = base * (1.04 - 0.04 * square) + (c - base * 1.04) * open;
      ctx.save();
      ctx.beginPath();
      if (square && ctx.roundRect) ctx.roundRect(c - half, c - half, half * 2, half * 2, half + (16 - half) * square);
      else ctx.arc(c, c, half, 0, 7);
      ctx.clip();
      const ocean = ctx.createRadialGradient(c - r * 0.35, c - r * 0.4, r * 0.1, c, c, r);
      sea.forEach((color, i) => ocean.addColorStop(i / 2, color));
      ctx.fillStyle = ocean;
      ctx.beginPath(); ctx.arc(c, c, r, 0, 7); ctx.fill();

      ctx.strokeStyle = border;
      ctx.lineWidth = 0.6;
      land?.forEach(({ tone, rings }) => {
        ctx.fillStyle = tones[tone];
        rings.forEach((ring) => {
          const points = shape(ring, true);
          if (!points.some((p) => p[2] > 0)) return;
          ctx.beginPath();
          points.forEach((p) => ctx.lineTo(px(p), py(p)));
          ctx.closePath(); ctx.fill(); ctx.stroke();
        });
      });

      const shade = ctx.createRadialGradient(c - r * 0.3, c - r * 0.35, r * 0.5, c, c, r);
      shade.addColorStop(0, 'rgba(4, 20, 45, 0)');
      shade.addColorStop(1, `rgba(4, 20, 45, ${0.34 * (1 - flat)})`);
      ctx.fillStyle = shade;
      ctx.beginPath(); ctx.arc(c, c, r, 0, 7); ctx.fill();

      const routes = ROUTES.map(({ end, path }) => ({ end: shape([end])[0], path: shape(path) }));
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
      const home = shape([onSphere(...HOME)])[0];
      if (home[2] > 0) dot(home, 3.4);

      if (!still) {
        ctx.fillStyle = '#FFE08A';
        routes.forEach(({ path }, i) => {
          const turn = 3600 + (i % 3) * 700;
          [((time + i * 900) % turn) / turn, 1 - ((time + i * 900 + 1900) % turn) / turn].forEach((t) => {
            const at = t * (path.length - 1);
            const from = path[Math.floor(at)];
            const to = path[Math.ceil(at)];
            const p = from.map((value, k) => value + (to[k] - value) * (at % 1)) as Spot;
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
      if (home[2] > 0.15) drawFigure(ctx, px(home), py(home), still ? 3000 : time);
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
  }, [still]);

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
      const middle = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      if (v.pinch && v.pointer) {
        const scale = 137 / event.currentTarget.clientWidth / v.zoom;
        turn(((v.pointer.x - middle.x) * scale) / Math.max(Math.cos(v.lat * rad), 0.4), (middle.y - v.pointer.y) * scale);
        zoomBy(distance / v.pinch);
      }
      Object.assign(v, { pinch: distance, pointer: middle, pinched: true });
      return;
    }
    if (v.pinched) return; // the finger that stays after a pinch must not move the map
    if (v.pointer) {
      // A page scroll that starts on the globe must not end the opening.
      if (v.intro >= 0 && Math.abs(now.x - v.pointer.x) < 5) return;
      const scale = 137 / event.currentTarget.clientWidth / v.zoom;
      const lon = ((v.pointer.x - now.x) * scale) / Math.max(Math.cos(v.lat * rad), 0.4);
      turn(lon, (now.y - v.pointer.y) * scale);
      v.speed = Math.max(-0.12, Math.min(0.12, lon / 16));
    }
    v.pointer = now;
  };
  const up = (event: PointerEvent<HTMLCanvasElement>) => {
    fingers.current.delete(event.pointerId);
    const held = fingers.current.size > 0;
    Object.assign(view.current, { drag: held, pointer: null, pinch: 0, pinched: held && view.current.pinched });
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
