import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Backdrop from "@/components/Backdrop";
import { site } from "@/data/site";
import { judgeq } from "@/data/judgeq";

export const metadata: Metadata = {
  title: "JUDGEQ 댄스 배틀·경연 운영 프로그램 저지큐",
  description:
    "저지큐(JudgeQ)는 아트지가 만든 댄스 배틀·경연대회 운영 프로그램입니다. 빠른 현장 접수, 쉬운 참가자 공지, 정확한 자동 채점을 한 번에 이어 갑니다. 공공기관 주관 청소년 경연대회용 위촉장, 채점표 서명, 상장 출력도 갖췄습니다. 아트지가 행사 현장에서 직접 운영합니다.",
  keywords: ["저지큐", "JudgeQ", "댄스배틀 채점 프로그램", "경연대회 심사 프로그램", "댄스대회 운영", "청소년 경연대회 심사", "심사위원 위촉장", "상장 출력"],
  alternates: { canonical: "/judgeq/" },
  openGraph: { title: "JUDGEQ | 아트지 협동조합 (ARTGEE)", url: "/judgeq/" },
};

const mail = `mailto:${site.email}?subject=${encodeURIComponent("[저지큐 행사 운영 문의]")}&body=${encodeURIComponent("행사명:\n행사 날짜:\n장소:\n종목과 부문:\n예상 참가자 수:\n연락처:\n")}`;

/* 이해를 돕는 그림. 실제 운영 화면이 아니라 결과만 단순하게 그린 것 */
const rank = [
  { n: "MANGO JACK", s: ["9.2", "8.8", "9.0"], t: "27.0" },
  { n: "COLD BREW", s: ["8.9", "8.7", "8.8"], t: "26.4" },
  { n: "PAPER MOON", s: ["8.5", "8.6", "8.4"], t: "25.5" },
];
const screens: Record<string, ReactNode> = {
  checkin: (
    <div className="jq-screen" role="img" aria-label="접수 예시. 번호 4자리 1005로 MANGO JACK의 접수가 끝난 모습">
      <div className="jq-bar" aria-hidden="true"><span>CHECK-IN</span><span>10:32</span></div>
      <div className="jq-ci" aria-hidden="true">
        <div className="pin"><b>1</b><b>0</b><b>0</b><b>5</b></div>
        <div className="who"><strong>MANGO JACK</strong><em>접수 완료</em></div>
      </div>
    </div>
  ),
  notice: (
    <div className="jq-screen" role="img" aria-label="공지 예시. 힙합 A조 명단과 결승 결과 공지 이미지">
      <div className="jq-bar" aria-hidden="true"><span>NOTICE</span><span>STREET BATTLE</span></div>
      <div className="jq-nt" aria-hidden="true">
        <div><h4>힙합 A조</h4><ol>{rank.map((r, i) => <li key={r.n}><i>{i + 1}</i>{r.n}</li>)}</ol></div>
        <div><h4>내 번호 찾기</h4><p><i>1</i>MANGO JACK</p><strong>A조 1번</strong></div>
      </div>
    </div>
  ),
  score: (
    <div className="jq-screen" role="img" aria-label="채점 예시. 심사위원 세 명의 점수가 합계와 순위로 정리된 모습">
      <div className="jq-bar" aria-hidden="true"><span>SCORE</span><span>TOTAL</span></div>
      <ol className="jq-sc" aria-hidden="true">
        {rank.map((r, i) => (
          <li key={r.n}><i>{i + 1}</i><strong>{r.n}</strong>{r.s.map((v, k) => <span key={k}>{v}</span>)}<b>{r.t}</b></li>
        ))}
      </ol>
    </div>
  ),
  stage: (
    <div className="jq-screen" role="img" aria-label="무대 화면 예시. 결승에서 MANGO JACK이 COLD BREW를 이긴 모습">
      <div className="jq-bar" aria-hidden="true"><span>STREET BATTLE</span><span>FINAL</span></div>
      <div className="jq-vs" aria-hidden="true">
        <div className="win"><small>WINNER</small><b>MANGO JACK</b></div>
        <i>VS</i>
        <div><small>&nbsp;</small><b>COLD BREW</b></div>
      </div>
    </div>
  ),
};

