/** 데모용 더미 데이터. 실제 API를 붙일 때 이 파일을 통째로 걷어내면 됩니다. */

export type WeeklyPoint = { week: string; sessions: number };

export const weeklySessions: WeeklyPoint[] = [
  { week: "1주", sessions: 4210 },
  { week: "2주", sessions: 4680 },
  { week: "3주", sessions: 4415 },
  { week: "4주", sessions: 5120 },
  { week: "5주", sessions: 5890 },
  { week: "6주", sessions: 5640 },
  { week: "7주", sessions: 6320 },
  { week: "8주", sessions: 7015 },
  { week: "9주", sessions: 6880 },
  { week: "10주", sessions: 7460 },
  { week: "11주", sessions: 8120 },
  { week: "12주", sessions: 8735 },
];

export type Plan = "무료" | "프로" | "엔터프라이즈";
export type CustomerStatus = "활성" | "체험" | "정지";

export type Customer = {
  id: string;
  name: string;
  owner: string;
  plan: Plan;
  status: CustomerStatus;
  seats: number;
  mrr: number;
  lastActiveAt: string;
};

export const customers: Customer[] = [
  { id: "c_1042", name: "누리테크", owner: "박서준", plan: "엔터프라이즈", status: "활성", seats: 184, mrr: 4_820_000, lastActiveAt: "2026-08-31" },
  { id: "c_1039", name: "한빛물류", owner: "이수아", plan: "프로", status: "활성", seats: 42, mrr: 1_260_000, lastActiveAt: "2026-08-30" },
  { id: "c_1035", name: "다온커머스", owner: "정민호", plan: "프로", status: "체험", seats: 12, mrr: 0, lastActiveAt: "2026-08-29" },
  { id: "c_1031", name: "세움파트너스", owner: "최유진", plan: "엔터프라이즈", status: "활성", seats: 260, mrr: 6_400_000, lastActiveAt: "2026-08-31" },
  { id: "c_1028", name: "미래식품", owner: "강태현", plan: "무료", status: "정지", seats: 3, mrr: 0, lastActiveAt: "2026-07-14" },
  { id: "c_1024", name: "온새미로", owner: "윤하늘", plan: "프로", status: "활성", seats: 27, mrr: 810_000, lastActiveAt: "2026-08-28" },
  { id: "c_1019", name: "블루오션랩", owner: "임지훈", plan: "무료", status: "체험", seats: 8, mrr: 0, lastActiveAt: "2026-08-26" },
];

export const currency = new Intl.NumberFormat("ko-KR", {
  style: "currency",
  currency: "KRW",
  maximumFractionDigits: 0,
});

export const number = new Intl.NumberFormat("ko-KR");
