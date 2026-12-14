// 네이버 블로그의 새 글 목록(RSS)을 읽어 src/data/news.json 을 갱신한다.
// 사용: node scripts/fetch-news.mjs
// 블로그 아이디는 src/data/site.ts 의 naverBlogId 에 적는다. 비어 있으면 아무것도 하지 않는다.
import { readFile, writeFile } from "node:fs/promises";

const siteTs = await readFile(new URL("../src/data/site.ts", import.meta.url), "utf8");
const blogId = (process.env.NAVER_BLOG_ID ?? siteTs.match(/naverBlogId:\s*"([^"]*)"/)?.[1] ?? "").trim();
// 특정 카테고리 글만 띄우려면 카테고리 이름을 적는다. 비우면 모든 글.
const onlyCategory = (process.env.NAVER_BLOG_CATEGORY ?? "").trim();
const outFile = new URL("../src/data/news.json", import.meta.url);

if (!blogId) {
  console.log("naverBlogId 가 비어 있어 소식을 갱신하지 않았습니다.");
  process.exit(0);
}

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

try {
  const res = await fetch(`https://rss.blog.naver.com/${blogId}.xml`);
  if (!res.ok) throw new Error(`RSS 응답 ${res.status}`);
  const xml = await res.text();
  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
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
    .filter((i) => i.title && i.link && (!onlyCategory || i.category === onlyCategory))
    .slice(0, 30);
  if (items.length === 0) throw new Error("읽어 온 글이 없습니다. 블로그 RSS 공개 설정을 확인하세요.");
  await writeFile(
    outFile,
    JSON.stringify({ source: "naver-blog", updatedAt: new Date().toISOString(), items }, null, 2) + "\n",
  );
  console.log(`소식 ${items.length}건을 갱신했습니다.`);
} catch (e) {
  // 실패해도 기존 news.json 을 그대로 두고 빌드는 계속한다.
  console.warn(`소식 갱신 실패: ${e.message}. 기존 목록을 유지합니다.`);
}
