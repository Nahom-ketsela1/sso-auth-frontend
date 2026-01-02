// src/pages/Dashboard.tsx
import React from "react";
import { useAuth } from "../AuthContext";
import { Link } from "react-router-dom";

const Dashboard: React.FC = () => {
  const { auth, logout, hasUserType } = useAuth();
  const user = auth.user;

  const userTypeKey = auth.userTypeKey ?? user?.userTypeKey ?? null;
  const userTypeLabel = auth.userTypeLabel ?? user?.userType ?? null;

  const isSuperAdmin = hasUserType("KIFIYA_SUPER_ADMIN");

  return (
    <div className="min-h-screen bg-white px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold text-[#004050]">Dashboard</h1>

        {user && (
          <div className="mt-6 space-y-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-lg font-medium text-[#005164]">
              Hello {user.userName}
            </p>

            <p className="text-slate-700">
              User type:{" "}
              <span className="font-semibold text-[#004050]">
                {userTypeKey || userTypeLabel || "Unknown"}
              </span>
            </p>
          </div>
        )}

        {isSuperAdmin && (
          <Link
            to="/admin"
            className="mt-6 inline-block rounded-lg bg-[#fb7600] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#004050]"
          >
            Go to Admin Page
          </Link>
        )}

        <button
          onClick={logout}
          className="mt-6 block rounded-lg bg-[#005164] px-4 py-2 text-white transition hover:bg-[#004050]"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
