// src/pages/Login.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginWithPassword, startSSOLogin } from "../api";
import { useAuth } from "../AuthContext";

const LoginPage: React.FC = () => {
  const { setAuthFromBackend } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [deviceType] = useState("web");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      const data = await loginWithPassword(email, password, deviceType);
      setAuthFromBackend(data);
      navigate("/dashboard");
    } catch (err: any) {
      console.error("handlePasswordLogin error:", err?.response?.data || err);
      const detail =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        "Login failed. Check your credentials.";
      setErrorMsg(detail);
    } finally {
      setLoading(false);
    }
  };

  const handleSSO = () => {
    startSSOLogin();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-[#004050]">
          Login
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Sign in with your email and password or continue with kifiya.
        </p>

        <form
          onSubmit={handlePasswordLogin}
          className="mt-6 space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-[#005164] focus:outline-none focus:ring-2 focus:ring-[#005164]/30"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-[#005164] focus:outline-none focus:ring-2 focus:ring-[#005164]/30"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex w-full items-center justify-center rounded-lg bg-[#005164] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#004050] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Logging in..." : "Login with email and password"}
          </button>
        </form>

        <div className="mt-6 flex items-center gap-2 text-xs text-slate-500">
          <div className="h-px flex-1 bg-slate-200" />
          <span>or</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <button
          type="button"
          onClick={handleSSO}
          className="mt-4 flex w-full items-center justify-center rounded-lg border border-[#fb7600] bg-white px-4 py-2 text-sm font-medium text-[#fb7600] transition hover:bg-[#fb7600] hover:text-white"
        >
          Sign in with Kifiya
        </button>

        {errorMsg && (
          <p className="mt-4 text-sm text-red-600">
            {errorMsg}
          </p>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
