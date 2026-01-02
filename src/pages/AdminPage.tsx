// src/pages/AdminPage.tsx
import React from "react";

const AdminPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold text-[#004050]">
          Admin Area
        </h1>

        <p className="mt-3 text-slate-700">
          Only authorized roles can access this section of the system.
        </p>

        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-[#005164]">
            Superadmin Controls
          </h2>

          <p className="mt-2 text-slate-600">
            This page contains restricted tools for system level actions.  
            If you are seeing this, you have the required privileges.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <button className="rounded-lg bg-[#005164] px-4 py-2 text-white transition hover:bg-[#004050]">
              View User Management
            </button>

            <button className="rounded-lg border border-[#fb7600] px-4 py-2 text-[#fb7600] transition hover:bg-[#fb7600] hover:text-white">
              System Logs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
