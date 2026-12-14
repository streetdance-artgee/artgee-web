import data from "./generated/works.json";

// 대표 작품 목록. 한 작품이 하나의 주소(/works/슬러그/)를 가진다.
// 작품 내용은 content/works/ 폴더의 파일(작품마다 하나)에 있다. 관리 화면(Pages CMS)에서 고치거나 새로 만든다.
// scripts/build-content.mjs 가 그 파일들을 읽어 generated/works.json 을 만든다.
export type WorkCategory = "오리지널 퍼포먼스" | "로컬·다원예술" | "AI·테크 융복합";

export type Work = {
  slug: string;
  order?: number; // 목록에서 보이는 순서. 작은 수가 먼저 나온다.
  title: string;
  titleKo: string;
  category: WorkCategory;
  summary: string;
  record: string[];
  specs: { runtime: string; cast: string; audience: string; tech: string };
  description: string[];
  youtubeId?: string;
  image: string;
  imageReady?: boolean; // 사진 파일을 넣었으면 true
  status?: string; // 예: "제작 중". 완성작은 비워 둔다.
  imageAlt: string;
  featured?: boolean;
  bookable?: boolean; // 지금 섭외를 받는 작품이면 true. 목록과 상세에 "섭외 가능" 표시가 붙는다.
  premiere?: string; // 초연 연도. 예: "2021"
  // 언론 기사·심사평. 비어 있으면 화면에 "준비 중"으로 나온다.
  reviews?: { source: string; quote: string; url?: string }[];
  // 출연·제작진. 예: { role: "안무", names: "강선구" }
  credits?: { role: string; names: string }[];
  // 공연 사진. public/images/works/ 에 넣고 주소와 설명을 적는다.
  gallery?: { src: string; alt: string }[];
};

export const works = data as Work[];

export const workCategories: WorkCategory[] = ["오리지널 퍼포먼스", "로컬·다원예술", "AI·테크 융복합"];
export const getWork = (slug: string) => works.find((w) => w.slug === slug);
