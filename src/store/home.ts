import { create } from "zustand";
import { homeGetData } from "../api/home";
import type { ITodayCheckin } from "../model/home";
import type { IMember } from "../model/member";
import { useLoadingStore } from "./loading";

interface IHomeStore {
  homeData: {
    todayLastMemberList: IMember[] | null;
    todayCheckinList: ITodayCheckin[] | null;
  } | null;
  initHome: () => Promise<void>;
  getHomeData: () => Promise<void>;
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
          todayCheckinList: result.todayCheckinList,
        },
      });
      useLoadingStore.getState().hideLoading();
    },
  }),
);
