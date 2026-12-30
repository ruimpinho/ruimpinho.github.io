import React, { FC, useState } from 'react';

// Shows the thumbnail and loads the YouTube player only when asked.
const Video: FC<{ id: string; title: string }> = ({ id, title }) => {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />;
  }
  return (
    <button type="button" className="project-preview video" onClick={() => setPlaying(true)} aria-label={`Play the ${title} video`}>
      <img src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
      <span className="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
    </button>
  );
};

export default Video;
