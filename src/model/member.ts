import { Timestamp } from "firebase/firestore";
import type { CheckinActionType } from "../type/checkin";
import type { DayType, GenderType } from "../type/common";
import type { MemberStateType } from "../type/member";
import type {
  TicketFormatType,
  TicketLessonType,
  TicketStateType,
} from "../type/ticket";
import type { IResponse } from "./response";

export interface IMember {
  id?: string;
  name?: string;
  gender?: GenderType;
  phone?: string;
  mid?: string;
  memo: string;
  state?: MemberStateType;
  targetDayList?: DayType[];
  lastPayment?: Timestamp;
  totalPayment?: number;
  waitDt?: Timestamp;
  exitDt?: Timestamp;
  agreeDt?: Timestamp;
  isAgreeTerms?: boolean;
  isAgreePrivacy?: boolean;
}

export interface IMemberTicket {
  id?: string;
  uid?: string;
  tid?: string;
  mid?: string;
  manager?: string;
  format?: TicketFormatType;
  lesson?: TicketLessonType;
  price?: number;
  totalCount?: number;
  weeklyCount?: number;
  monthlyCount?: number;
  remainCount?: number;
  startDt?: Timestamp;
  endDt?: Timestamp;
  state?: TicketStateType;
}

export interface IMemberTicketList extends IResponse {
  ticketList: IMemberTicket[];
}

export interface IMemberCheckinHistory {
  cid?: string;
  uid?: string;
  utid?: string;
  mid?: string;
  manager?: string;
  action?: CheckinActionType;
  weight?: number;
  checkinDt: Timestamp;
}

export interface IMemberCheckinHistoryList extends IResponse {
  checkinHistoryList: IMemberCheckinHistory[];
}

export interface IMemberInfo {
  info: IMember;
  ticketList: IMemberTicket[];
  historyList: IMemberCheckinHistory[];
}

export interface IMemberInfoResponse extends IResponse {
  member: IMemberInfo;
}

export interface IMemberSearch {
  agreeDt?: Timestamp;
  exitDt?: Timestamp;
  gender?: GenderType;
  id?: string;
  isAgreePrivacy?: boolean;
  isAgreeTerms?: boolean;
  lastPayment?: Timestamp;
  memo?: string;
  mid?: string;
  name?: string;
  phone?: string;
  state?: MemberStateType;
  targetDayList?: DayType[];
  ticket?: IMemberTicket;
  totalPayment?: Timestamp;
  waitDt?: Timestamp;
}

export interface IMemberSearchList extends IResponse {
  count: number;
  searchCount: number;
  memberList: IMemberSearch[];
}
