import type { Metadata } from "next";
import Backdrop from "@/components/Backdrop";
import Link from "next/link";
import Photo from "@/components/Photo";
import { site } from "@/data/site";
import { awards, history, overseas, values } from "@/data/awards";
import { members } from "@/data/members";
import { mediaPerformed, mediaProduced } from "@/data/media";
import { stats } from "@/data/stats";

export const metadata: Metadata = {
  title: "ABOUT 단체 소개·수상 이력",
  description:
    "아트지 협동조합의 비전과 핵심 가치, 연혁, 스페인 갓 탤런트 골든부저를 비롯한 수상·인증 이력, 해외 초청 공연을 소개합니다.",
  keywords: ["아트지 소개", "아트지 수상 이력", "스페인 갓 탤런트 골든부저", "대구 사회적기업 예술단체"],
  alternates: { canonical: "/about/" },
  openGraph: { title: "ABOUT | 아트지 협동조합 (ARTGEE)", url: "/about/" },
};

export default function About() {
  return (
    <>
      <section className="pagehead has-backdrop">
        <Backdrop src="/images/bg/about.jpg" position="center 70%" />
        <div className="wrap">
          <div className="label">About · Since 2012</div>
          <h1 className="ko">
            예술가의 시선으로 그리는
            <br />
            <span className="accent">거리문화의 축</span>
          </h1>
          <p className="lede mute">{site.sloganEn}</p>
          <p className="lede">{site.definition}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap two">
          <div className="prose">
            <div className="label">Who we are</div>
            <h2 className="h2" style={{ marginBottom: 24 }}>스트릿댄스를 가장 흥미로운 공연 예술로</h2>
            <p>
              아트지는 스트릿댄스를 기반으로 다양한 예술 장르와 현대 기술을 융합해 독창적인 댄스 공연을 제작하는 예술단체입니다.
              춤의 한계를 넘기 위해 스스로를 돌아보고, 다른 장르와 협업하며, 지금의 문화를 읽습니다.
            </p>
            <p>
              지역 청년 예술가가 지속해서 창작할 수 있는 생태계를 만들고, 서브컬처가 가진 역동적인 에너지를 공공의 사회적 가치로 바꿉니다.
              로컬에서 세계로 뻗어 나가는 문화예술 공동체를 지향합니다.
            </p>
            <p>{site.artisticDirector}</p>
          </div>
          <Photo src="/images/about/team.jpg" alt="검은 배경 앞에 모여 선 아트지 단원 여덟 명" ratio="3 / 4" position="center top" />
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="label">Core values</div>
          <h2 className="h2">핵심 가치</h2>
          <p className="what">
            스트릿댄스의 서브컬처 에너지를 바탕으로 청년 예술가의 자립 생태계와 지속 가능한 지역 문화 모델을 만듭니다.
          </p>
          <div className="three">
            {values.map((v) => (
              <article key={v.en}>
                <div className="k">{v.en}</div>
                <h3>{v.ko}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>

          <div className="label" style={{ marginTop: 88 }}>In numbers</div>
          <h2 className="h2">숫자로 보는 아트지</h2>
          <div className="stats">
            {stats.map((s) => (
              <div className="cell" key={s.what}>
                {s.value ? (
                  <div className="num">
                    {s.value}
                    <small>{s.unit}</small>
                  </div>
                ) : (
                  <div className="num wait">준비 중</div>
                )}
                <div className="what">{s.what}</div>
                <div className="sub">{s.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="label">Awards &amp; Certification</div>
          <h2 className="h2" style={{ marginBottom: 40 }}>주요 수상 및 인증 이력</h2>
          <div style={{ marginBottom: 40, maxWidth: 880 }}>
            <Photo src="/images/about/isdc-2024.jpg" alt="2024 ISDC World's Best Dance Crew 프로 부문 우승 트로피와 상금 보드를 든 아트지" ratio="3 / 2" />
            <p style={{ marginTop: 10, fontSize: 14, color: "var(--color-mute)" }}>2024 ISDC World&apos;s Best Dance Crew 프로 부문 우승 · 중국</p>
          </div>
          <ul className="rows">
            {awards.map((a) => (
              <li key={a.year + a.title}>
                <span className="y">{a.year}</span>
                <span>
                  {a.title}
                  {a.place ? <span className="p"> · {a.place}</span> : null}
                </span>
                <span className="r">{a.result}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap two">
          <div>
            <div className="label">History</div>
            <h2 className="h3" style={{ margin: "12px 0 24px" }}>조직 연혁</h2>
            <ul className="rows">
              {history.map((h) => (
                <li key={h.year} style={{ gridTemplateColumns: "80px 1fr" }}>
                  <span className="y">{h.year}</span>
                  <span>{h.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="label">Overseas invitation</div>
            <h2 className="h3" style={{ margin: "12px 0 24px" }}>해외 초청 공연</h2>
            <ul className="rows">
              {overseas.map((o) => (
                <li key={o.title} style={{ gridTemplateColumns: "1fr" }}>
                  <span>
                    {o.title}
                    <span className="p"> · {o.place}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="label">Film &amp; commercial</div>
          <h2 className="h2" style={{ marginBottom: 16 }}>영상 제작 및 참여</h2>
          <div className="prose" style={{ maxWidth: 620, marginBottom: 40 }}>
            <p>무대 밖에서도 기업 광고와 지자체 홍보영상, 교육영상을 만들고 안무와 출연으로 참여해 왔습니다.</p>
          </div>
          <div className="two">
            <div>
              <h3 className="h3" style={{ margin: "0 0 24px" }}>기획 · 제작</h3>
              <ul className="rows">
                {mediaProduced.map((m) => (
                  <li key={m.title} style={{ gridTemplateColumns: "1fr" }}>
                    <span>
                      {m.title}
                      <span className="p"> · {m.client}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="h3" style={{ margin: "0 0 24px" }}>안무 · 출연</h3>
              <ul className="rows">
                {mediaPerformed.map((m) => (
                  <li key={m.title} style={{ gridTemplateColumns: "1fr" }}>
                    <span>
                      {m.title}
                      <span className="p"> · {m.client}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="label">Members</div>
          <h2 className="h2" style={{ marginBottom: 40 }}>멤버</h2>
          <div className="cards">
            {members.map((m) => (
              <div className="card" key={m.name}>
                <p className="t en">{m.name}</p>
                {m.genre || m.intro ? <p className="s">{[m.genre, m.intro].filter(Boolean).join(" · ")}</p> : null}
                {m.instagram ? (
                  <p>
                    <a href={`https://www.instagram.com/${m.instagram}/`} target="_blank" rel="noopener noreferrer">
                      @{m.instagram}
                    </a>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ borderTop: "1px solid var(--color-line)" }}>
        <div className="wrap head" style={{ marginBottom: 0 }}>
          <h2 className="h2" style={{ marginTop: 0 }}>아트지와 함께할 무대를 찾고 계신가요?</h2>
          <div className="acts">
            <Link className="btn btn-primary" href="/booking/" data-track="booking_click">섭외 문의하기</Link>
            <Link className="btn" href="/works/">작품 보기</Link>
          </div>
        </div>
      </section>
    </>
  );
}
