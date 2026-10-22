import type { Timestamp } from "firebase/firestore";
//
import type { CheckinStateType } from "../type/checkin";
import type { GenderType } from "../type/common";
import type { IMember } from "./member";
import type { IResponse } from "./response";

export interface ITodayCheckin {
  id?: string;
  uid?: string;
  utid?: string;
  isLast?: boolean;
  state?: CheckinStateType;
  name?: string;
  gender?: GenderType;
  phone?: string;
  mid?: string;
  memo: string;
  targetDat?: string[];
  lastPayment?: Timestamp;
  totalPayment?: number;
  waitDt?: Timestamp;
  exitDt?: Timestamp;
  agreeDt?: Timestamp;
  isAgreeTerms?: boolean;
  isAgreePrivacy?: boolean;
}

export interface IHomeDataResponse extends IResponse {
  todayLastMemberList: IMember[];
  todayCheckinList: ITodayCheckin[];
}
