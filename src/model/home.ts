import type { Timestamp } from "firebase/firestore";
//
import type { CheckinStateType } from "../type/checkin";
import type { GenderType } from "../type/common";
import type {
  TicketFormatType,
  TicketLessonType,
} from "../type/ticket";
import type { IMember } from "./member";
import type { IResponse } from "./response";

export interface ITodayCheckin {
  id?: string;
  state?: CheckinStateType;
  uid?: string;
  name?: string;
  phone?: string;
  gender?: GenderType;
  mid?: string;
  utid?: string;
  lesson?: TicketLessonType;
  format?: TicketFormatType;
  weeklyCount?: number;
  monthlyCount?: number;
  totalCount?: number;
  startDt?: Timestamp;
  endDt?: Timestamp;
  remainCount?: number;
}

export interface ITodayLastMember {
  id?: string;
  name?: string;
}

export interface IHomeDataResponse extends IResponse {
  todayLastMemberList: ITodayLastMember[];
  todayCheckinList: ITodayCheckin[];
}

export interface IHomeSearchMemberList extends IResponse {
  memberList: IMember[];
}

export interface IHomeSearchCheckinableMemberList extends IResponse {
  enableMemberList: IMember[];
}
