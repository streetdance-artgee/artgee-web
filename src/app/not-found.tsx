import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pagehead" style={{ borderBottom: 0, minHeight: "50vh" }}>
      <div className="wrap">
        <div className="label">404</div>
        <h1 className="ko">페이지를 찾을 수 없습니다</h1>
        <p className="lede mute">주소가 바뀌었거나 없는 페이지입니다.</p>
        <p style={{ marginTop: 32 }}>
          <Link className="btn btn-primary" href="/">홈으로 가기</Link>
        </p>
      </div>
    </section>
  );
}
