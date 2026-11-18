import {
  browserSessionPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  type Unsubscribe,
  type User,
} from "firebase/auth";
import { create } from "zustand";
//
import { authAddSignup, authGetMyInfo } from "../api/auth";
import { AUTH } from "../firebase/init";
import type { IMyInfo } from "../model/auth";
import type { GenderType } from "../type/common";
import { useLoadingStore } from "./loading";

interface IAuthStore {
  user: User | null;
  info: IMyInfo | null;
  initAuth: () => Unsubscribe;
  signup: (
    name: string,
    phone: string,
    gender: GenderType,
  ) => Promise<void>;
  signin: (
    email: string,
    password: string,
  ) => Promise<void>;
  signout: () => Promise<void>;
}

export const useAuthStore = create<IAuthStore>()((set) => ({
  user: null,
  info: null,
  initAuth: () => {
    useLoadingStore.getState().showLoading();

    const unsubscribe = onAuthStateChanged(
      AUTH,
      async (currentUser) => {
        if (currentUser) {
          const result = await authGetMyInfo(
            currentUser.uid,
          );

          if (result.code !== 200) {
            await signOut(AUTH);
            useLoadingStore.getState().hideLoading();
            return;
          }

          set({ info: result.myInfo });
        }

        set({ user: currentUser });

        useLoadingStore.getState().hideLoading();
      },
    );

    return unsubscribe;
  },
  signup: async (name, phone, gender) => {
    useLoadingStore.getState().showLoading();

    const result = await authAddSignup(name, phone, gender);
    if (result.code !== 200) {
      useLoadingStore.getState().hideLoading();
      return;
    }

    useLoadingStore.getState().hideLoading();
  },
  signin: async (email, password) => {
    useLoadingStore.getState().showLoading();

    try {
      await setPersistence(AUTH, browserSessionPersistence);

      await signInWithEmailAndPassword(
        AUTH,
        email,
        password,
      );
    } catch (e) {
      console.error("LOGIN FAILED: ", e);
      useLoadingStore.getState().hideLoading();
    }
  },
  signout: async () => {
    useLoadingStore.getState().showLoading();
    try {
      await signOut(AUTH);
    } catch (e) {
      console.error(e);
      useLoadingStore.getState().hideLoading();
    }
  },
}));
