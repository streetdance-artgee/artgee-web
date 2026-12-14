import type { Metadata } from "next";
import Link from "next/link";
import Backdrop from "@/components/Backdrop";
import ResourceList from "@/components/ResourceList";
import { site } from "@/data/site";
import { resources, resourceKinds } from "@/data/resources";

export const metadata: Metadata = {
  title: "자료실 · 소개서, 기술 조건표, 로고, 보도용 사진",
  description:
    "아트지 공연 소개서, 작품별 기술 조건표, 교사용 활동지, 로고, 보도용 사진을 내려받을 수 있습니다. 행사 담당자와 언론을 위한 자료실입니다.",
  keywords: ["아트지 소개서", "공연 기술 조건표", "테크니컬 라이더", "아트지 로고", "아트지 보도자료"],
  alternates: { canonical: "/booking/resources/" },
  openGraph: { title: "자료실 | 아트지 협동조합 (ARTGEE)", url: "/booking/resources/" },
};

export default function ResourcesPage() {
  return (
    <>
      <section className="pagehead has-backdrop">
        <Backdrop src="/images/bg/booking.jpg" />
        <div className="wrap">
          <div className="label">
            <Link href="/booking/">Booking</Link> · Press &amp; Venues
          </div>
          <h1 className="ko">자료실</h1>
          <p className="lede">
            행사 담당자와 언론을 위한 자료입니다. 소개서와 작품별 기술 조건표, 로고, 사진을 문의 전에 바로 받아 보실 수 있습니다.
          </p>
        </div>
      </section>

      {resourceKinds.map((k, i) => {
        const items = resources.filter((r) => r.kind === k.kind);
        if (items.length === 0) return null;
        return (
          <section className="section" style={i > 0 ? { paddingTop: 0 } : undefined} key={k.kind}>
            <div className="wrap">
              <div className="label">{k.en}</div>
              <h2 className="h2">{k.kind}</h2>
              <p style={{ margin: "12px 0 32px", maxWidth: "40em", color: "var(--color-mute)" }}>{k.lede}</p>
              <ResourceList items={items} />
            </div>
          </section>
        );
      })}

      <section className="section paper">
        <div className="wrap head" style={{ marginBottom: 0 }}>
          <div>
            <h2 className="h2" style={{ marginTop: 0 }}>필요한 자료가 없나요?</h2>
            <p className="what">
              <a href={`mailto:${site.email}`} data-track="email_click">{site.email}</a> 또는{" "}
              <a href={`tel:${site.phone}`} data-track="call_click">{site.phone}</a>로 알려 주시면 보내 드립니다.
            </p>
          </div>
          <div className="acts">
            <Link className="btn btn-primary" href="/booking/" data-track="booking_click">섭외 문의하기</Link>
          </div>
        </div>
      </section>
    </>
  );
}
