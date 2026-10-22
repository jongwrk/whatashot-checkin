import type {
  IManagerAddResult,
  IManagerList,
} from "../model/manager";
import type { IResponse } from "../model/response";
import type { GenderType } from "../type/common";
import { callAPI } from "./base";

async function managerGetList() {
  const result = (await callAPI(
    "managerGetList",
  )) as IManagerList;

  return result;
}

async function managerAddManager(
  name: string,
  phone: string,
  email: string,
  gender: GenderType,
) {
  const result = (await callAPI("managerAddManager", {
    name,
    phone,
    email,
    gender,
  })) as IManagerAddResult;

  return result;
}

async function managerSetState(
  mid: string,
  isActive: boolean,
) {
  const result = (await callAPI("managerSetState", {
    mid,
    isActive,
  })) as IResponse;

  return result;
}

export {
  managerAddManager,
  managerGetList,
  managerSetState,
};
