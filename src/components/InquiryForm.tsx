import { site } from "@/data/site";

// 구글 폼을 페이지 안에 넣는다. 응답은 구글 폼의 응답 시트에 자동으로 쌓인다.
// 항목(행사 일시, 장소, 공연 형태, 예산 등)은 구글 폼 편집 화면에서 고친다.
export default function InquiryForm() {
  const src = `${site.bookingFormUrl}?embedded=true`;
  return (
    <div>
      <iframe
        src={src}
        title="아트지 섭외 문의 폼"
        loading="lazy"
        style={{ width: "100%", height: 980, border: "1px solid var(--color-paper-line)", background: "#fff" }}
      >
        문의 폼을 불러오는 중입니다.
      </iframe>
      <p style={{ marginTop: 12, fontSize: 14, color: "var(--color-ink-soft)" }}>
        폼이 보이지 않으면{" "}
        <a href={site.bookingFormUrl} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 700, textDecoration: "underline" }} data-track="booking_form_open">
          새 창에서 문의 폼 열기
        </a>
        를 눌러 주세요.
      </p>
    </div>
  );
}
