// src/components/ProtectedRoute.tsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import type { UserTypeKey } from "../api";

interface ProtectedRouteProps {
  children: React.ReactElement;
  requiredRoles?: string[];
  requiredUserTypes?: UserTypeKey[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRoles,
  requiredUserTypes,
}) => {
  const { isAuthenticated, auth, hasAnyRole, hasAnyUserType } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // block inactive users
  if (auth.user && auth.user.status !== "ACTIVE") {
    return <Navigate to="/forbidden" replace />;
  }

  // Prefer userType-based access control when provided
  if (requiredUserTypes && requiredUserTypes.length > 0) {
    if (!hasAnyUserType(requiredUserTypes)) {
      return <Navigate to="/forbidden" replace />;
    }
  } else if (requiredRoles && requiredRoles.length > 0) {
    // fallback to role based access control if you still use it somewhere
    if (!hasAnyRole(requiredRoles)) {
      return <Navigate to="/forbidden" replace />;
    }
  }

  return children;
};
