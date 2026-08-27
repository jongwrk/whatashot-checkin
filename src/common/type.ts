export type MemberGenderType = "MALE" | "FEMALE";

export type MemberStateType =
  | "ALL"
  | "PEND"
  | "NEW"
  | "RENEW"
  | "WAIT"
  | "EXIT";

export type TicketType =
  | "REGULAR_PRIVATE"
  | "REGULAR_GROUP"
  | "COUPON_PRIVATE"
  | "COUPON_GROUP";

export type TicketStateType = "USE" | "EXPIRE" | "CLOSE";

export type DayType =
  | "MON"
  | "TUE"
  | "WED"
  | "THU"
  | "FRI"
  | "SAT"
  | "SUN";

export type CheckinActionType = "CHECKIN" | "CANCEL";

export type SortType = "ASC" | "DESC" | null;

export type OrderByType =
  | "NAME"
  | "EXPIRE"
  | "REMAIN_COUNT";
