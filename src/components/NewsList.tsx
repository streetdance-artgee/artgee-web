"use client";

import { useEffect, useState } from "react";
import fallback from "@/data/news.json";

type Item = { title: string; date: string; category?: string; link?: string; summary?: string };

const fmt = (d: string) => d.replaceAll("-", ".");

const fallbackItems = fallback.items as Item[];
const fallbackIsExample = fallback.source === "example";

// 화면이 뜬 뒤 /api/news 로 네이버 블로그의 새 글을 받아 와 목록을 바꾼다.
// 받아 오지 못하면 빌드할 때 저장해 둔 목록을 그대로 보여 준다.
export default function NewsList({ limit, showNote }: { limit?: number; showNote?: boolean }) {
  const [items, setItems] = useState<Item[]>(fallbackItems);
  const [isExample, setIsExample] = useState(fallbackIsExample);

  useEffect(() => {
    let alive = true;
    fetch("/api/news")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!alive || !d?.ok || !Array.isArray(d.items) || d.items.length === 0) return;
        setItems(d.items as Item[]);
        setIsExample(false);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const shown = items.slice(0, limit ?? items.length);

  return (
    <>
      {showNote && isExample ? (
        <div className="note">예시 글입니다. 네이버 블로그를 연결하면 블로그 새 글이 이 자리에 자동으로 뜹니다.</div>
      ) : null}
      <div className="news">
        {shown.map((n) => {
          const inner = (
            <>
              <time dateTime={n.date}>{fmt(n.date)}</time>
              <span className="cat">{n.category ?? "소식"}</span>
              <span className="t">
                {n.title}
                {n.summary && !limit ? <small>{n.summary}</small> : null}
              </span>
              <span className="ar" aria-hidden="true">→</span>
            </>
          );
          return n.link ? (
            <a className="item" href={n.link} target="_blank" rel="noopener noreferrer" key={n.title + n.date}>
              {inner}
            </a>
          ) : (
            <div className="item" key={n.title + n.date}>
              {inner}
            </div>
          );
        })}
      </div>
    </>
  );
}
