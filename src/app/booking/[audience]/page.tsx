import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Backdrop from "@/components/Backdrop";
import CueList from "@/components/CueList";
import JsonLd from "@/components/JsonLd";
import { audiences, getAudience, steps } from "@/data/audiences";
import { works } from "@/data/works";
import ResourceList from "@/components/ResourceList";
import { resources } from "@/data/resources";

export const dynamicParams = false;

export function generateStaticParams() {
  return audiences.map((a) => ({ audience: a.slug }));
}

type Props = { params: Promise<{ audience: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { audience } = await params;
  const a = getAudience(audience);
  if (!a) return {};
  return {
    title: `${a.label} 섭외 안내 · ${a.title}`,
    description: a.lede,
    keywords: a.keywords,
    alternates: { canonical: `/booking/${a.slug}/` },
    openGraph: { title: `${a.label} 섭외 안내 | 아트지 협동조합 (ARTGEE)`, description: a.lede, url: `/booking/${a.slug}/` },
  };
}

export default async function AudiencePage({ params }: Props) {
  const { audience } = await params;
  const a = getAudience(audience);
  if (!a) notFound();

  const picked = a.works
    .map((p) => {
      const w = works.find((x) => x.slug === p.slug);
      return w ? { ...w, record: p.type ? [p.type, p.why] : [p.why] } : null;
    })
    .filter((w): w is NonNullable<typeof w> => w !== null);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <section className="pagehead has-backdrop">
        <Backdrop src={`/images/bg/booking-${a.slug}.jpg`} />
        <div className="wrap">
          <div className="label">
            <Link href="/booking/">Booking</Link> · {a.label}
          </div>
          <h1 className="ko">{a.title}</h1>
          <p className="lede">{a.lede}</p>
          <p className="acts" style={{ marginTop: 32 }}>
            <Link className="btn btn-primary" href="/booking/" data-track="booking_click" data-track-label={a.label}>
              섭외 문의하기
            </Link>
          </p>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="label">Why Artgee</div>
          <h2 className="h2">{a.label} 담당자께 드리는 세 가지</h2>
          <div className="three">
            {a.points.map((p) => (
              <article key={p.k}>
                <div className="k">{p.k}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="label">Recommended</div>
          <h2 className="h2" style={{ marginBottom: 40 }}>추천 작품</h2>
          <CueList items={picked} />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap two">
          <div>
            <div className="label">Process</div>
            <h2 className="h3" style={{ margin: "12px 0 24px" }}>진행 절차</h2>
            <ol className="rows">
              {steps.map((s, i) => (
                <li key={s.title} style={{ gridTemplateColumns: "56px 1fr" }}>
                  <span className="y">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <strong>{s.title}</strong>
                    <br />
                    <span className="p">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <div className="label">Conditions</div>
            <h2 className="h3" style={{ margin: "12px 0 24px" }}>공연 조건</h2>
            <table className="spec">
              <tbody>
                {a.conditions.map((c) => (
                  <tr key={c.name}>
                    <th scope="row">{c.name}</th>
                    <td>{c.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {a.slug === "school" ? (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="label">For teachers</div>
            <h2 className="h2">교사용 자료</h2>
            <p style={{ margin: "12px 0 32px", maxWidth: "40em", color: "var(--color-mute)" }}>
              공연 전후 수업에 쓸 수 있는 자료와 학교 공연 소개서입니다.
            </p>
            <ResourceList items={resources.filter((r) => r.kind === "교사용 자료" || r.title === "학교 공연 소개서")} />
          </div>
        </section>
      ) : null}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="label">FAQ</div>
          <h2 className="h2" style={{ marginBottom: 40 }}>{a.label} 자주 묻는 질문</h2>
          <div className="faq">
            {a.faq.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>
                  <h3 style={{ font: "inherit" }}>{f.q}</h3>
                </summary>
                <p className="a">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ borderTop: "1px solid var(--color-line)" }}>
        <div className="wrap head" style={{ marginBottom: 0 }}>
          <h2 className="h2" style={{ marginTop: 0 }}>일정과 장소만 알려 주셔도 됩니다</h2>
          <div className="acts">
            <Link className="btn btn-primary" href="/booking/" data-track="booking_click" data-track-label={a.label}>
              섭외 문의하기
            </Link>
            <Link className="btn" href="/works/">전체 작품 보기</Link>
            <Link className="btn" href="/booking/resources/" data-track="resources_click">자료실</Link>
          </div>
        </div>
      </section>
      <JsonLd data={faqJsonLd} />
    </>
  );
}
