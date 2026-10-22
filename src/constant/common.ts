import type { CRadioOption } from "../component/CRadio";
import type { DayType, GenderType } from "../type/common";

export const GENDER_TEXT: Record<GenderType, string> = {
  MALE: "♂️",
  FEMALE: "♀️",
  "": "👤",
};

export const GENDER_LIST: CRadioOption<{
  label: string;
  value: GenderType;
}>[] = [
  { label: "남", value: "MALE" },
  { label: "여", value: "FEMALE" },
];

export const DAY_TEXT: Record<DayType, string> = {
  MON: "월",
  TUE: "화",
  WED: "수",
  THU: "목",
  FRI: "금",
  SAT: "토",
  SUN: "일",
};

export const DAY_LIST: DayType[] = [
  "MON",
  "TUE",
  "WED",
  "THU",
  "FRI",
  "SAT",
  "SUN",
];
