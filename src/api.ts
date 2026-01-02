// src/api.ts
import axios from "axios";

export const API_URL = "http://localhost:8080"; // backend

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

// User shape as used in the frontend
export interface BackendUser {
  id?: string; // SSO callback
  userId?: string; // password login
  userName: string;
  email: string;
  gender: string | null;
  phone: string | null;
  status: string;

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

// Raw response shape from the backend
export interface LoginResponse {
  user: BackendUser;

  accessToken: string;
  refreshToken: string;

  roles?: string[];
  rolename?: string[];
  permissions?: string[];

  userTypeDetails?: {
    userType: string; // label
    userTypeKey: UserTypeKey; // key
  } | null;

  passwordChanged: boolean;

  groupName?: string | null;
  canCreate?: string[];
}

axios.defaults.withCredentials = true;

export async function loginWithPassword(
  email: string,
  password: string,
  device_type: string = "web"
): Promise<LoginResponse> {
  try {
    const res = await axios.post<LoginResponse>(`${API_URL}/auth/login`, {
      email,
      password,
      device_type,
    });
    return res.data;
  } catch (err: any) {
    console.error("loginWithPassword error:", err?.response?.data || err);
    throw err;
  }
}

export function startSSOLogin(): void {
  window.location.href = `${API_URL}/auth/sso`;
}

export async function finishSSOLogin(queryString: string): Promise<LoginResponse> {
  const url = `${API_URL}/auth/callback${queryString ? `?${queryString}` : ""}`;

  const res = await axios.get<LoginResponse>(url, {
    withCredentials: true,
  });

  return res.data;
}
