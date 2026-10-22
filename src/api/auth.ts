import type { IMyInfoResponse } from "../model/auth";
import type { IResponse } from "../model/response";
import type { GenderType } from "../type/common";
import { callAPI } from "./base";

async function authGetMyInfo(mid: string) {
  const result = (await callAPI("authGetMyInfo", {
    mid,
  })) as IMyInfoResponse;

  return result;
}

async function authAddSignup(
  name: string,
  phone: string,
  gender: GenderType,
) {
  const result = (await callAPI("authAddSignup", {
    name,
    phone,
    gender,
  })) as IResponse;

  return result;
}

export { authAddSignup, authGetMyInfo };
