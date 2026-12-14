// ABOUT의 "숫자로 보는 아트지". 앞의 네 칸은 다른 데이터 파일에서 자동으로 계산된다.
// 뒤의 두 칸은 집계한 숫자를 value 에 적으면 "준비 중" 대신 숫자가 나온다. 예: value: "1,200", unit: "회"
import { works } from "./works";
import { awards, overseas } from "./awards";

export type Stat = { value: string | null; unit: string; what: string; note: string };

const FOUNDED = 2012;
const abroad = ["중국", "스페인", "독일", "미국"]; // awards.ts 의 place 가운데 해외
const overseasAwards = awards.filter((a) => a.place && abroad.includes(a.place)).length;
const countries = new Set(overseas.map((o) => o.place.split(" ")[0]));
const inProgress = works.filter((w) => w.status).length;

export const stats: Stat[] = [
  { value: String(new Date().getFullYear() - FOUNDED), unit: "년", what: "스트릿댄스 공연·기획 활동", note: `${FOUNDED}년 대구 창단` },
  { value: String(overseasAwards), unit: "건", what: "해외 대회·방송 수상", note: "스페인, 독일, 미국, 중국" },
  { value: String(countries.size), unit: "개국", what: "해외 초청 공연", note: `${overseas.length}개 행사 초청` },
  { value: String(works.length), unit: "편", what: "공연 레퍼토리", note: inProgress ? `제작 중 ${inProgress}편 포함` : "오리지널, 로컬·다원예술, AI·테크" },
  // TODO: 창단 이후 누적 공연 횟수
  { value: null, unit: "회", what: "누적 공연", note: "창단 이후 국내외 공연" },
  // TODO: 문화예술교육 누적 참여 인원
  { value: null, unit: "명", what: "교육 참여 인원", note: "아동·청소년 문화예술교육" },
];
