import React, { useState } from "react";
import { endpoints } from "../api";
import { useAuth } from "../AuthContext";
import { Eye, EyeOff } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const AdminLogin: React.FC = () => {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation() as any;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [showPw, setShowPw] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const res = await endpoints.login(email, password);
      if (res.user.role !== "admin") {
        setError("Admin account required");
        return;
      }
      login(res.token, res.user);
      const redirectTo = location?.state?.from?.pathname || "/admin";
      navigate(redirectTo, { replace: true });
    } catch (err: any) {
      setError(err.message || "Login failed");
    }
  }

  return (
    <div className="p-6 max-w-sm mx-auto">
      <h1 className="text-xl font-semibold mb-4">Admin Login</h1>
      {user?.role === "admin" && (
        <div className="text-sm text-green-700 mb-2">
          Already signed in. Redirecting…
        </div>
      )}
      <form onSubmit={onSubmit} className="space-y-3" autoComplete="on">
        <input
          className="w-full border p-2"
          placeholder="Email"
          name="email"
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <div className="relative">
          <input
            className="w-full border p-2 pr-9"
            placeholder="Password"
            type={showPw ? "text" : "password"}
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            onClick={() => setShowPw((v) => !v)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button className="bg-blue-600 text-white px-4 py-2" type="submit">
          Sign In
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
