import type { Metadata } from "next";
import Backdrop from "@/components/Backdrop";
import Link from "next/link";
import { notFound } from "next/navigation";
import YouTube from "@/components/YouTube";
import ImageSlot from "@/components/ImageSlot";
import Photo from "@/components/Photo";
import JsonLd from "@/components/JsonLd";
import { site } from "@/data/site";
import { works, getWork } from "@/data/works";
import ResourceList from "@/components/ResourceList";
import { resourcesFor } from "@/data/resources";

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const w = getWork(slug);
  if (!w) return {};
  const title = `${w.titleKo} (${w.title})`;
  return {
    title,
    description: w.summary,
    keywords: [w.titleKo, w.title, w.category, "아트지", "스트릿댄스 공연 섭외"],
    alternates: { canonical: `/works/${w.slug}/` },
    openGraph: { title: `${title} | 아트지 협동조합 (ARTGEE)`, description: w.summary, url: `/works/${w.slug}/`, type: "article" },
    twitter: { card: "summary_large_image", title, description: w.summary },
  };
}

export default async function WorkDetail({ params }: Props) {
  const { slug } = await params;
  const w = getWork(slug);
  if (!w) notFound();

  // 사진을 따로 넣지 않은 작품은 대표 사진 한 장을 보여 준다.
  const gallery = w.gallery ?? (w.imageReady && w.youtubeId ? [{ src: w.image, alt: w.imageAlt }] : []);
  const docs = resourcesFor(w.slug).filter((r) => r.kind !== "보도용 사진");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${w.titleKo} (${w.title})`,
    description: w.summary,
    genre: w.category,
    url: `${site.url}/works/${w.slug}/`,
    creator: { "@id": `${site.url}/#organization` },
  };

  return (
    <>
      <section className="pagehead has-backdrop">
        {w.imageReady ? <Backdrop src={w.image} position="center 75%" /> : null}
        <div className="wrap">
          <div className="label">
            <Link href="/works/">Works</Link> · {w.category}
            {w.status ? <span className="badge">{w.status}</span> : null}
            {w.bookable ? <span className="badge badge-ok">섭외 가능</span> : null}
          </div>
          <h1 style={{ fontSize: "clamp(48px, 9vw, 132px)" }}>{w.title}</h1>
          <p className="lede mute">{w.titleKo}</p>
          <p className="lede">{w.summary}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap two">
          <div>
            {w.youtubeId ? (
              <YouTube id={w.youtubeId} title={w.titleKo} />
            ) : w.imageReady ? (
              <Photo src={w.image} alt={w.imageAlt} />
            ) : (
              <ImageSlot src={w.image} alt={w.imageAlt} />
            )}
            <ul className="rows" style={{ marginTop: 24 }}>
              {w.record.map((r) => (
                <li key={r} style={{ gridTemplateColumns: "1fr" }}>
                  <span className="r">{r}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h3" style={{ marginBottom: 16 }}>공연 스펙</h2>
            <table className="spec">
              <tbody>
                {w.premiere ? <tr><th scope="row">초연</th><td>{w.premiere}년</td></tr> : null}
                <tr><th scope="row">러닝타임</th><td>{w.specs.runtime}</td></tr>
                <tr><th scope="row">출연 인원</th><td>{w.specs.cast}</td></tr>
                <tr><th scope="row">추천 대상</th><td>{w.specs.audience}</td></tr>
                <tr><th scope="row">기술 특징</th><td>{w.specs.tech}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap prose" style={{ marginLeft: "auto", marginRight: "auto", maxWidth: 1200 }}>
          <h2 className="h3" style={{ marginBottom: 16 }}>기획 의도 및 상세 설명</h2>
          <div style={{ maxWidth: "40em" }}>
            {w.description.map((d) => (
              <p key={d} style={{ marginBottom: "1em" }}>{d}</p>
            ))}
          </div>
        </div>
      </section>

      {gallery.length > 0 ? (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2 className="h3" style={{ marginBottom: 16 }}>공연 사진</h2>
            <div className="gallery">
              {gallery.map((g) => (
                <Photo key={g.src} src={g.src} alt={g.alt} ratio="3 / 2" />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap two">
          <div>
            <h2 className="h3" style={{ marginBottom: 16 }}>언론·심사평</h2>
            {w.reviews && w.reviews.length > 0 ? (
              <div style={{ borderTop: "1px solid var(--color-line)" }}>
                {w.reviews.map((r) => (
                  <blockquote className="quote" key={r.quote}>
                    <p>{r.quote}</p>
                    <cite>
                      {r.url ? (
                        <a href={r.url} target="_blank" rel="noopener noreferrer">{r.source}</a>
                      ) : (
                        r.source
                      )}
                    </cite>
                  </blockquote>
                ))}
              </div>
            ) : (
              <p><span className="badge badge-wait">준비 중</span></p>
            )}
          </div>
          <div>
            <h2 className="h3" style={{ marginBottom: 16 }}>출연·제작진</h2>
            {w.credits && w.credits.length > 0 ? (
              <table className="spec">
                <tbody>
                  {w.credits.map((c) => (
                    <tr key={c.role}>
                      <th scope="row">{c.role}</th>
                      <td>{c.names}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p><span className="badge badge-wait">준비 중</span></p>
            )}
          </div>
        </div>
      </section>

      {docs.length > 0 ? (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <h2 className="h3" style={{ marginBottom: 16 }}>섭외 자료</h2>
            <ResourceList items={docs} />
            <p style={{ marginTop: 16, fontSize: 15 }}>
              <Link href="/booking/resources/" data-track="resources_click" style={{ color: "var(--color-light)", fontWeight: 700 }}>
                자료실에서 전체 자료 보기 →
              </Link>
            </p>
          </div>
        </section>
      ) : null}

      <section className="section" style={{ borderTop: "1px solid var(--color-line)" }}>
        <div className="wrap head" style={{ marginBottom: 0 }}>
          <h2 className="h2" style={{ marginTop: 0 }}>
            「{w.titleKo}」 {w.status ? "공연 일정을" : "섭외를"} 문의하세요
          </h2>
          <div className="acts">
            <Link className="btn btn-primary" href="/booking/" data-track="booking_click">섭외 문의하기</Link>
            <Link className="btn" href="/works/">다른 작품 보기</Link>
          </div>
        </div>
      </section>
      <JsonLd data={jsonLd} />
    </>
  );
}
