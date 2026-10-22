import type { GenderType } from "../type/common";
import type {
  ManagerPermissionType,
  ManagerRoleType,
} from "../type/manager";
import type { IResponse } from "./response";

export interface IManager {
  id?: string;
  email?: string;
  name?: string;
  phone?: string;
  gender?: GenderType;
  permission?: ManagerPermissionType;
  role?: ManagerRoleType;
  isActive?: boolean;
}

export interface IManagerList extends IResponse {
  managerList: IManager[];
}

export interface IManagerAddResult extends IResponse {
  tempPassword?: string;
}