export default function JudgeqPage() {
  return (
    <>
      <section className="pagehead has-backdrop jq-head">
        <Backdrop src="/images/project/ufo-battle.jpg" position="center 60%" />
        <div className="wrap">
          <div className="label">Battle &amp; Competition Program</div>
          <h1>
            Judge<span className="accent">Q</span>
          </h1>
          <p className="lede">
            댄스 배틀과 경연대회를 접수부터 결과 발표까지 끊김 없이 이어 주는 운영 프로그램, 저지큐입니다.
            대구에서 배틀을 열어 온 아트지가 현장에서 필요한 것을 모아 만들었습니다.
          </p>
          <div className="acts" style={{ marginTop: 32 }}>
            <a className="btn btn-primary" href="#jq-contact" data-track="judgeq_inquiry_click">행사 운영 문의하기</a>
          </div>
          <ul className="jq-tags" aria-label="주요 기능">
            {judgeq.features.map((f) => <li key={f.id}><a href={`#jq-${f.id}`}>{f.tag}</a></li>)}
            <li><a href="#jq-contest">청소년 경연대회</a></li>
          </ul>
        </div>
      </section>

      {judgeq.features.map((f, i) => (
        <section className={`section jq-feat${i % 2 ? " paper" : ""}`} id={`jq-${f.id}`} key={f.id}>
          <div className={`wrap jq-show${i % 2 ? " flip" : ""}`}>
            <div>
              <div className="jq-en" aria-hidden="true">{f.en}</div>
              <h2 className="h2">{f.t}</h2>
              <p className="jq-p">{f.d}</p>
              <ul className="jq-li">
                {f.li.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
            <figure>
              {screens[f.id]}
              <figcaption>이해를 돕는 예시 그림 · 닉네임과 점수는 지어낸 것입니다</figcaption>
            </figure>
          </div>
        </section>
      ))}

      <section className="section jq-feat" id="jq-contest">
        <div className="wrap">
          <div className="jq-en" aria-hidden="true">Battle / Contest</div>
          <h2 className="h2">청소년 경연대회는 따로 준비했습니다</h2>
          <p className="jq-p">공공기관이 주관하는 청소년 경연대회는 배틀과 절차도, 남겨야 할 서류도 다릅니다. 저지큐는 배틀과 경연대회를 나눠 구성했습니다.</p>
          <div className="jq-two">
            <div className="b">
              <div className="k" aria-hidden="true">Battle</div>
              <h3 className="h3">스트릿댄스 배틀</h3>
              <ul className="jq-li">{judgeq.battle.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="c">
              <div className="k" aria-hidden="true">Contest</div>
              <h3 className="h3">공공기관 주관 청소년 경연대회</h3>
              <dl>{judgeq.contest.map((x) => <div key={x.t}><dt>{x.t}</dt><dd>{x.d}</dd></div>)}</dl>
            </div>
          </div>
          <figure className="jq-docs">
            <div role="img" aria-label="경연대회 서류 예시. 심사위원 위촉장, 서명 칸이 있는 채점표, 상장">
              <div className="doc" aria-hidden="true"><h4>위촉장</h4><p>성명 <b>홍길동</b></p><p>부문 <b>댄스 · 중등부</b></p><small>귀하를 심사위원으로 위촉합니다.</small><strong>○○청소년재단</strong></div>
              <div className="doc" aria-hidden="true"><h4>채점표</h4><ol><li>1번 팀<b>92</b></li><li>2번 팀<b>88</b></li><li>3번 팀<b>85</b></li></ol><strong className="sign">심사위원 서명<i /></strong></div>
              <div className="doc" aria-hidden="true"><h4>상장</h4><p><mark>최우수상</mark></p><p>댄스 중등부 <b>1번 팀</b></p><small>위 팀은 우수한 성적을 거두었기에 상장을 수여합니다.</small><strong>○○청소년재단</strong></div>
            </div>
            <figcaption>이해를 돕는 예시 그림 · 이름과 점수는 지어낸 것입니다</figcaption>
          </figure>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="label">Events</div>
          <h2 className="h2" style={{ marginBottom: 40 }}>이런 행사에 씁니다</h2>
          <div className="cards">
            {judgeq.events.map((e) => (
              <article className="card" key={e.t}>
                <h3 className="t">{e.t}</h3>
                <p style={{ marginTop: 8 }}>{e.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap two">
          <div>
            <div className="label">Service</div>
            <h2 className="h2" style={{ marginBottom: 28 }}>아트지가 현장에서 직접 운영합니다</h2>
            {judgeq.service.map((p) => (
              <div className="jq-plan" key={p.t}>
                <h3 className="h3">{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
          <div>
            <div className="label">Steps</div>
            <h2 className="h2" style={{ marginBottom: 28 }}>진행 순서</h2>
            <ol className="jq-steps">
              {judgeq.steps.map((s, i) => (
                <li key={s.t}>
                  <span className="n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3 className="h3">{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="label">FAQ</div>
          <h2 className="h2" style={{ marginBottom: 32 }}>자주 묻는 질문</h2>
          <div className="faq">
            {judgeq.faq.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary><h3 style={{ font: "inherit" }}>{f.q}</h3></summary>
                <p className="a">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="jq-contact">
        <div className="wrap head" style={{ marginBottom: 0 }}>
          <div>
            <h2 className="h2" style={{ marginTop: 0 }}>다음 행사를 저지큐로 준비해 보세요</h2>
            <p className="what">행사 날짜와 예상 참가자 수를 알려 주시면 운영 방법과 견적을 안내합니다.</p>
          </div>
          <div className="acts">
            <a className="btn btn-primary" href={mail} data-track="judgeq_email_click">메일로 문의하기</a>
            <a className="btn" href={`tel:${site.phone}`} data-track="call_click">{site.phone}</a>
          </div>
        </div>
        <div className="wrap jq-more">
          <Link href="/project/">아트지가 만든 배틀 보기</Link>
        </div>
      </section>
    </>
  );
}
