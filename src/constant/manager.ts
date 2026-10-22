import type {
  ManagerPermissionType,
  ManagerRoleType,
} from "../type/manager";

export const MANAGER_ROLE_TEXT: Record<
  ManagerRoleType,
  string
> = {
  CEO: "대표",
  PRO: "프로",
  "": "",
};

export const MANAGER_PERMISSION_TEXT: Record<
  ManagerPermissionType,
  string
> = {
  ADMIN: "관리자",
  STAFF: "직원",
  "": "",
};
