// src/AuthContext.tsx
import { createContext, useState, useEffect, useContext } from "react";
import type { ReactNode } from "react";
import type { LoginResponse, BackendUser, UserTypeKey } from "./api";

export interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: BackendUser | null;

  roles: string[];
  permissions: string[];

  userTypeDetails: LoginResponse["userTypeDetails"] | null;
  userTypeKey: UserTypeKey | null;
  userTypeLabel: string | null;

  passwordChanged: boolean;
}

interface AuthContextValue {
  auth: AuthState;
  setAuthFromBackend: (data: LoginResponse) => void;
  logout: () => void;
  isAuthenticated: boolean;

  // keep old role methods (might still be used in some places)
  hasRole: (role: string) => boolean;
  hasAnyRole: (roles: string[]) => boolean;

  // new userType methods
  hasUserType: (userTypeKey: UserTypeKey) => boolean;
  hasAnyUserType: (userTypeKeys: UserTypeKey[]) => boolean;
}

const defaultState: AuthState = {
  accessToken: null,
  refreshToken: null,
  user: null,
  roles: [],
  permissions: [],
  userTypeDetails: null,
  userTypeKey: null,
  userTypeLabel: null,
  passwordChanged: false,
};

const STORAGE_KEY = "app_auth_state";

const labelToKey: Record<string, UserTypeKey> = {
  KifiyaSuperAdmin: "KIFIYA_SUPER_ADMIN",
  KifiyaSupervisor: "KIFIYA_SUPERVISOR",
  KifiyaFieldAgent: "KIFIYA_FIELD_AGENT",
  BankSuperAdmin: "BANK_SUPER_ADMIN",
  BankManager: "BANK_MANAGER",
  BankMaker: "BANK_MAKER",
  BankChecker: "BANK_CHECKER",
  BankSupervisorAdmin: "BANK_SUPERVISOR_ADMIN",
  DistrictAdmin: "DISTRICT_ADMIN",
};

function resolveUserTypeKey(data: LoginResponse): UserTypeKey | null {
  const key = data.userTypeDetails?.userTypeKey || data.user?.userTypeKey || null;
  if (key) return key;

  const label = data.userTypeDetails?.userType || data.user?.userType || null;
  if (!label) return null;

  return labelToKey[label] || null;
}

function resolveUserTypeLabel(data: LoginResponse): string | null {
  return data.userTypeDetails?.userType || data.user?.userType || null;
}

export const AuthContext = createContext<AuthContextValue>({
  auth: defaultState,
  setAuthFromBackend: () => {},
  logout: () => {},
  isAuthenticated: false,
  hasRole: () => false,
  hasAnyRole: () => false,
  hasUserType: () => false,
  hasAnyUserType: () => false,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [auth, setAuth] = useState<AuthState>(defaultState);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: AuthState = JSON.parse(raw);
        setAuth(parsed);
      }
    } catch {
      // ignore parse errors
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
  }, [auth]);

  const setAuthFromBackend = (data: LoginResponse) => {
    const roles =
      (data.roles && data.roles.length > 0
        ? data.roles
        : data.rolename && data.rolename.length > 0
        ? data.rolename
        : []) ?? [];

    const permissions = data.permissions ?? roles;

    const userTypeKey = resolveUserTypeKey(data);
    const userTypeLabel = resolveUserTypeLabel(data);

    // normalize user so consumers can always read these fields
    const normalizedUser: BackendUser | null = data.user
      ? {
          ...data.user,
          userType: data.user.userType ?? userTypeLabel ?? undefined,
          userTypeKey: data.user.userTypeKey ?? userTypeKey ?? undefined,
        }
      : null;

    setAuth({
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
      user: normalizedUser,
      roles,
      permissions,
      userTypeDetails: data.userTypeDetails ?? null,
      userTypeKey,
      userTypeLabel,
      passwordChanged: data.passwordChanged,
    });
  };

  const logout = () => {
    setAuth(defaultState);
    localStorage.removeItem(STORAGE_KEY);
  };

  const isAuthenticated = Boolean(auth.accessToken && auth.user);

  const hasRole = (role: string): boolean => auth.roles.includes(role);

  const hasAnyRole = (roles: string[]): boolean =>
    roles.some((r) => auth.roles.includes(r));

  const hasUserType = (userTypeKey: UserTypeKey): boolean =>
    Boolean(auth.userTypeKey && auth.userTypeKey === userTypeKey);

  const hasAnyUserType = (userTypeKeys: UserTypeKey[]): boolean =>
    Boolean(auth.userTypeKey && userTypeKeys.includes(auth.userTypeKey));

  return (
    <AuthContext.Provider
      value={{
        auth,
        setAuthFromBackend,
        logout,
        isAuthenticated,
        hasRole,
        hasAnyRole,
        hasUserType,
        hasAnyUserType,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
