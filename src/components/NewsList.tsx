import news from "@/data/news.json";

type Item = { title: string; date: string; category?: string; link?: string; summary?: string };

const fmt = (d: string) => d.replaceAll("-", ".");

export const isExampleNews = news.source === "example";

export default function NewsList({ limit }: { limit?: number }) {
  const items = (news.items as Item[]).slice(0, limit ?? news.items.length);
  return (
    <div className="news">
      {items.map((n) => {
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
  );
}
