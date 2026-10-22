import type { IResponse } from "../model/response";
import type { IPrice, ITicketList } from "../model/ticket";
import type {
  TicketFormatType,
  TicketLessonType,
} from "../type/ticket";
import { callAPI } from "./base";

async function ticketGetList() {
  const result = (await callAPI(
    "ticketGetList",
  )) as ITicketList;

  return result;
}

async function ticketAddTicket(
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
) {
  const result = (await callAPI("ticketAddTicket", {
    format,
    lesson,
    price,
    weeklyCount,
    monthlyCount,
    totalCount,
    duration,
    priceList,
  })) as IResponse;

  return result;
}

async function ticketSetInfo(
  id?: string,
  format?: TicketFormatType,
  lesson?: TicketLessonType,
  price?: number,
  weeklyCount?: number,
  monthlyCount?: number,
  totalCount?: number,
  duration?: number,
  priceList?: IPrice[],
) {
  const result = (await callAPI("ticketSetInfo", {
    id,
    format,
    lesson,
    price,
    weeklyCount,
    monthlyCount,
    totalCount,
    duration,
    priceList,
  })) as IResponse;

  return result;
}

async function ticketDelInfo(id: string) {
  const result = (await callAPI("ticketDelInfo", {
    id,
  })) as IResponse;

  return result;
}

export {
  ticketAddTicket,
  ticketDelInfo,
  ticketGetList,
  ticketSetInfo,
};
