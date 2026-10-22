import { COLOR } from "../common/theme";
import type { MemberStateType } from "../type/member";

export const MEMBER_STATE_TEXT: Record<
  MemberStateType,
  string
> = {
  ALL: "전체",
  PEND: "결제",
  NEW: "신규",
  RENEW: "등록",
  WAIT: "대기",
  EXIT: "탈퇴",
  UNKNOWN: "알수없음",
};

export const MEMBER_STATE_COLOR: Record<
  MemberStateType,
  string
> = {
  ALL: `${COLOR.GREY}`,
  PEND: `${COLOR.GREY}`,
  NEW: `${COLOR.SAFE}`,
  RENEW: `${COLOR.SAFE}`,
  WAIT: `${COLOR.CAUTION}`,
  EXIT: `${COLOR.DANGER}`,
  UNKNOWN: "FFFFFF",
};

export const MEMBER_STATE_LIST: MemberStateType[] = [
  "ALL",
  "PEND",
  "NEW",
  "RENEW",
  "WAIT",
  "EXIT",
];
