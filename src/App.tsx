// src/App.tsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./AuthContext";

import LoginPage from "./pages/Login";
import SSOCallbackPage from "./pages/SSOCallback";
import Dashboard from "./pages/Dashboard";
import AdminPage from "./pages/AdminPage";
import ForbiddenPage from "./pages/Forbidden";
import { ProtectedRoute } from "./components/ProtectedRoute";

const App: React.FC = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/sso/callback" element={<SSOCallbackPage />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute
                requiredUserTypes={[
                  "KIFIYA_SUPER_ADMIN",
                  "KIFIYA_SUPERVISOR",
                  "BANK_SUPER_ADMIN",
                  "BANK_MANAGER",
                  "BANK_MAKER",
                  "BANK_CHECKER",
                  "BANK_SUPERVISOR_ADMIN",
                  "DISTRICT_ADMIN",
                ]}
              >
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredUserTypes={["KIFIYA_SUPER_ADMIN"]}>
                <AdminPage />
              </ProtectedRoute>
            }
          />

          <Route path="/forbidden" element={<ForbiddenPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
