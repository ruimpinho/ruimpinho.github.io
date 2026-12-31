import React, { FC, useEffect, useRef, useState } from 'react';

// Shows the thumbnail and loads the YouTube player only when asked.
// Phones do not let a video start with sound by itself, so there the main video of a page (`ready`)
// loads the player when it is about to be seen, and plays with one tap instead of two.
const PLAYER = 'https://www.youtube-nocookie.com';
const Play: FC = () => <span className="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>;

const Video: FC<{ id: string; title: string; ready?: boolean }> = ({ id, title, ready }) => {
  const [playing, setPlaying] = useState(false);
  const [near, setNear] = useState(false);
  const [started, setStarted] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const cover = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

  useEffect(() => {
    if (!ready || !button.current || !window.matchMedia('(hover: none) and (pointer: coarse)').matches) return undefined;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setNear(true); }, { rootMargin: '600px' });
    observer.observe(button.current);
    return () => observer.disconnect();
  }, [ready]);

  // The play button stays over the waiting player until YouTube says that the video started.
  useEffect(() => {
    if (!near || started) return undefined;
    const listen = ({ origin, source, data }: MessageEvent) => {
      if (origin !== PLAYER || source !== frame.current?.contentWindow || typeof data !== 'string') return;
      if (/"playerState":[13]\b/.test(data)) setStarted(true);
    };
    const touched = () => { if (document.activeElement === frame.current) setStarted(true); };
    window.addEventListener('message', listen);
    window.addEventListener('blur', touched);
    return () => { window.removeEventListener('message', listen); window.removeEventListener('blur', touched); };
  }, [near, started]);

  if (playing || near) {
    return (
      <>
        <iframe
          ref={frame}
          onLoad={() => frame.current?.contentWindow?.postMessage('{"event":"listening"}', PLAYER)}
          src={`${PLAYER}/embed/${id}?playsinline=1&rel=0${playing ? '&autoplay=1' : '&enablejsapi=1'}`}
          title={title}
          style={{ background: `#000 url(${cover}) center / cover` }}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
        />
        {!playing && !started && <Play />}
      </>
    );
  }
  return (
    <button ref={button} type="button" className="project-preview video" onClick={() => setPlaying(true)} aria-label={`Play the ${title} video`}>
      <img src={cover} alt="" loading="lazy" />
      <Play />
    </button>
  );
};

export default Video;
