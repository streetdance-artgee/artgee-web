// 자료실(/booking/resources/)에 올리는 파일 목록.
// 파일을 public/files/ (사진·로고는 public/images/) 에 넣고 ready 를 true 로 바꾸면 내려받기 링크가 열린다.
// ready 가 false 인 항목은 화면에 "준비 중"으로 나온다.
import { works } from "./works";

export type ResourceKind = "소개서" | "기술 조건표" | "교사용 자료" | "로고" | "보도용 사진";
export type Resource = { kind: ResourceKind; title: string; desc: string; file: string; format: string; ready: boolean; workSlug?: string };

export const resourceKinds: { kind: ResourceKind; en: string; lede: string }[] = [
  { kind: "소개서", en: "Brochures", lede: "내부 보고와 기안에 바로 붙일 수 있는 소개서입니다." },
  { kind: "기술 조건표", en: "Technical riders", lede: "작품별 무대 크기, 음향·영상 장비, 리허설 시간, 출연 인원을 정리한 문서입니다." },
  { kind: "교사용 자료", en: "For teachers", lede: "공연 전후 수업에 쓸 수 있는 활동지입니다." },
  { kind: "로고", en: "Logos", lede: "홍보물과 현수막에 쓰는 아트지 로고입니다. 비율과 색을 바꾸지 말고 사용해 주세요." },
  { kind: "보도용 사진", en: "Press photos", lede: "보도와 행사 홍보에 쓸 수 있는 사진입니다. 사용할 때 '사진 제공: 아트지'로 표기해 주세요." },
];

const brochures: Resource[] = [
  // TODO: Canva '아트지소개자료 공연만'을 PDF로 내보내 public/files/artgee-works.pdf 로 저장하고 ready: true
  { kind: "소개서", title: "아트지 공연 소개서", desc: "대표 작품과 수상 실적, 섭외 안내", file: "/files/artgee-works.pdf", format: "PDF", ready: false },
  // TODO: Canva '아트지 학교공연 소개자료'를 PDF로 내보내 public/files/artgee-school.pdf 로 저장하고 ready: true
  { kind: "소개서", title: "학교 공연 소개서", desc: "찾아가는 학교 공연 안내와 교육 효과", file: "/files/artgee-school.pdf", format: "PDF", ready: false },
  // TODO: Canva '아트지소개자료'를 PDF로 내보내 public/files/artgee-profile.pdf 로 저장하고 ready: true
  { kind: "소개서", title: "단체 소개서", desc: "연혁, 사업 영역, 기획·교육 실적", file: "/files/artgee-profile.pdf", format: "PDF", ready: false },
];

// 섭외를 받는 작품마다 기술 조건표 자리를 만든다. public/files/rider-슬러그.pdf 를 넣고 readyRiders 에 슬러그를 적는다.
const readyRiders: string[] = [];
const riders: Resource[] = works
  .filter((w) => w.bookable)
  .map((w) => ({
    kind: "기술 조건표" as const,
    title: `${w.titleKo} 기술 조건표`,
    desc: "무대 크기, 음향·영상, 리허설 시간, 출연 인원",
    file: `/files/rider-${w.slug}.pdf`,
    format: "PDF",
    ready: readyRiders.includes(w.slug),
    workSlug: w.slug,
  }));

const teacher: Resource[] = [
  // TODO: 활동지를 만들어 public/files/street-dictionary-worksheet.pdf 로 저장하고 ready: true
  { kind: "교사용 자료", title: "스트릿 딕셔너리 활동지", desc: "여섯 장르의 이름과 역사를 공연 전후에 정리하는 활동지", file: "/files/street-dictionary-worksheet.pdf", format: "PDF", ready: false, workSlug: "street-dictionary" },
];

const logos: Resource[] = [
  { kind: "로고", title: "아트지 로고 (흰색)", desc: "어두운 배경용, 배경 투명", file: "/images/logo.png", format: "PNG", ready: true },
  // TODO: 검정 로고 파일을 public/images/logo-black.png 로 저장하고 ready: true
  { kind: "로고", title: "아트지 로고 (검정)", desc: "밝은 배경용, 배경 투명", file: "/images/logo-black.png", format: "PNG", ready: false },
];

const photos: Resource[] = [
  ...works
    .filter((w) => w.imageReady)
    .map((w) => ({ kind: "보도용 사진" as const, title: `${w.titleKo} 공연 사진`, desc: w.imageAlt, file: w.image, format: "JPG", ready: true, workSlug: w.slug })),
  { kind: "보도용 사진", title: "아트지 단체 사진", desc: "검은 배경 앞에 선 아트지 단원", file: "/images/about/team.jpg", format: "JPG", ready: true },
];

export const resources: Resource[] = [...brochures, ...riders, ...teacher, ...logos, ...photos];
export const resourcesFor = (slug: string) => resources.filter((r) => r.workSlug === slug);
