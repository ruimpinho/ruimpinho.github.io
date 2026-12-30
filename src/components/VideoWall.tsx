import React, { FC } from 'react';
import { VideoGrid } from '../styles/components';
import Video from './Video';

export interface VideoGroup { title: string; text: string; videos: { id: string; title: string }[] }

// Every video plays on the page itself, and grows to the full width while it does.
const VideoWall: FC<{ groups: VideoGroup[] }> = ({ groups }) => (
  <section id="videos" style={{ scrollMarginTop: 110 }}>
    {groups.map(({ title, text, videos }) => (
      <VideoGrid key={title}>
        <h2>{title}</h2>
        <p>{text}</p>
        <ul>
          {videos.map((video) => <li key={video.id}><Video {...video} /><span>{video.title}</span></li>)}
        </ul>
      </VideoGrid>
    ))}
  </section>
);

export default VideoWall;
