import type { Metadata } from "next";
import Backdrop from "@/components/Backdrop";
import InquiryForm from "@/components/InquiryForm";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { site } from "@/data/site";
import { faq } from "@/data/faq";
import { audiences } from "@/data/audiences";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BOOKING 공연·행사 섭외 문의",
  description:
    "지자체 축제, 기업 행사, 학교 공연, 축제 기획과 교육 섭외 문의. 견적 기준과 준비 정보, 자주 묻는 질문을 안내합니다.",
  keywords: ["스트릿댄스 공연 섭외", "행사 퍼포먼스 섭외", "축하공연 섭외", "공연 견적", "대구 공연팀 섭외"],
  alternates: { canonical: "/booking/" },
  openGraph: { title: "BOOKING | 아트지 협동조합 (ARTGEE)", url: "/booking/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function BookingPage() {
  return (
    <>
      <section className="pagehead has-backdrop">
        <Backdrop src="/images/bg/booking.jpg" />
        <div className="wrap">
          <div className="label">Booking &amp; FAQ</div>
          <h1>
            Book <span className="accent">Artgee</span>
          </h1>
          <p className="lede">
            행사 일시, 장소, 예상 관객, 희망 공연 시간, 예산 범위를 알려 주시면 맞는 작품과 견적을 안내합니다.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="label">Guide</div>
          <h2 className="h2" style={{ marginBottom: 40 }}>어떤 행사를 준비하고 계신가요?</h2>
          <div className="cues">
            {audiences.map((a, i) => (
              <Link className="cue" href={`/booking/${a.slug}/`} key={a.slug} style={{ gridTemplateColumns: "88px 1fr 1.6fr 32px" }}>
                <span className="no">{String(i + 1).padStart(2, "0")}</span>
                <span className="ttl" style={{ fontFamily: "var(--font-ko)", fontWeight: 800, fontSize: "clamp(22px,2.6vw,32px)", textTransform: "none", letterSpacing: "-.02em", lineHeight: 1.25 }}>
                  {a.label}
                </span>
                <span className="desc">{a.title}</span>
                <span className="arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap two">
          <div>
            <div className="label">Inquiry</div>
            <h2 className="h2" style={{ marginBottom: 32 }}>섭외 문의</h2>
            <InquiryForm />
          </div>
          <div>
            <div className="label">Direct</div>
            <h2 className="h3" style={{ margin: "12px 0 24px" }}>바로 연락하기</h2>
            <dl className="info">
              <dt style={{ color: "#a8a8a2" }}>전화</dt>
              <dd><a href={`tel:${site.phone}`} data-track="call_click">{site.phone}</a></dd>
              <dt style={{ color: "#a8a8a2" }}>이메일</dt>
              <dd><a href={`mailto:${site.email}`} data-track="email_click">{site.email}</a></dd>
              <dt style={{ color: "#a8a8a2" }}>주소</dt>
              <dd>{site.address}</dd>
            </dl>
            <h3 className="h3" style={{ margin: "36px 0 12px", fontSize: 18 }}>이렇게 적어 주시면 빠릅니다</h3>
            <ul style={{ fontSize: 15, color: "var(--color-ink-soft)", lineHeight: 1.9 }}>
              <li>행사 일시와 장소 (실내 / 야외)</li>
              <li>예상 관객층과 규모</li>
              <li>희망 공연 형태와 시간</li>
              <li>예산 범위</li>
            </ul>
            <p style={{ marginTop: 16, fontSize: 14, color: "var(--color-ink-soft)" }}>{site.certification}. 세금계산서 발행과 공공기관 행정 절차에 맞춰 진행합니다.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="label">FAQ</div>
          <h2 className="h2" style={{ marginBottom: 40 }}>섭외 및 협업 자주 묻는 질문</h2>
          <Faq />
        </div>
      </section>
      <section className="section" style={{ borderTop: "1px solid var(--color-line)" }}>
        <div className="wrap head" style={{ marginBottom: 0 }}>
          <div>
            <div className="label">Press &amp; Venues</div>
            <h2 className="h2">자료실</h2>
            <p style={{ marginTop: 12, color: "var(--color-mute)", maxWidth: "36em" }}>
              소개서, 작품별 기술 조건표, 로고, 보도용 사진을 문의 전에 받아 보실 수 있습니다.
            </p>
          </div>
          <div className="acts">
            <Link className="btn" href="/booking/resources/" data-track="resources_click">자료실 열기</Link>
          </div>
        </div>
      </section>
      <JsonLd data={faqJsonLd} />
    </>
  );
}
