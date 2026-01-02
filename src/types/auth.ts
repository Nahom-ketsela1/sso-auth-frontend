// src/types/auth.ts

export type UserTypeKey =
  | "KIFIYA_SUPER_ADMIN"
  | "KIFIYA_SUPERVISOR"
  | "KIFIYA_FIELD_AGENT"
  | "BANK_SUPER_ADMIN"
  | "BANK_MANAGER"
  | "BANK_MAKER"
  | "BANK_CHECKER"
  | "BANK_SUPERVISOR_ADMIN"
  | "DISTRICT_ADMIN"
  | string;

export interface UserTypeDetails {
  userType: string; // label
  userTypeKey: UserTypeKey; // key
}

export interface UserPayload {
  id?: string;
  userId?: string;

  userName: string;
  email: string;
  gender: string | null;
  phone: string | null;
  status: "ACTIVE" | "INACTIVE" | string;

  userType?: string; // label
  userTypeKey?: UserTypeKey; // key

  createdAt?: string | null;
  updatedAt?: string | null;

  bankName?: string | null;
  bankId?: string | null;

  branchName?: string | null;
  branchId?: string | null;

  region?: string | null;
  region_id?: string | null;
  regionId?: string | null;

  district?: string | null;
  districtId?: string | null;

  bankStaffId?: string | null;
}

export interface LoginResponse {
  user: UserPayload;
  accessToken: string;
  refreshToken: string;

  roles?: string[];
  rolename?: string[];
  permissions?: string[];

  userTypeDetails?: UserTypeDetails | null;

  passwordChanged: boolean;

  groupName?: string | null;
  canCreate?: string[];
}
