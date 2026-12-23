// 영상 제작과 광고·홍보영상 안무·출연 이력.
// 항목을 추가하려면 같은 모양으로 한 줄을 더한다. 위에 있는 것이 먼저 나온다.
export type MediaWork = { title: string; client: string };

// 아트지가 기획·제작한 영상
export const mediaProduced: MediaWork[] = [
  { title: "롯데홈쇼핑 광고 「On My Way Lotte」", client: "롯데홈쇼핑" },
  { title: "문경시 홍보영상 「문경가 : 一場春夢」", client: "문경시" },
  {
    title: "기후위기 교육영상 「시간순삭 ― 시선강탈! 기후위기시계, 멈춰!」",
    client: "ACC 국립아시아문화전당 어린이문화원",
  },
  { title: "문화탐방로 「북성북성로」", client: "대구광역시 사회적경제지원센터" },
  { title: "아라마린페스티벌 홍보영상 「ARAMARINET」", client: "김포시 · 한국수자원공사" },
  { title: "레바논 수교 40주년 기념 「KOREAN PINE」", client: "주한레바논대사관" },
];

// 아트지가 안무하고 출연한 광고·홍보영상
export const mediaPerformed: MediaWork[] = [
  { title: "LG Solar 광고 「Dance of the Panels : NeON」", client: "LG Solar" },
  { title: "트롬 오브제컬렉션 건조기 광고", client: "LG전자" },
  { title: "서울특별시 홍보영상 「어기영차」", client: "서울특별시" },
  { title: "선비도시 홍보영상 「문경가 · 안동가 · 영주가」", client: "대구관광재단" },
  {
    title: "도심재생 홍보영상 「대명대명 · 불로불로 · 침산침산 · 달토달토」",
    client: "대구관광재단",
  },
  { title: "북성로 오픈팩토리 「금성」 티저영상", client: "문화체육관광부 · 지역문화진흥원" },
];
