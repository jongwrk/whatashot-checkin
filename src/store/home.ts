import { create } from "zustand";
//
import {
  homeAddCheckin,
  homeGetData,
  homeSearchCheckinableMemberList,
  homeSearchMemberList,
  homeSetCheckin,
} from "../api/home";
import { convToTimestamp } from "../common/util";
import type {
  ITodayCheckin,
  ITodayLastMember,
} from "../model/home";
import type { IMember } from "../model/member";
import { useLoadingStore } from "./loading";

interface IHomeStore {
  homeData: {
    todayLastMemberList: ITodayLastMember[] | null;
    todayCheckinList: ITodayCheckin[] | null;
  } | null;
  initHome: () => Promise<void>;
  getHomeData: () => Promise<void>;
  searchMemberList: (
    name: string,
  ) => Promise<IMember[] | null>;
  searchCheckinableList: (
    name: string,
  ) => Promise<IMember[] | null>;
  addCheckin: (
    memberList: { id: string }[],
  ) => Promise<number | undefined>;
  setCheckin: (
    cid: string,
    uid: string,
    utid: string,
    mid: string,
    manager: string,
    action: string,
    weight: number,
  ) => Promise<number | undefined>;
}

export const useHomeStore = create<IHomeStore>()(
  (set, get) => ({
    homeData: null,
    initHome: async () => {
      await get().getHomeData();
    },
    getHomeData: async () => {
      useLoadingStore.getState().showLoading();

      const result = await homeGetData();
      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return;
      }

      set({
        homeData: {
          todayLastMemberList: result.todayLastMemberList,
          todayCheckinList: result.todayCheckinList.map(
            (todayCheckin) => ({
              ...todayCheckin,
              startDt: convToTimestamp(
                todayCheckin.startDt,
              ),
              endDt: convToTimestamp(todayCheckin.endDt),
            }),
          ),
        },
      });
      useLoadingStore.getState().hideLoading();
    },
    searchMemberList: async (name) => {
      useLoadingStore.getState().showLoading();

      const result = await homeSearchMemberList(name);
      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return null;
      }

      const searchMemberList = result.memberList;

      useLoadingStore.getState().hideLoading();

      return searchMemberList;
    },
    searchCheckinableList: async (name) => {
      useLoadingStore.getState().showLoading();

      const result =
        await homeSearchCheckinableMemberList(name);
      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return null;
      }

      const enableMemberList = result.enableMemberList;

      useLoadingStore.getState().hideLoading();

      return enableMemberList;
    },
    addCheckin: async (memberList) => {
      useLoadingStore.getState().showLoading();

      const result = await homeAddCheckin(memberList);

      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return result.code;
      }

      await get().getHomeData();
      useLoadingStore.getState().hideLoading();

      return result.code;
    },
    setCheckin: async (
      cid,
      uid,
      utid,
      mid,
      manager,
      action,
      weight,
    ) => {
      useLoadingStore.getState().showLoading();

      const result = await homeSetCheckin(
        cid,
        uid,
        utid,
        mid,
        manager,
        action,
        weight,
      );

      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return result.code;
      }

      await get().getHomeData();
      useLoadingStore.getState().hideLoading();

      return result.code;
    },
  }),
);
