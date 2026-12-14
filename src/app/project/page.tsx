import type { Metadata } from "next";
import Backdrop from "@/components/Backdrop";
import Photo from "@/components/Photo";
import Link from "next/link";
import { festivals, education } from "@/data/projects";

export const metadata: Metadata = {
  title: "PROJECT 축제 기획·문화예술교육",
  description:
    "아트지가 기획하는 스트릿 컬처 페스티벌과 배틀(Dongseong-ro is Burning, U.F.O Locking Battle, 스트릿부기파티), 꿈의 무용단 수성을 비롯한 문화예술교육 프로젝트.",
  keywords: ["동성로 이즈 버닝", "대구 스트릿댄스 배틀", "축제 기획", "꿈의 무용단 수성", "청소년 문화예술교육"],
  alternates: { canonical: "/project/" },
  openGraph: { title: "PROJECT | 아트지 협동조합 (ARTGEE)", url: "/project/" },
};

export default function ProjectPage() {
  return (
    <>
      <section className="pagehead has-backdrop">
        <Backdrop src="/images/bg/project-poster.jpg" position="center" video="/videos/project.mp4" />
        <div className="wrap">
          <div className="label">Festival · Battle · Education</div>
          <h1>Project</h1>
          <p className="lede">
            무대 밖에서도 거리문화의 판을 만듭니다. 대구 스트릿댄스 씬의 행사를 20년 넘게 이어 왔고,
            아동·청소년과 청년 예술가를 위한 교육을 운영합니다.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="label">Section 1</div>
          <h2 className="h2" style={{ marginBottom: 40 }}>스트릿 컬처 페스티벌 &amp; 배틀 기획</h2>
          <div className="figs figs3">
            <figure>
              <Photo src="/images/project/dongseongro-is-burning.jpg" alt="밤의 야외 무대에서 수상 팻말을 들고 모인 Dongseong-ro is Burning 참가자들" ratio="3 / 2" />
              <figcaption>Dongseong-ro is Burning · 수상자와 참가자</figcaption>
            </figure>
            <figure>
              <Photo src="/images/project/ufo-battle.jpg" alt="관객이 둘러앉은 공연장 한가운데에서 두 댄서가 맞붙은 U.F.O 락킹 배틀" ratio="3 / 2" />
              <figcaption>U.F.O Ultimate Funk Original Vol.3 · 배틀 현장</figcaption>
            </figure>
            <figure>
              <Photo src="/images/project/ufo-winners.jpg" alt="U.F.O 배틀 무대에서 수상 팻말을 든 우승자들과 심사위원들" ratio="3 / 2" />
              <figcaption>U.F.O Ultimate Funk Original Vol.3 · 심사위원과 수상자</figcaption>
            </figure>
            <figure>
              <Photo src="/images/project/groove-ro.jpg" alt="동성로 거리에 설치된 GROOVE:RO 무대와 버스킹 존 안내 현수막" ratio="3 / 2" />
              <figcaption>GROOVE:RO 동성로 · 2025 동성로 리빙랩 버스킹 무대</figcaption>
            </figure>
            <figure>
              <Photo src="/images/project/keep-bouncing.jpg" alt="위에서 내려다본 힙합 배틀 현장. 관객이 원을 만들고 가운데에서 댄서가 춤춘다" ratio="3 / 2" />
              <figcaption>Keep Bouncing · 아트지가 후원한 로컬 힙합 배틀</figcaption>
            </figure>
            <figure>
              <Photo src="/images/project/street-dance-fighter.jpg" alt="도심 거리에서 우승 팻말을 앞에 두고 모인 스트릿 댄스 파이터 참가자들" ratio="3 / 2" />
              <figcaption>Street Dance Fighter · 참가자 단체 사진</figcaption>
            </figure>
          </div>
          <div className="cards">
            {festivals.map((p) => (
              <article className="card" key={p.title}>
                <h3 className="t">{p.title}</h3>
                {p.sub ? <p className="s">{p.sub}</p> : null}
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="label">Section 2</div>
          <h2 className="h2" style={{ marginBottom: 40 }}>문화예술교육 및 청년 자립</h2>
          <div className="figs">
            <figure>
              <Photo src="/images/project/groove-up-workshop.jpg" alt="체육관에서 워크숍을 마치고 모여 앉은 거창 청소년 그루브업 댄스 워크숍 참가자들" ratio="3 / 2" />
              <figcaption>거창 청소년 그루브업 댄스 워크숍 · 2026.07.31</figcaption>
            </figure>
            <figure>
              <Photo src="/images/project/beat-class.jpg" alt="책상에 비트메이킹 장비를 놓고 청소년에게 설명하는 강사" ratio="3 / 2" />
              <figcaption>청소년 비트메이킹 수업</figcaption>
            </figure>
            <figure>
              <Photo src="/images/project/class.jpg" alt="연습실에서 동작을 맞춰 보는 스트릿댄스 수업" ratio="3 / 2" />
              <figcaption>스트릿댄스 수업</figcaption>
            </figure>
            <figure>
              <Photo src="/images/project/art-class.jpg" alt="스프레이로 칠한 캔버스가 놓인 책상에서 진행하는 청소년 그래피티 수업" ratio="3 / 2" />
              <figcaption>청소년 그래피티 수업</figcaption>
            </figure>
          </div>
          <div className="cards">
            {education.map((p) => (
              <article className="card" key={p.title}>
                <h3 className="t">{p.title}</h3>
                {p.sub ? <p className="s">{p.sub}</p> : null}
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap head" style={{ marginBottom: 0 }}>
          <h2 className="h2" style={{ marginTop: 0 }}>축제 기획과 교육 프로그램을 문의하세요</h2>
          <div className="acts">
            <Link className="btn btn-primary" href="/booking/" data-track="booking_click">기획·교육 문의하기</Link>
          </div>
        </div>
      </section>
    </>
  );
}
