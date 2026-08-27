import type { CRadioOption } from "../component/CRadio";
import { COLOR } from "./theme";
import type {
  CheckinActionType,
  DayType,
  MemberGenderType,
  MemberStateType,
  TicketStateType,
  TicketType,
} from "./type";

export const GENDER_TEXT: Record<MemberGenderType, string> =
  {
    MALE: "♂️",
    FEMALE: "♀️",
  };

export const GENDER_LIST: CRadioOption[] = [
  { label: "남", value: "MALE" },
  { label: "여", value: "FEMALE" },
];

export const MEMBER_STATE: Record<MemberStateType, string> =
  {
    ALL: "전체",
    PEND: "결제",
    NEW: "신규",
    RENEW: "등록",
    WAIT: "대기",
    EXIT: "탈퇴",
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
};

export const TICKET_TYPE: Record<TicketType, string> = {
  REGULAR_PRIVATE: "정규/개인",
  REGULAR_GROUP: "정규/그룹",
  COUPON_PRIVATE: "쿠폰/개인",
  COUPON_GROUP: "쿠폰/그룹",
};

export const TICKET_STATE: Record<TicketStateType, string> =
  {
    USE: "사용",
    EXPIRE: "만료",
    CLOSE: "소진",
  };

export const TICKET_STATE_COLOR: Record<
  TicketStateType,
  string
> = {
  USE: `${COLOR.SAFE}`,
  EXPIRE: `${COLOR.DANGER}`,
  CLOSE: `${COLOR.GREY}`,
};

export const DAY_TEXT: Record<DayType, string> = {
  MON: "월",
  TUE: "화",
  WED: "수",
  THU: "목",
  FRI: "금",
  SAT: "토",
  SUN: "일",
};

export const CHECKIN_ACTION: Record<
  CheckinActionType,
  string
> = {
  CHECKIN: "출석",
  CANCEL: "취소",
};
