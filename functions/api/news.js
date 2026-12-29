// 네이버 블로그 RSS를 Cloudflare 서버에서 읽어 홈페이지에 넘겨준다.
// 브라우저는 네이버 주소를 직접 못 읽기 때문에(CORS) 이 중계가 필요하다.
// 주소: https://artgee.kr/api/news
// 블로그를 바꾸려면 아래 BLOG_ID 만 고치면 된다.
const BLOG_ID = "artgee_official";
const MAX_ITEMS = 30;
const CACHE_SECONDS = 1800; // 30분 동안은 네이버에 다시 묻지 않는다

const decode = (s) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

const tag = (xml, name) => decode(xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`))?.[1] ?? "");

const parse = (xml) =>
  [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .map((m) => {
      const x = m[1];
      const d = new Date(tag(x, "pubDate"));
      return {
        title: tag(x, "title"),
        date: Number.isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 10),
        category: tag(x, "category") || "소식",
        link: tag(x, "link").split("?")[0],
        summary: tag(x, "description").slice(0, 90),
      };
    })
    .filter((i) => i.title && i.link)
    .slice(0, MAX_ITEMS);

export async function onRequest({ request, waitUntil }) {
  const cacheKey = new Request(new URL("/api/news", request.url).toString(), { method: "GET" });
  const cache = caches.default;

  const hit = await cache.match(cacheKey);
  if (hit) return hit;

  let body;
  let status = 200;
  try {
    const res = await fetch(`https://rss.blog.naver.com/${BLOG_ID}.xml`, {
      headers: { "user-agent": "Mozilla/5.0 (compatible; ArtgeeSite/1.0)" },
      cf: { cacheTtl: CACHE_SECONDS, cacheEverything: true },
    });
    if (!res.ok) throw new Error(`네이버 응답 ${res.status}`);
    const items = parse(await res.text());
    if (items.length === 0) throw new Error("읽어 온 글이 없습니다. 블로그 RSS 공개 설정을 확인하세요.");
    body = { ok: true, source: "naver-blog", updatedAt: new Date().toISOString(), items };
  } catch (e) {
    // 실패해도 홈페이지는 저장된 목록을 그대로 보여 준다.
    body = { ok: false, error: String(e && e.message ? e.message : e), items: [] };
    status = 200;
  }

  const out = new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      // 실패한 응답은 5분만 담아 두어 블로그가 돌아오면 금방 반영된다.
      "cache-control": body.ok
        ? `public, max-age=300, s-maxage=${CACHE_SECONDS}`
        : "public, max-age=60, s-maxage=300",
    },
  });
  if (waitUntil) waitUntil(cache.put(cacheKey, out.clone()));
  return out;
}
