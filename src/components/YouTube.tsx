"use client";

import { useState } from "react";

// 유튜브 영상을 가볍게 넣는다. 처음에는 미리보기 그림만 보이고, 누르면 그 자리에서 재생된다.
export default function YouTube({ id, title, caption }: { id: string; title: string; caption?: string }) {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <div className="video" style={{ cursor: "default" }}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button type="button" className="video" onClick={() => setPlaying(true)} aria-label={`${title} 영상 재생`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt={`${title} 영상 미리보기`} loading="lazy" />
      <span className="cap">
        <span>{caption ?? title}</span>
        <span className="play">영상 보기 ▶</span>
      </span>
    </button>
  );
}
