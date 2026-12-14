import type { Metadata } from "next";
import Backdrop from "@/components/Backdrop";
import NewsList, { isExampleNews } from "@/components/NewsList";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "NEWS 아트지 소식",
  description: "아트지 협동조합의 공연, 교육, 수상 소식. 네이버 블로그의 새 글과 함께 갱신됩니다.",
  alternates: { canonical: "/news/" },
  openGraph: { title: "NEWS | 아트지 협동조합 (ARTGEE)", url: "/news/" },
};

export default function NewsPage() {
  return (
    <>
      <section className="pagehead has-backdrop">
        <Backdrop src="/images/bg/news.jpg" />
        <div className="wrap">
          <div className="label">Latest</div>
          <h1>News</h1>
          <p className="lede">공연, 교육, 수상 소식을 전합니다. 글을 누르면 네이버 블로그에서 전체 내용을 볼 수 있습니다.</p>
          {isExampleNews ? (
            <div className="note">예시 글입니다. 네이버 블로그를 연결하면 블로그 새 글이 이 자리에 자동으로 뜹니다.</div>
          ) : null}
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2 className="sr-only">소식 목록</h2>
          <NewsList />
          {site.social.blog ? (
            <p style={{ marginTop: 32 }}>
              <a className="btn" href={site.social.blog} target="_blank" rel="noopener noreferrer">네이버 블로그에서 더 보기</a>
            </p>
          ) : null}
        </div>
      </section>
    </>
  );
}
