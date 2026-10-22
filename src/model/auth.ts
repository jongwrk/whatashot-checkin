import type { GenderType } from "../type/common";
import type {
  ManagerPermissionType,
  ManagerRoleType,
} from "../type/manager";
import type { IResponse } from "./response";

export interface IMyInfo {
  email?: string;
  name?: string;
  phone?: string;
  gender?: GenderType;
  role?: ManagerRoleType;
  permission?: ManagerPermissionType;
  isActive?: boolean;
}

export interface IMyInfoResponse extends IResponse {
  myInfo: IMyInfo;
}
