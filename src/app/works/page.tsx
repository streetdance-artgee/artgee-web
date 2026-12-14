import type { Metadata } from "next";
import Backdrop from "@/components/Backdrop";
import WorksFilter from "@/components/WorksFilter";

export const metadata: Metadata = {
  title: "WORKS 대표 작품",
  description:
    "아트지의 대표 작품. 일루전 댄스 쇼, 틱톡, 툴스앤댄스, 스트릿 딕셔너리, Project B.A.T, 철의 리듬, THIS IS ARTGEE, 詩-NERGY의 공연 개요와 섭외 안내.",
  keywords: ["스트릿댄스 공연 작품", "툴스앤댄스", "스트릿 딕셔너리", "Project B.A.T", "AI 융복합 공연", "학교 찾아가는 공연"],
  alternates: { canonical: "/works/" },
  openGraph: { title: "WORKS | 아트지 협동조합 (ARTGEE)", url: "/works/" },
};

export default function WorksPage() {
  return (
    <>
      <section className="pagehead has-backdrop">
        <Backdrop src="/images/bg/works.jpg" />
        <div className="wrap">
          <div className="label">Repertoire</div>
          <h1>Works</h1>
          <p className="lede">
            세계 무대에서 검증된 오리지널 퍼포먼스부터 지역의 이야기를 담은 다원예술, AI와 만난 융복합 공연까지.
            행사 성격과 공간에 맞는 작품을 고를 수 있습니다.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2 className="sr-only">작품 목록</h2>
          <WorksFilter />
        </div>
      </section>
    </>
  );
}
