"use client";

import Link from "next/link";
import { useState } from "react";
import { Mail, Loader2, ArrowLeft } from "lucide-react";
import { forgotPassword } from "@/lib/api/auth.api";
import { ApiError } from "@/lib/api/errors";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);
    setError(null);

    if (!email.trim()) {
      setError("Lütfen e-posta adresinizi girin.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await forgotPassword(email.trim());
      setMessage(res.message);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("İşlem sırasında bir hata oluştu. Lütfen tekrar deneyin.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-bridge-orange font-display tracking-wide">
          BRIDGE
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Hesabınıza erişimi geri kazanın.
        </p>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white font-display">
          Şifremi Unuttum
        </h2>
        <p className="text-gray-400 text-sm mt-1">
          E-posta adresinizi girin, size bir sıfırlama bağlantısı gönderelim.
        </p>
      </div>

      {message && (
        <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
          <p className="text-sm text-emerald-400">{message}</p>
        </div>
      )}

      {error && (
        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
              className="w-full bg-bridge-dark border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition-all focus:border-bridge-orange focus:ring-2 focus:ring-bridge-orange/20 disabled:opacity-50"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full mt-2 bg-gradient-to-r from-bridge-orange to-[#D14A06] text-white font-bold py-3 rounded-full shadow-[0_4px_20px_rgba(232,86,10,0.4)] hover:shadow-[0_8px_28px_rgba(232,86,10,0.5)] hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Gönderiliyor...
            </>
          ) : (
            "Sıfırlama Bağlantısı Gönder →"
          )}
        </button>

        <p className="text-center text-sm text-gray-400 mt-4">
          <Link
            href="/login"
            className="text-bridge-orange font-semibold hover:underline inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Girişe geri dön
          </Link>
        </p>
      </form>

      <div className="mt-8 text-center">
        <p className="text-[0.65rem] text-gray-600 uppercase tracking-widest">
          Privacy Policy · Terms of Service · © 2024 BRIDGE Ecosystem
        </p>
      </div>
    </div>
  );
}
