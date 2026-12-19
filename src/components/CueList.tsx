import Link from "next/link";
import type { Work } from "@/data/works";

export default function CueList({ items }: { items: Work[] }) {
  return (
    <div className="cues">
      {items.map((w, i) => (
        <Link className="cue" href={`/works/${w.slug}/`} key={w.slug}>
          <span className="no">CUE {String(i + 1).padStart(2, "0")}</span>
          <span className="ttl">
            {w.title}
            {w.status ? <span className="badge">{w.status}</span> : null}
            {w.bookable ? <span className="badge badge-ok">섭외 가능</span> : null}
            <small>
              {w.titleKo} · {w.specs.runtime}
            </small>
          </span>
          <span className="desc">{w.summary}</span>
          <span className="rec">
            {w.record.map((r, j) => (
              <span key={r}>
                {j > 0 ? <br /> : null}
                {r}
              </span>
            ))}
          </span>
          <span className="arrow" aria-hidden="true">→</span>
        </Link>
      ))}
    </div>
  );
}
