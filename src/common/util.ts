import { Timestamp } from "firebase/firestore";

export const convDateTime = (dt: Date) => {
  const formatter = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Seoul",
  });

  return formatter.format(dt);
};

export const convHourMin = (ts?: Timestamp) => {
  if (!ts) {
    return "-";
  }

  const dt = ts.toDate();

  return `${dt.getHours().toString().padStart(2, "0")}시 ${dt.getMinutes().toString().padStart(2, "0")}분`;
};

export const convToTimestamp = (data: any) => {
  if (!data) {
    return data;
  }

  if (typeof data._seconds === "number") {
    return new Timestamp(data._seconds, data._nanoseconds);
  }

  return data;
};

export const formatPhone = (input: string) => {
  if (input === "-") {
    return input;
  }

  const formatted = input.replace(/\D/g, "");

  if (formatted.length <= 3) {
    return formatted;
  }

  if (formatted.length <= 7) {
    return `${formatted.slice(0, 3)}-${formatted.slice(3)}`;
  }

  return `${formatted.slice(0, 3)}-${formatted.slice(3, 7)}-${formatted.slice(7)}`;
};
