import type { CDropdownOption } from "../component/CDropdown";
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

export const HOUR_LIST: CDropdownOption[] = [
  { id: "06", label: "06" },
  { id: "07", label: "07" },
  { id: "08", label: "08" },
  { id: "09", label: "09" },
  { id: "10", label: "10" },
  { id: "11", label: "11" },
  { id: "12", label: "12" },
  { id: "13", label: "13" },
  { id: "14", label: "14" },
  { id: "15", label: "15" },
  { id: "16", label: "16" },
  { id: "17", label: "17" },
  { id: "18", label: "18" },
  { id: "19", label: "19" },
  { id: "20", label: "20" },
  { id: "21", label: "21" },
  { id: "22", label: "22" },
  { id: "23", label: "23" },
];

export const MIN_LIST: CDropdownOption[] = [
  { id: "00", label: "00" },
  { id: "10", label: "10" },
  { id: "20", label: "20" },
  { id: "30", label: "30" },
  { id: "40", label: "40" },
  { id: "50", label: "50" },
];
