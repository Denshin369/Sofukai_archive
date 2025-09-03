import React from 'react';
import type { Video } from '../types/video';
import { VideoCard } from './VideoCard';

type Props = {
  videos: Video[];
};

export const VideoGrid: React.FC<Props> = ({ videos }) => {
  if (!videos.length) {
    return <p>該当する動画がありません。</p>;
  }

  return (
    <section className="video-grid">
      {videos.map((v) => (
        <VideoCard key={v.id} video={v} />)
      )}
    </section>
  );
};


