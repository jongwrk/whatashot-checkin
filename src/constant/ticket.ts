import { COLOR } from "../common/theme";
import type {
  TicketFormatType,
  TicketLessonType,
  TicketStateType,
} from "../type/ticket";

export const TICKET_FORMAT_TEXT: Record<
  TicketFormatType,
  string
> = {
  REGULAR: "정규",
  COUPON: "쿠폰",
  "": "",
};

export const TICKET_LESSON_TEXT: Record<
  TicketLessonType,
  string
> = {
  PRIVATE: "개인",
  GROUP: "그룹",
  "": "",
};

export const TICKET_STATE_TEXT: Record<
  TicketStateType,
  string
> = {
  USE: "사용",
  EXPIRE: "만료",
  CLOSE: "소진",
  "": "",
};

export const TICKET_STATE_COLOR: Record<
  TicketStateType,
  string
> = {
  USE: `${COLOR.SAFE}`,
  EXPIRE: `${COLOR.DANGER}`,
  CLOSE: `${COLOR.GREY}`,
  "": "",
};

export const TICKET_TYPE_LIST: string[] = [
  "REGULAR_PRIVATE",
  "REGULAR_GROUP",
  "COUPON_PRIVATE",
  "COUPON_GROUP",
];

export const TICKET_TYPE_TEXT: Record<string, string> = {
  REGULAR_PRIVATE: "정규/개인",
  REGULAR_GROUP: "정규/그룹",
  COUPON_PRIVATE: "쿠폰/개인",
  COUPON_GROUP: "쿠폰/그룹",
};
