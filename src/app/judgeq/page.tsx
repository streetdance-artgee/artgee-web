import type { Metadata } from "next";
import Link from "next/link";
import Backdrop from "@/components/Backdrop";
import { site } from "@/data/site";
import { judgeq } from "@/data/judgeq";

export const metadata: Metadata = {
  title: "JUDGEQ 댄스 배틀·경연 운영 프로그램 저지큐",
  description:
    "저지큐(JudgeQ)는 아트지가 만든 댄스 배틀·경연대회 운영 프로그램입니다. 접수, 심사, 결과 발표를 한 번에 이어 갑니다. 아트지가 행사 현장에서 직접 운영합니다.",
  keywords: ["저지큐", "JudgeQ", "댄스배틀 채점 프로그램", "경연대회 심사 프로그램", "댄스대회 운영"],
  alternates: { canonical: "/judgeq/" },
  openGraph: { title: "JUDGEQ | 아트지 협동조합 (ARTGEE)", url: "/judgeq/" },
};

const mail = `mailto:${site.email}?subject=${encodeURIComponent("[저지큐 행사 운영 문의]")}&body=${encodeURIComponent("행사명:\n행사 날짜:\n장소:\n종목과 부문:\n예상 참가자 수:\n연락처:\n")}`;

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
        </div>
      </section>

      <section className="section">
        <div className="wrap jq-show">
          <div>
            <div className="label">On stage</div>
            <h2 className="h2">심사가 끝나면 결과가 바로 무대에 뜹니다</h2>
            <p className="jq-p">결과를 모으느라 음악이 멈추는 시간을 줄입니다. 행사마다 색과 이름을 바꿔 그 행사의 화면으로 보여 줍니다.</p>
          </div>
          <figure>
            <div className="jq-screen" role="img" aria-label="무대 화면 예시. 결승에서 MANGO JACK이 COLD BREW를 이긴 모습">
              <div className="jq-bar" aria-hidden="true"><span>STREET BATTLE</span><span>FINAL</span></div>
              <div className="jq-vs" aria-hidden="true">
                <div className="win"><small>WINNER</small><b>MANGO JACK</b></div>
                <i>VS</i>
                <div><small>&nbsp;</small><b>COLD BREW</b></div>
              </div>
            </div>
            <figcaption>관객이 보는 무대 화면 예시 · 닉네임은 지어낸 것입니다</figcaption>
          </figure>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="label">Why JudgeQ</div>
          <h2 className="h2">같은 행사, 모두가 덜 기다립니다</h2>
          <div className="three">
            {judgeq.benefits.map((b) => (
              <article key={b.k}>
                <div className="k">{b.k}</div>
                <h3>{b.t}</h3>
                <p>{b.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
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

      <section className="section paper">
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

      <section className="section">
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

      <section className="section paper" id="jq-contact">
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
