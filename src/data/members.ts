// 멤버 소개. 멤버가 바뀌면 이 목록에서 줄을 더하거나 지운다.
// TODO: 현재 멤버 구성에 맞게 수정하고, genre(장르)와 intro(한 줄 소개)를 채운다.
export type Member = { name: string; genre: string; intro: string; instagram?: string };

export const members: Member[] = [
  { name: "LOCKING CRAZYSUN", genre: "Locking", intro: "총괄 예술감독", instagram: "locking_crazysun" },
  { name: "ROBODIE", genre: "", intro: "" },
  { name: "BUGGY", genre: "", intro: "", instagram: "buggy._._" },
  { name: "HEADY", genre: "", intro: "", instagram: "bboyheady" },
  { name: "MANDA", genre: "", intro: "", instagram: "manda_dancer" },
  { name: "HILDA", genre: "", intro: "", instagram: "hilda__heart" },
  { name: "DAWN", genre: "", intro: "", instagram: "__dawn_on" },
  { name: "PINI", genre: "", intro: "", instagram: "pini_likeme" },
];
