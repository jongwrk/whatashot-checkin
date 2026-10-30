import type {
  IMemberCheckinHistoryList,
  IMemberInfoResponse,
  IMemberSearchList,
  IMemberTicketList,
} from "../model/member";
import type { IResponse } from "../model/response";
import type { DayType, GenderType } from "../type/common";
import type {
  TicketFormatType,
  TicketLessonType,
} from "../type/ticket";
import { callAPI } from "./base";

async function memberSearchList(
  name: string | null,
  state: string,
  mid: string,
  lastId: string | null,
  direction: string,
  format: TicketFormatType | "ALL",
  lesson: TicketLessonType | "ALL",
) {
  const result = (await callAPI("memberSearchMemberList", {
    name,
    state,
    mid,
    lastId,
    direction,
    format,
    lesson,
  })) as IMemberSearchList;

  return result;
}

async function memberGetInfo(uid: string) {
  const result = (await callAPI("memberGetInfo", {
    uid,
  })) as IMemberInfoResponse;

  return result;
}
async function memberAddMember(
  name: string,
  phone: string,
  mid: string,
  gender: GenderType,
  memo: string,
  targetDayList: DayType[],
) {
  const result = (await callAPI("memberAddMember", {
    name,
    phone,
    mid,
    gender,
    memo,
    targetDayList,
  })) as IResponse;

  return result;
}
async function memberSetInfo(
  uid: string,
  name: string,
  phone: string,
  mid: string,
  gender: GenderType,
  memo: string,
  targetDayList: DayType[],
) {
  const result = (await callAPI("memberSetInfo", {
    uid,
    name,
    phone,
    mid,
    gender,
    memo,
    targetDayList,
  })) as IResponse;

  return result;
}
async function memberDelInfo(uid: string) {
  const result = (await callAPI("memberDelInfo", {
    uid,
  })) as IResponse;

  return result;
}

async function memberGetTicketList(uid: string) {
  const result = (await callAPI("memberGetTicketList", {
    uid,
  })) as IMemberTicketList;

  return result;
}
async function memberAddTicket(
  uid: string,
  tid: string,
  mid: string,
  manager: string,
  startDt: string,
  endDt: string,
) {
  const result = (await callAPI("memberAddTicket", {
    uid,
    tid,
    mid,
    manager,
    startDt,
    endDt,
  })) as IResponse;

  return result;
}
async function memberSetTicket(
  utid: string,
  tid: string,
  mid: string,
  manager: string,
  startDt: string,
  endDt: string,
) {
  const result = (await callAPI("memberSetTicket", {
    utid,
    tid,
    mid,
    manager,
    startDt,
    endDt,
  })) as IResponse;

  return result;
}
async function memberDelTicket(utid: string) {
  const result = (await callAPI("memberDelTicket", {
    utid,
  })) as IResponse;

  return result;
}

async function memberGetHistoryList(
  uid: string,
  day: number,
) {
  const result = (await callAPI("memberGetHistoryList", {
    uid,
    day,
  })) as IMemberCheckinHistoryList;

  return result;
}
async function memberAddHistory(
  uid: string,
  utid: string,
  mid: string,
  manager: string,
  checkinDate: string,
) {
  const result = (await callAPI("memberAddHistory", {
    uid,
    utid,
    mid,
    manager,
    checkinDate,
  })) as IResponse;

  return result;
}
async function memberSetHistory(
  chid: string,
  utid: string,
  mid: string,
  manager: string,
) {
  const result = (await callAPI("memberSetHistory", {
    chid,
    utid,
    mid,
    manager,
  })) as IResponse;

  return result;
}

export {
  memberAddHistory,
  memberAddMember,
  memberAddTicket,
  memberDelInfo,
  memberDelTicket,
  memberGetHistoryList,
  memberGetInfo,
  memberGetTicketList,
  memberSearchList,
  memberSetHistory,
  memberSetInfo,
  memberSetTicket,
};
