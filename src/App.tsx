import React, { useMemo, useState } from 'react';
import './App.css';
import type { Video } from './types/video';
import videosJson from './data/videos.json';
import { SearchBar } from './components/SearchBar';
import { VideoGrid } from './components/VideoGrid';

function App() {
  const [keyword, setKeyword] = useState('');
  const [tag, setTag] = useState('');

  const videos = videosJson as unknown as Video[];

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    const tg = tag.trim().toLowerCase();
    return videos.filter((v) => {
      const inText = kw
        ? [v.title, v.description ?? ''].some((t) => t.toLowerCase().includes(kw))
        : true;
      const inTag = tg ? v.tags.some((t) => t.toLowerCase().includes(tg)) : true;
      return inText && inTag;
    });
  }, [videos, keyword, tag]);

  return (
    <div className="container">
      <header>
        <h1>ソフ会アーカイブ</h1>
      </header>

      <SearchBar
        keyword={keyword}
        onKeywordChange={setKeyword}
        tag={tag}
        onTagChange={setTag}
      />

      <VideoGrid videos={filtered} />
    </div>
  );
}

export default App;
