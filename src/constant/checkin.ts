import type { CheckinActionType } from "../type/checkin";

export const CHECKIN_ACTION_TEXT: Record<
  CheckinActionType,
  string
> = {
  CHECKIN: "출석",
  CANCEL: "취소",
  "": "",
};
