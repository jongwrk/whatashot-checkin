import { create } from "zustand";
//
import {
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
} from "../api/member";
import {
  convToTimestamp,
  formatPhone,
} from "../common/util";
import type {
  IMember,
  IMemberCheckinHistory,
  IMemberSearch,
  IMemberTicket,
} from "../model/member";
import type { DayType, GenderType } from "../type/common";
import type {
  TicketFormatType,
  TicketLessonType,
} from "../type/ticket";
import { useLoadingStore } from "./loading";

interface IMemberStore {
  count: 0 | number;
  searchCount: 0 | number;
  memberList: IMemberSearch[] | null;
  memberInfo: IMember | null;
  memberTicketList: IMemberTicket[] | null;
  memberHistoryList: IMemberCheckinHistory[] | null;
  searchCondition: {
    name: string | null;
    state: string;
    mid: string;
    lastId: string | null;
    direction: string;
    format: TicketFormatType | "ALL";
    lesson: TicketLessonType | "ALL";
  };
  setSearchCondition: (
    name: string | null,
    state: string,
    mid: string,
    lastId: string | null,
    direction: string,
    format: TicketFormatType | "ALL",
    lesson: TicketLessonType | "ALL",
  ) => void;
  searchMemberList: () => Promise<void>;
  getMemberInfo: (uid: string) => Promise<void>;
  addMember: (
    name: string,
    phone: string,
    mid: string,
    gender: GenderType,
    memo: string,
    targetDayList: DayType[],
  ) => Promise<number | undefined>;
  setMemberInfo: (
    uid: string,
    name: string,
    phone: string,
    mid: string,
    gender: GenderType,
    memo: string,
    targetDayList: DayType[],
  ) => Promise<number | undefined>;
  delMemberInfo: (
    uid: string,
  ) => Promise<number | undefined>;
  getMemberTicketList: (uid: string) => Promise<void>;
  addMemberTicket: (
    uid: string,
    tid: string,
    mid: string,
    manager: string,
    startDt: string,
    endDt: string,
  ) => Promise<number | undefined>;
  setMemberTicket: (
    uid: string,
    utid: string,
    tid: string,
    mid: string,
    manager: string,
    startDt: string,
    endDt: string,
  ) => Promise<number | undefined>;
  delMemberTicket: (
    uid: string,
    utid: string,
  ) => Promise<number | undefined>;
  getMemberHistoryList: (
    uid: string,
    range: number,
  ) => Promise<void>;
  addMemberHistory: (
    uid: string,
    utid: string,
    mid: string,
    manager: string,
    checkinDate: string,
    range: number,
  ) => Promise<number | undefined>;
  setMemberHistory: (
    uid: string,
    cid: string,
    utid: string,
    mid: string,
    manager: string,
    range: number,
  ) => Promise<number | undefined>;
  clearMemberInfo: () => Promise<void>;
}

