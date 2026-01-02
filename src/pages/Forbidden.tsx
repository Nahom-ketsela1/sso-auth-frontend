// src/pages/Forbidden.tsx
import React from "react";

const ForbiddenPage: React.FC = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="max-w-md text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#fb7600]/20">
          <span className="text-3xl font-semibold text-[#fb7600]">403</span>
        </div>

        <h1 className="mt-4 text-2xl font-semibold text-[#004050]">
          Forbidden
        </h1>

        <p className="mt-2 text-slate-700">
          You do not have permission to view this page.
        </p>
      </div>
    </div>
  );
};

export default ForbiddenPage;
