// src/pages/SSOCallback.tsx
import React, { useEffect, useState, useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { finishSSOLogin } from "../api";
import { useAuth } from "../AuthContext";

const SSOCallbackPage: React.FC = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { setAuthFromBackend } = useAuth();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    const run = async () => {
      try {
        const query = params.toString();
        const data = await finishSSOLogin(query);

        // data is LoginResponse
        setAuthFromBackend(data);

        navigate("/dashboard");
      } catch (err) {
        console.error(err);
        setErrorMsg("SSO callback failed.");
      }
    };

    run();
  }, [params, setAuthFromBackend, navigate]);

  if (errorMsg) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white px-6">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <span className="text-3xl font-semibold text-red-600">!</span>
          </div>

          <h1 className="mt-4 text-2xl font-semibold text-[#004050]">
            SSO Error
          </h1>

          <p className="mt-2 text-red-600">{errorMsg}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="max-w-md text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#005164]/15">
          <span className="text-2xl font-semibold text-[#005164]">...</span>
        </div>

        <h1 className="mt-4 text-2xl font-semibold text-[#004050]">
          Signing you in
        </h1>

        <p className="mt-2 text-slate-700">
          Please wait while we complete your authentication.
        </p>
      </div>
    </div>
  );
};

export default SSOCallbackPage;
