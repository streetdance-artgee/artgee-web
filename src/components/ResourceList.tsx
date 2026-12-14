import { basePath } from "@/data/site";
import type { Resource } from "@/data/resources";

// 자료 목록. 준비된 자료는 내려받기 링크로, 아닌 자료는 "준비 중"으로 보여 준다.
export default function ResourceList({ items }: { items: Resource[] }) {
  return (
    <div className="cues">
      {items.map((r) => {
        const inner = (
          <>
            <span className="no">{r.format}</span>
            <span className="ttl res-ttl">{r.title}</span>
            <span className="desc">{r.desc}</span>
            <span className="rec">{r.ready ? "내려받기" : <span className="badge badge-wait">준비 중</span>}</span>
            <span className="arrow" aria-hidden="true">{r.ready ? "↓" : ""}</span>
          </>
        );
        return r.ready ? (
          <a className="cue" href={`${basePath}${r.file}`} download key={r.file} data-track="download" data-track-label={r.title}>
            {inner}
          </a>
        ) : (
          <div className="cue is-wait" key={r.file}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}
