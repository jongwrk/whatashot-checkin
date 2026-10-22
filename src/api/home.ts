import type { IHomeData } from "../model/home";
import { callAPI } from "./base";

async function homeGetData() {
  const result = (await callAPI(
    "homeGetData",
  )) as IHomeData;

  return result;
}

export { homeGetData };
