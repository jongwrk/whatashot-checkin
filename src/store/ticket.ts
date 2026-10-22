import { create } from "zustand";
import {
  ticketAddTicket,
  ticketDelInfo,
  ticketGetList,
  ticketSetInfo,
} from "../api/ticket";

import type { IPrice, ITicket } from "../model/ticket";
import type {
  TicketFormatType,
  TicketLessonType,
} from "../type/ticket";
import { useLoadingStore } from "./loading";

interface ITicketStore {
  ticketList: ITicket[] | null;
  initTicket: () => Promise<void>;
  getTicketList: () => Promise<void>;
  addTicket: (
    format?: TicketFormatType,
    lesson?: TicketLessonType,
    price?: number,
    weeklyCount?: number,
    monthlyCount?: number,
    totalCount?: number,
    duration?: number,
    priceList?: {
      mid?: string;
      name?: string;
      price?: number;
    }[],
  ) => Promise<number | undefined>;
  setTicket: (
    id?: string,
    format?: TicketFormatType,
    lesson?: TicketLessonType,
    price?: number,
    weeklyCount?: number,
    monthlyCount?: number,
    totalCount?: number,
    duration?: number,
    priceList?: IPrice[],
  ) => Promise<number | undefined>;
  delTicket: (id: string) => Promise<number | undefined>;
}

export const useTicketStore = create<ITicketStore>()(
  (set, get) => ({
    ticketList: null,
    initTicket: async () => {
      await get().getTicketList();
    },
    getTicketList: async () => {
      useLoadingStore.getState().showLoading();

      const result = await ticketGetList();
      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return;
      }

      set({
        ticketList: result.ticketList,
      });

      useLoadingStore.getState().hideLoading();
    },
    addTicket: async (
      format,
      lesson,
      price,
      weeklyCount,
      monthlyCount,
      totalCount,
      duration,
      priceList,
    ) => {
      useLoadingStore.getState().showLoading();

      const result = await ticketAddTicket(
        format,
        lesson,
        price,
        weeklyCount,
        monthlyCount,
        totalCount,
        duration,
        priceList,
      );

      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return result.code;
      }

      await get().getTicketList();
      useLoadingStore.getState().hideLoading();

      return result.code;
    },
    setTicket: async (
      id,
      format,
      lesson,
      price,
      weeklyCount,
      monthlyCount,
      totalCount,
      duration,
      priceList,
    ) => {
      useLoadingStore.getState().showLoading();

      const result = await ticketSetInfo(
        id,
        format,
        lesson,
        price,
        weeklyCount,
        monthlyCount,
        totalCount,
        duration,
        priceList,
      );

      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return result.code;
      }

      await get().getTicketList();
      useLoadingStore.getState().hideLoading();

      return result.code;
    },
    delTicket: async (id) => {
      useLoadingStore.getState().showLoading();

      const result = await ticketDelInfo(id);

      if (result.code !== 200) {
        console.log("result.code ", result.code);
        useLoadingStore.getState().hideLoading();
        return result.code;
      }

      await get().getTicketList();
      useLoadingStore.getState().hideLoading();

      return result.code;
    },
  }),
);
