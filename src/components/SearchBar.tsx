import React from 'react';

type Props = {
  keyword: string;
  onKeywordChange: (value: string) => void;
  tag: string;
  onTagChange: (value: string) => void;
};

export const SearchBar: React.FC<Props> = ({ keyword, onKeywordChange, tag, onTagChange }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="タイトル/説明で検索"
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
      />
      <input
        type="text"
        placeholder="タグで絞り込み (例: React)"
        value={tag}
        onChange={(e) => onTagChange(e.target.value)}
      />
    </div>
  );
};


