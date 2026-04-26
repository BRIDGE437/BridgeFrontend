"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, Lock, Loader2, User, ChevronDown } from "lucide-react";
import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "@/lib/providers/AuthProvider";
import { ApiError } from "@/lib/api/errors";

const ROLES = [
  { value: 0 as const, label: "Founder" },
  { value: 1 as const, label: "Investor" },
  { value: 2 as const, label: "Talent" },
];

export function LoginForm() {
  const { login, register, googleLogin } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");

  // Shared
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Signup only
  const [username, setUsername] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<0 | 1 | 2>(0);

  function switchMode(newMode: "login" | "signup") {
    setMode(newMode);
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (mode === "login") {
      if (!email.trim() || !password.trim()) {
        setError("Lütfen e-posta ve şifrenizi girin.");
        return;
      }
      setIsSubmitting(true);
      try {
        await login({ usernameOrEmail: email, password });
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError("Giriş yapılırken bir hata oluştu. Lütfen tekrar deneyin.");
        }
      } finally {
        setIsSubmitting(false);
      }
    } else {
      if (!username.trim() || !email.trim() || !password.trim()) {
        setError("Lütfen tüm alanları doldurun.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Şifreler eşleşmiyor.");
        return;
      }
      if (password.length < 8) {
        setError("Şifre en az 8 karakter olmalıdır.");
        return;
      }
      setIsSubmitting(true);
      try {
        await register({ username, email, password, role });
      } catch (err) {
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError("Kayıt olurken bir hata oluştu. Lütfen tekrar deneyin.");
        }
      } finally {
        setIsSubmitting(false);
      }
    }
  }

  async function handleGoogleSuccess(credential: string) {
    setError("");
    setIsSubmitting(true);
    try {
      await googleLogin(credential, role);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError(
          "Google ile giriş yapılırken bir hata oluştu. Lütfen tekrar deneyin."
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      {/* Logo */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-bridge-orange font-display tracking-wide">
          BRIDGE
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Connecting the next generation of founders.
        </p>
      </div>

      {/* Welcome */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white font-display">
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </h2>
        <p className="text-gray-400 text-sm mt-1">
          {mode === "login"
            ? "Enter your credentials to access your ecosystem."
            : "Join the BRIDGE ecosystem today."}
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      {/* Form */}
      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Username - signup only */}
        {mode === "signup" && (
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="johndoe"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={isSubmitting}
                className="w-full bg-bridge-dark border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition-all focus:border-bridge-orange focus:ring-2 focus:ring-bridge-orange/20 disabled:opacity-50"
              />
            </div>
          </div>
        )}

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
              className="w-full bg-bridge-dark border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition-all focus:border-bridge-orange focus:ring-2 focus:ring-bridge-orange/20 disabled:opacity-50"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-sm font-medium text-gray-300">
              Password
            </label>
            {mode === "login" && (
              <Link
                href="/forgot-password"
                className="text-xs text-bridge-orange font-semibold hover:underline"
              >
                Forgot Password?
              </Link>
            )}
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isSubmitting}
              className="w-full bg-bridge-dark border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition-all focus:border-bridge-orange focus:ring-2 focus:ring-bridge-orange/20 disabled:opacity-50"
            />
          </div>
        </div>

        {/* Confirm Password - signup only */}
        {mode === "signup" && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={isSubmitting}
                  className="w-full bg-bridge-dark border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition-all focus:border-bridge-orange focus:ring-2 focus:ring-bridge-orange/20 disabled:opacity-50"
                />
              </div>
            </div>

            {/* Role Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                I am a...
              </label>
              <div className="relative">
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                <select
                  value={role}
                  onChange={(e) =>
                    setRole(Number(e.target.value) as 0 | 1 | 2)
                  }
                  disabled={isSubmitting}
                  className="w-full bg-bridge-dark border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none transition-all focus:border-bridge-orange focus:ring-2 focus:ring-bridge-orange/20 disabled:opacity-50 appearance-none"
                >
                  {ROLES.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-2 bg-gradient-to-r from-bridge-orange to-[#D14A06] text-white font-bold py-3 rounded-full shadow-[0_4px_20px_rgba(232,86,10,0.4)] hover:shadow-[0_8px_28px_rgba(232,86,10,0.5)] hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              {mode === "login" ? "Giriş yapılıyor..." : "Kayıt olunuyor..."}
            </>
          ) : mode === "login" ? (
            "Sign In →"
          ) : (
            "Sign Up →"
          )}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-4">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-xs text-gray-500 uppercase tracking-wider">
            Or continue with
          </span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Google Login */}
        <div className="flex justify-center [&>div]:w-full [&_iframe]:!rounded-full">
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              if (credentialResponse.credential) {
                handleGoogleSuccess(credentialResponse.credential);
              }
            }}
            onError={() => setError("Google ile giriş başarısız oldu.")}
            theme="filled_black"
            shape="pill"
            size="large"
            width={360}
            text="continue_with"
          />
        </div>

        {/* Toggle Mode Link */}
        <p className="text-center text-sm text-gray-400 mt-4">
          {mode === "login" ? (
            <>
              Don&apos;t have an account?{" "}
              <span
                onClick={() => switchMode("signup")}
                className="text-bridge-orange font-semibold cursor-pointer hover:underline"
              >
                Sign Up
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                onClick={() => switchMode("login")}
                className="text-bridge-orange font-semibold cursor-pointer hover:underline"
              >
                Sign In
              </span>
            </>
          )}
        </p>
      </form>

      {/* Footer */}
      <div className="mt-8 text-center">
        <p className="text-[0.65rem] text-gray-600 uppercase tracking-widest">
          Privacy Policy · Terms of Service · © 2024 BRIDGE Ecosystem
        </p>
      </div>
    </div>
  );
}
