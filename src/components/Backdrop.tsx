import { basePath } from "@/data/site";

// 구역 배경에 공연 사진을 깐다. 사진은 미리 같은 톤으로 보정해 두고(scripts/grade-photos.py),
// 글자가 읽히도록 검정을 옅게 덮는다.
// video 주소를 주면 사진 위에서 영상이 소리 없이 자동으로 반복 재생된다. 영상이 안 나오는 환경에서는 사진이 보인다.
export default function Backdrop({ src, position = "center 30%", video }: { src: string; position?: string; video?: string }) {
  const poster = `${basePath}${src}`;
  const videoSrc = video && video.startsWith("/") ? `${basePath}${video}` : video;
  return (
    <div className="backdrop" aria-hidden="true">
      <span className="ph" style={{ backgroundImage: `url(${poster})`, backgroundPosition: position }} />
      {videoSrc ? (
        // muted 속성이 HTML에 그대로 들어가야 자동 재생이 되므로 태그를 직접 적는다.
        <span
          dangerouslySetInnerHTML={{
            __html: `<video autoplay muted loop playsinline preload="metadata" poster="${poster}"><source src="${videoSrc}" type="video/mp4"></video>`,
          }}
        />
      ) : null}
      <span className="tone" />
    </div>
  );
}
