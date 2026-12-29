// 사이트 전체에서 쓰는 기본 정보. 글자만 고치면 모든 페이지에 반영된다.
export const site = {
  name: "아트지 협동조합",
  shortName: "아트지",
  nameEn: "ARTGEE Co-op",
  brand: "ARTGEE",
  url: "https://artgee.kr",
  foundingYear: 2012,
  slogan: "예술가의 시선으로 그리는 거리문화의 축",
  sloganEn: "Drawing the New Axis of Street Culture, ARTGEE Co-op",
  heroLead: "스트릿댄스로 가장 흥미로운 무대를 만듭니다.",
  // AI 요약과 검색 결과에 인용되는 핵심 정의 문단
  definition:
    "2012년 대구에서 창단된 고용노동부 인증 사회적기업 아트지 협동조합은 스페인 갓 탤런트 만장일치 골든부저, 독일 펑킨스타일즈 한국 최초 우승 등 세계 무대에서 검증된 스트릿댄스·AI 융복합 퍼포먼스 전문 기획사입니다.",
  description:
    "아트지 협동조합(ARTGEE)은 2012년 대구에서 창단한 스트릿댄스·AI 융복합 퍼포먼스 전문 기획사입니다. 지자체 축제, 기업 행사, 학교 공연 섭외와 축제 기획, 문화예술교육을 합니다.",
  keywords: [
    "아트지",
    "ARTGEE",
    "아트지 협동조합",
    "대구 스트릿댄스 공연팀",
    "스트릿댄스 공연 섭외",
    "지자체 행사 퍼포먼스 섭외",
    "기업 행사 축하공연",
    "AI 융복합 공연",
    "학교 찾아가는 공연",
    "대구 사회적기업",
  ],
  email: "artgee2012@gmail.com",
  phone: "010-5048-6565",
  address: "대구광역시 중구 달구벌대로 2109-21 4층",
  city: "대구광역시",
  bizNumber: "461-81-00771",
  certification: "고용노동부 인증 사회적기업 (제2022-355호)",
  artisticDirector: "총괄 예술감독 강선구",
  // 첫 화면 배경 영상. 비워 두면 사진만 나온다.
  // 아트지가 직접 찍은 공연 영상을 쓰려면 파일을 public/videos/hero.mp4 로 넣고 "/videos/hero.mp4" 라고 적는다.
  // 방송 영상이나 남의 채널에서 받은 영상은 저작권이 아트지에 없으므로 넣지 않는다.
  heroVideo: "",
  bookingFormUrl:
    "https://docs.google.com/forms/d/1KjnMCooSQCzwjtYW4a6CUwBVdGZzQQis7hZO3iD_bq8/viewform",
  social: {
    youtube: "https://www.youtube.com/@artgee_dance",
    instagram: "https://www.instagram.com/artgee_official/",
    blog: "https://blog.naver.com/artgee_official",
  },
  // 검색 등록과 방문 측정. 값을 적으면 켜지고, 비워 두면 꺼진다.
  analytics: {
    // TODO: 네이버 서치어드바이저 > 사이트 등록 > HTML 태그의 content 값
    naverSiteVerification: "",
    // TODO: 구글 서치콘솔 > 속성 추가 > HTML 태그의 content 값
    googleSiteVerification: "",
    // TODO: 구글 애널리틱스 4 측정 ID (G-로 시작)
    ga4Id: "",
  },
  // 네이버 블로그 아이디. NEWS가 이 블로그의 새 글로 자동 갱신된다.
  naverBlogId: "artgee_official",
} as const;

export const nav = [
  { href: "/", label: "HOME" },
  { href: "/about/", label: "ABOUT" },
  { href: "/works/", label: "WORKS" },
  { href: "/project/", label: "PROJECT" },
  { href: "/news/", label: "NEWS" },
  { href: "/judgeq/", label: "JUDGEQ" },
  { href: "/booking/", label: "BOOKING" },
] as const;

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
