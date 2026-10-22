import type {
  TicketFormatType,
  TicketLessonType,
} from "../type/ticket";
import type { IResponse } from "./response";

export interface IPrice {
  mid?: string;
  name?: string;
  price?: number;
}

export interface ITicket {
  id?: string;
  name?: string;
  format?: TicketFormatType;
  lesson?: TicketLessonType;
  price?: number;
  weeklyCount?: number;
  monthlyCount?: number;
  totalCount?: number;
  duration?: number;
  priceList?: IPrice[];
}

export interface ITicketList extends IResponse {
  ticketList: ITicket[];
}
