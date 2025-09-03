import React from 'react';
import type { Video } from '../types/video';

type Props = {
  video: Video;
};

export const VideoCard: React.FC<Props> = ({ video }) => {
  const videoId = new URL(video.youtubeUrl).searchParams.get('v');
  const embedUrl = videoId ? `https://www.youtube.com/embed/${videoId}` : video.youtubeUrl;

  return (
    <article className="video-card">
      <div className="thumb">
        <iframe
          width="100%"
          height="200"
          src={embedUrl}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <div className="meta">
        <h3>{video.title}</h3>
        <p className="date">{new Date(video.date).toLocaleDateString('ja-JP')}</p>
        {video.speaker && <p className="speaker">登壇: {video.speaker}</p>}
        {video.tags?.length ? (
          <ul className="tags">
            {video.tags.map((t) => (
              <li key={t}>#{t}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
};


