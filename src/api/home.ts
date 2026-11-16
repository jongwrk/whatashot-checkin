import type {
  IHomeDataResponse,
  IHomeSearchCheckinableMemberList,
  IHomeSearchMemberList,
} from "../model/home";
import type { IResponse } from "../model/response";
import { callAPI } from "./base";

async function homeGetData() {
  const result = (await callAPI(
    "homeGetData",
  )) as IHomeDataResponse;

  return result;
}

async function homeSearchMemberList(name: string) {
  const result = (await callAPI("homeSearchMemberList", {
    name,
  })) as IHomeSearchMemberList;

  return result;
}

async function homeSearchCheckinableMemberList(
  name: string,
) {
  const result = (await callAPI(
    "homeSearchCheckinableMemberList",
    { name },
  )) as IHomeSearchCheckinableMemberList;

  return result;
}

async function homeAddCheckin(
  memberList: { id: string }[],
) {
  const result = (await callAPI("homeAddCheckin", {
    memberList,
  })) as IResponse;

  return result;
}

async function homeSetCheckin(
  cid: string,
  uid: string,
  utid: string,
  mid: string,
  manager: string,
  action: string,
  weight: number,
) {
  const result = (await callAPI("homeSetCheckin", {
    cid,
    uid,
    utid,
    mid,
    manager,
    action,
    weight,
  })) as IResponse;

  return result;
}

export {
  homeAddCheckin,
  homeGetData,
  homeSearchCheckinableMemberList,
  homeSearchMemberList,
  homeSetCheckin,
};
