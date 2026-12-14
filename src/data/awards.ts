// 연혁, 수상·인증, 해외 초청 이력. 항목을 추가하려면 같은 모양으로 한 줄을 더한다.
export type Award = { year: string; title: string; result: string; place?: string };

export const history: { year: string; text: string }[] = [
  { year: "2012", text: "스트릿댄스 팀 아트지 결성" },
  { year: "2017", text: "아트지 협동조합 설립" },
  { year: "2019", text: "문화체육관광부형 예비사회적기업 지정 (제2019-30호)" },
  { year: "2022", text: "고용노동부 사회적기업 인증 (제2022-355호)" },
];

export const awards: Award[] = [
  { year: "2025", title: "파워풀 대구 페스티벌 퍼레이드", result: "스페셜부 금상", place: "대구" },
  { year: "2024", title: "ISDC World's Best Dance Crew", result: "프로 부문 1위", place: "중국" },
  { year: "2024", title: "상주세계모자축제 힙햇 댄스대회", result: "대상", place: "상주" },
  { year: "2023", title: "서울 노원 댄싱노원 퍼레이드", result: "은상", place: "서울" },
  { year: "2022", title: "파워풀 대구 페스티벌 퍼레이드", result: "은상", place: "대구" },
  { year: "2022", title: "고용노동부 사회적기업 인증", result: "인증 획득 (제2022-355호)" },
  { year: "2021", title: "세계 비보이 대회 BBIC All Style Performance", result: "우수상" },
  { year: "2019", title: "Got Talent España (스페인 갓 탤런트)", result: "만장일치 골든부저 · 해외팀 최초 파이널 진출", place: "스페인" },
  { year: "2018", title: "Snipes Funkin' Stylez", result: "팀 배틀 1위 · 한국팀 최초", place: "독일" },
  { year: "2018", title: "The Show Box", result: "프로 부문 1위", place: "스페인" },
  { year: "2017", title: "World of Dance World Finals", result: "2위", place: "미국" },
];

export const overseas: { title: string; place: string }[] = [
  { title: "주이탈리아 한국문화원 초청 공연 「KOREAN STREET DANCE」", place: "이탈리아 로마" },
  { title: "제834회 함부르크 개항축제 한국-부산 페스티벌", place: "독일 함부르크" },
  { title: "Museumsuferfest 2023 한국 홍보 행사", place: "독일 프랑크푸르트" },
  { title: "주브루나이 한국대사관 초청 단독 공연 「Rhythm of Korea」", place: "브루나이 반다르스리브가완" },
  { title: "한-방글라데시 수교 50주년 기념행사", place: "방글라데시 다카" },
  { title: "오스트리아 한국문화원 개원 기념 추석 K-컬처 행사", place: "오스트리아 빈" },
  { title: "롯데 KOREA BRAND EXPO 초청 공연", place: "호주" },
];

export const values = [
  { en: "Play & Fun", ko: "즐거움", text: "춤이 가진 놀이의 힘을 무대와 교육의 출발점으로 삼습니다." },
  { en: "Peace & Unity", ko: "유대", text: "장르와 세대, 지역과 세계를 춤으로 잇습니다." },
  { en: "Co-prosperity", ko: "상생", text: "청년 예술가가 자립하는 생태계와 지속 가능한 지역 문화 모델을 만듭니다." },
];
