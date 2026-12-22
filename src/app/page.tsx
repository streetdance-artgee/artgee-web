import type { CSSProperties } from "react";
import Link from "next/link";
import Backdrop from "@/components/Backdrop";
import Photo from "@/components/Photo";
import CueList from "@/components/CueList";
import NewsList, { isExampleNews } from "@/components/NewsList";
import { site } from "@/data/site";
import { works } from "@/data/works";
import stagePhotosData from "@/data/generated/gallery.json";

// ratio 는 사진의 가로:세로 비율. 휴대폰에서 사진을 자르지 않고 보여 주는 데 쓴다.
// 기존 artgee.kr처럼 큰 사진 위에 큰 글자를 얹은 이동 패널
const panels = [
  { href: "/about/", word: "About", ko: "단체 소개와 수상 이력", img: "/images/bg/about.jpg", pos: "center 70%", ratio: "4 / 3" },
  { href: "/works/", word: "Performance", ko: "대표 작품과 영상", img: "/images/bg/performance.jpg", pos: "center 35%", ratio: "16 / 9" },
  { href: "/project/", word: "Project", ko: "축제 기획과 문화예술교육", img: "/images/bg/project.jpg", pos: "center 60%", ratio: "16 / 9" },
];

// 첫 화면 "무대와 현장"에 보여 줄 사진. 사진을 바꾸려면 주소와 설명만 고친다.
// 무대와 현장 사진. content/gallery.json 에서 관리한다(관리 화면에서 사진을 올리면 여기에 더해진다).
const stagePhotos = stagePhotosData as { src: string; alt: string; pos: string }[];

