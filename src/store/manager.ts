import { sendPasswordResetEmail } from "firebase/auth";
import { create } from "zustand";
import {
  managerAddManager,
  managerGetList,
  managerSetState,
} from "../api/manager";
import { AUTH } from "../firebase/init";
import type { IManager } from "../model/manager";
import type { GenderType } from "../type/common";
import { useLoadingStore } from "./loading";

interface IManagerStore {
  managerList: IManager[] | null;
  initManager: () => Promise<void>;
  getManagerList: () => Promise<void>;
  addManager: (
    name: string,
    phone: string,
    email: string,
    gender: GenderType,
  ) => Promise<string>;
  setManager: (
    id: string,
    isActive: boolean,
  ) => Promise<void>;
  resetManager: (email: string) => Promise<void>;
}

export const useManagerStore = create<IManagerStore>()(
  (set, get) => ({
    managerList: null,
    initManager: async () => {
      await get().getManagerList();
    },
    getManagerList: async () => {
      useLoadingStore.getState().showLoading();

      const result = await managerGetList();
      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return;
      }

      set({
        managerList: result.managerList,
      });

      useLoadingStore.getState().hideLoading();
    },
    addManager: async (name, phone, email, gender) => {
      useLoadingStore.getState().showLoading();

      const result = await managerAddManager(
        name,
        phone,
        email,
        gender,
      );
      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return "";
      }

      await get().getManagerList();
      useLoadingStore.getState().hideLoading();

      return result.tempPassword!;
    },
    setManager: async (id, isActive) => {
      useLoadingStore.getState().showLoading();

      const result = await managerSetState(id, isActive);
      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return;
      }

      await get().getManagerList();
      useLoadingStore.getState().hideLoading();
    },
    resetManager: async (email: string) => {
      useLoadingStore.getState().showLoading();

      await sendPasswordResetEmail(AUTH, email);

      useLoadingStore.getState().hideLoading();
    },
  }),
);