export const useMemberStore = create<IMemberStore>()(
  (set, get) => ({
    count: 0,
    searchCount: 0,
    memberList: null,
    memberInfo: null,
    memberTicketList: null,
    memberHistoryList: null,
    searchCondition: {
      name: null,
      state: "ALL",
      mid: "ALL",
      lastId: null,
      direction: "NEXT",
      format: "ALL",
      lesson: "ALL",
    },
    setSearchCondition: (
      name,
      state,
      mid,
      lastId,
      direction,
      format,
      lesson,
    ) => {
      set({
        searchCondition: {
          name,
          state,
          mid,
          lastId,
          direction,
          format,
          lesson,
        },
      });
    },
    searchMemberList: async () => {
      useLoadingStore.getState().showLoading();

      const {
        name,
        state,
        mid,
        lastId,
        direction,
        format,
        lesson,
      } = get().searchCondition;

      const result = await memberSearchList(
        name,
        state,
        mid,
        lastId,
        direction,
        format,
        lesson,
      );

      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return;
      }

      set({
        count: result.count,
        searchCount: result.searchCount,
        memberList: result.memberList.map((member) => {
          return {
            ...member,
            ticket: member.ticket
              ? {
                  ...member.ticket,
                  startDt: convToTimestamp(
                    member.ticket?.startDt,
                  ),
                  endDt: convToTimestamp(
                    member.ticket?.endDt,
                  ),
                }
              : member.ticket,
            agreeDt: convToTimestamp(member.agreeDt),
            exitDt: convToTimestamp(member.exitDt),
            waitDt: convToTimestamp(member.waitDt),
          };
        }),
      });

      useLoadingStore.getState().hideLoading();
    },
    getMemberInfo: async (uid) => {
      useLoadingStore.getState().showLoading();

      const result = await memberGetInfo(uid);
      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return;
      }

      set({
        memberInfo: {
          ...result.member.info,
          phone: formatPhone(
            result.member.info.phone ?? "",
          ),
          agreeDt: convToTimestamp(
            result.member.info.agreeDt,
          ),
          exitDt: convToTimestamp(
            result.member.info.exitDt,
          ),
          waitDt: convToTimestamp(
            result.member.info.waitDt,
          ),
        },
        memberTicketList: result.member.ticketList.map(
          (ticket) => {
            return {
              ...ticket,
              startDt: convToTimestamp(ticket.startDt),
              endDt: convToTimestamp(ticket.endDt),
            };
          },
        ),
        memberHistoryList: result.member.historyList.map(
          (history) => {
            return {
              ...history,
              checkinDt: convToTimestamp(history.checkinDt),
            };
          },
        ),
      });

      useLoadingStore.getState().hideLoading();
    },
    addMember: async (
      name,
      phone,
      mid,
      gender,
      memo,
      targetDayList,
    ) => {
      useLoadingStore.getState().showLoading();

      const result = await memberAddMember(
        name,
        phone,
        mid,
        gender,
        memo,
        targetDayList,
      );

      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return result.code;
      }

      await get().searchMemberList();

      useLoadingStore.getState().hideLoading();
      return result.code;
    },
    setMemberInfo: async (
      uid,
      name,
      phone,
      mid,
      gender,
      memo,
      targetDayList,
    ) => {
      useLoadingStore.getState().showLoading();

      const result = await memberSetInfo(
        uid,
        name,
        phone,
        mid,
        gender,
        memo,
        targetDayList,
      );

      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return result.code;
      }

      const oldMemberInfo = get().memberInfo;

      set({
        memberInfo: {
          ...oldMemberInfo,
          name,
          phone,
          mid,
          gender,
          memo,
          targetDayList,
        },
      });

      useLoadingStore.getState().hideLoading();
      return result.code;
    },
    delMemberInfo: async (uid) => {
      useLoadingStore.getState().showLoading();

      const result = await memberDelInfo(uid);
      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return result.code;
      }

      /// searchlist update?
      useLoadingStore.getState().hideLoading();
      return result.code;
    },
    getMemberTicketList: async (uid) => {
      useLoadingStore.getState().showLoading();

      const result = await memberGetTicketList(uid);

      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return;
      }

      set({
        memberTicketList: result.ticketList.map(
          (ticket) => {
            return {
              ...ticket,
              startDt: convToTimestamp(ticket.startDt),
              endDt: convToTimestamp(ticket.endDt),
            };
          },
        ),
      });

      useLoadingStore.getState().hideLoading();
    },
    addMemberTicket: async (
      uid,
      tid,
      mid,
      manager,
      startDt,
      endDt,
    ) => {
      useLoadingStore.getState().showLoading();

      const result = await memberAddTicket(
        uid,
        tid,
        mid,
        manager,
        startDt,
        endDt,
      );

      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return result.code;
      }

      await get().getMemberTicketList(uid);
      useLoadingStore.getState().hideLoading();

      return result.code;
    },
    setMemberTicket: async (
      uid,
      utid,
      tid,
      mid,
      manager,
      startDt,
      endDt,
    ) => {
      useLoadingStore.getState().showLoading();

      const result = await memberSetTicket(
        utid,
        tid,
        mid,
        manager,
        startDt,
        endDt,
      );

      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return result.code;
      }

      await get().getMemberTicketList(uid);
      useLoadingStore.getState().hideLoading();

      return result.code;
    },
    delMemberTicket: async (uid, utid) => {
      useLoadingStore.getState().showLoading();

      const result = await memberDelTicket(utid);
      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return result.code;
      }

      await get().getMemberTicketList(uid);
      useLoadingStore.getState().hideLoading();

      return result.code;
    },
    getMemberHistoryList: async (uid, range) => {
      useLoadingStore.getState().showLoading();

      const result = await memberGetHistoryList(uid, range);
      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return;
      }

      set({
        memberHistoryList: result.historyList.map(
          (history) => {
            return {
              ...history,
              checkinDt: convToTimestamp(history.checkinDt),
            };
          },
        ),
      });

      useLoadingStore.getState().hideLoading();
    },
    addMemberHistory: async (
      uid,
      utid,
      mid,
      manager,
      checkinDate,
      range,
    ) => {
      useLoadingStore.getState().showLoading();

      const result = await memberAddHistory(
        uid,
        utid,
        mid,
        manager,
        checkinDate,
      );

      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return result.code;
      }

      await get().getMemberHistoryList(uid, range);
      await get().getMemberTicketList(uid);

      useLoadingStore.getState().hideLoading();

      return result.code;
    },
    setMemberHistory: async (
      uid,
      cid,
      utid,
      mid,
      manager,
      range,
    ) => {
      useLoadingStore.getState().showLoading();

      const result = await memberSetHistory(
        cid,
        utid,
        mid,
        manager,
      );

      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return result.code;
      }

      await get().getMemberHistoryList(uid, range);
      useLoadingStore.getState().hideLoading();

      return result.code;
    },
    clearMemberInfo: async () => {
      set({
        memberInfo: null,
        memberTicketList: null,
        memberHistoryList: null,
      });
    },
  }),
);
