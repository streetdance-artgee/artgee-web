import { basePath } from "@/data/site";

// public 폴더의 사진을 보여 준다.
export default function Photo({ src, alt, ratio = "16 / 9", position = "center" }: { src: string; alt: string; ratio?: string; position?: string }) {
  return (
    <div style={{ aspectRatio: ratio, overflow: "hidden", border: "1px solid var(--color-line)", background: "var(--color-surface)" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`${basePath}${src}`} alt={alt} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: position }} />
    </div>
  );
}