export default function Home() {
  const featured = works.filter((w) => w.featured);
  return (
    <>
      <section className="hero has-backdrop">
        <Backdrop src="/images/works/illusion-dance-show.jpg" position="center 55%" video={site.heroVideo || undefined} />
        <div className="wrap">
          <div className="since">
            <span className="label">Street Dance Performance Group</span>
            <span className="label">Daegu, Korea · Since 2012</span>
          </div>
          <div className="foot-row">
            <div>
              <h1 aria-label="아트지 협동조합 ARTGEE">
                ART<span className="out">GEE</span>
              </h1>
              <p className="lead">
                스트릿댄스로 <em>가장 흥미로운 무대</em>를 만듭니다.
              </p>
              <p className="sub">{site.definition}</p>
              <div className="acts">
                <Link className="btn btn-primary" href="/booking/" data-track="booking_click">공연·행사 섭외 문의</Link>
                <Link className="btn" href="/works/">대표 작품 보기</Link>
              </div>
            </div>
            <Link className="cap" href="/works/illusion-dance-show/">
              Spain&apos;s Got Talent 2019
              <br />
              Golden Buzzer
              <small>일루전 댄스 쇼 영상 보기 →</small>
            </Link>
          </div>
        </div>
      </section>

      <section className="proof" aria-label="숫자로 보는 아트지">
        <div className="wrap">
          <div className="grid">
            <div className="cell">
              <div className="num">14년+</div>
              <div className="what">스트릿댄스 공연·기획 업력<br /><span className="res">2012년 대구 창단</span></div>
            </div>
            <div className="cell">
              <div className="num">2019</div>
              <div className="what">Got Talent España<br /><span className="res">만장일치 골든부저 · 해외팀 최초 파이널</span></div>
              <div className="where">스페인</div>
            </div>
            <div className="cell">
              <div className="num">2018</div>
              <div className="what">Snipes Funkin&apos; Stylez<br /><span className="res">팀 배틀 1위 · 한국팀 최초</span></div>
              <div className="where">독일</div>
            </div>
            <div className="cell">
              <div className="num ko">인증<br />사회적기업</div>
              <div className="what">고용노동부 인증<br /><span className="res">2022년 · 제2022-355호</span></div>
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="주요 페이지">
        {panels.map((p) => (
          <Link className="panel has-backdrop" href={p.href} key={p.href} style={{ "--ar": p.ratio } as CSSProperties}>
            <Backdrop src={p.img} position={p.pos} />
            <span className="word">{p.word}</span>
            <span className="ko">{p.ko}</span>
            <span className="arrow" aria-hidden="true">→</span>
          </Link>
        ))}
      </nav>

      <section className="section" id="works">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="label">Works</div>
              <h2 className="h2">세계 무대에서 검증된 작품</h2>
            </div>
            <Link className="btn" href="/works/">작품 전체 보기</Link>
          </div>
          <CueList items={featured} />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="label">On stage</div>
          <h2 className="h2" style={{ marginBottom: 40 }}>무대와 현장</h2>
          <div className="gallery">
            {stagePhotos.map((g) => (
              <Photo key={g.src} src={g.src} alt={g.alt} ratio="3 / 2" position={g.pos} />
            ))}
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <div className="label">What we do</div>
          <h2 className="h2">
            예술가의 시선으로 그리는 <em>거리문화의 축</em>
          </h2>
          <p className="what">공연을 만들고, 가르치고, 기획합니다.</p>
          <div className="three">
            <article>
              <div className="k">Show</div>
              <h3>공연 &amp; 쇼케이스</h3>
              <p>지자체 축제, 기업 행사, 국제 컨퍼런스에 맞춘 스트릿댄스 퍼포먼스를 선보입니다.</p>
              <ul>
                <li>갈라쇼 「THIS IS ARTGEE」</li>
                <li>찾아가는 학교 공연 「스트릿 딕셔너리」</li>
                <li>LG, 롯데홈쇼핑 광고 안무·출연</li>
              </ul>
              <Link className="more" href="/works/">작품 보기 →</Link>
            </article>
            <article>
              <div className="k">AI &amp; Art</div>
              <h3>AI·다원예술 창제작</h3>
              <p>지역의 이야기에 AI 미디어아트와 모션 센서를 결합한 모듈형 융복합 공연을 만듭니다.</p>
              <ul>
                <li>「Project B.A.T」 (제작 중)</li>
                <li>「철의 리듬」 「TOOLS &amp; DANCE」</li>
                <li>「詩-NERGY」</li>
              </ul>
              <Link className="more" href="/works/">융복합 작품 보기 →</Link>
            </article>
            <article>
              <div className="k">Project</div>
              <h3>축제 기획 &amp; 교육</h3>
              <p>스트릿 컬처 페스티벌을 연출하고, 아동·청소년 문화예술교육을 운영합니다.</p>
              <ul>
                <li>Dongseong-ro is Burning</li>
                <li>스트릿부기파티 (2003년부터)</li>
                <li>꿈의 무용단 수성</li>
              </ul>
              <Link className="more" href="/project/">기획·교육 보기 →</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="news">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="label">News</div>
              <h2 className="h2">아트지 소식</h2>
              {isExampleNews ? (
                <div className="note">예시 글입니다. 네이버 블로그를 연결하면 블로그 새 글이 이 자리에 자동으로 뜹니다.</div>
              ) : null}
            </div>
            <Link className="btn" href="/news/">소식 전체 보기</Link>
          </div>
          <NewsList limit={3} />
        </div>
      </section>

      <section className="section contact has-backdrop" style={{ borderTop: "1px solid var(--color-line)" }}>
        <Backdrop src="/images/bg/booking.jpg" position="center 60%" />
        <div className="wrap">
          <div className="label">Booking</div>
          <p className="big">
            Book <span className="accent">Artgee</span>
          </p>
          <div className="row">
            <div>
              <p>공연 종류, 희망 날짜, 장소를 알려 주시면 맞는 작품과 견적을 안내합니다.</p>
              <p style={{ fontSize: 15, marginBottom: 20 }}>
                <Link href="/booking/school/" style={{ textDecoration: "underline" }}>학교·교육청</Link>
                {" · "}
                <Link href="/booking/festival/" style={{ textDecoration: "underline" }}>지자체·축제</Link>
                {" · "}
                <Link href="/booking/corporate/" style={{ textDecoration: "underline" }}>기업·컨퍼런스</Link> 안내 보기
              </p>
              <div className="acts">
                <Link className="btn btn-primary" href="/booking/" data-track="booking_click">섭외 문의하기</Link>
                <a className="btn" href={`mailto:${site.email}`}>이메일 보내기</a>
              </div>
            </div>
            <dl className="info">
              <dt>전화</dt>
              <dd><a href={`tel:${site.phone}`}>{site.phone}</a></dd>
              <dt>이메일</dt>
              <dd>{site.email}</dd>
              <dt>주소</dt>
              <dd>{site.address}</dd>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
