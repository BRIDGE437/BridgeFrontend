"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Lock, Loader2, ArrowLeft } from "lucide-react";
import { resetPassword } from "@/lib/api/auth.api";
import { ApiError } from "@/lib/api/errors";

export function ResetPasswordForm() {
  const router = useRouter();
  const params = useSearchParams();
  const email = params.get("email") ?? "";
  const token = params.get("token") ?? "";

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const hasParams = email.length > 0 && token.length > 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!hasParams) {
      setError("Geçersiz veya eksik sıfırlama bağlantısı.");
      return;
    }
    if (password.length < 8) {
      setError("Şifre en az 8 karakter olmalıdır.");
      return;
    }
    if (password !== confirm) {
      setError("Şifreler eşleşmiyor.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await resetPassword(email, token, password);
      if (!res.success) {
        setError(res.errors?.join(" ") ?? "Bağlantı geçersiz veya süresi dolmuş.");
        return;
      }
      setSuccess(true);
      setTimeout(() => router.replace("/login"), 1500);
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
        <p className="text-gray-400 text-sm mt-1">Yeni şifrenizi belirleyin.</p>
      </div>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white font-display">
          Şifre Sıfırla
        </h2>
        <p className="text-gray-400 text-sm mt-1">
          Aşağıya yeni şifrenizi iki kez girin.
        </p>
      </div>

      {!hasParams && (
        <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
          <p className="text-sm text-amber-400">
            Bağlantı eksik görünüyor. Lütfen e-postanızdaki bağlantıyı yeniden açın
            veya yeni bir sıfırlama bağlantısı talep edin.
          </p>
        </div>
      )}

      {success && (
        <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
          <p className="text-sm text-emerald-400">
            Şifreniz güncellendi. Giriş sayfasına yönlendiriliyorsunuz...
          </p>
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
            Yeni Şifre
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isSubmitting || success}
              className="w-full bg-bridge-dark border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition-all focus:border-bridge-orange focus:ring-2 focus:ring-bridge-orange/20 disabled:opacity-50"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Yeni Şifre (Tekrar)
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="password"
              placeholder="••••••••"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              disabled={isSubmitting || success}
              className="w-full bg-bridge-dark border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition-all focus:border-bridge-orange focus:ring-2 focus:ring-bridge-orange/20 disabled:opacity-50"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting || success || !hasParams}
          className="w-full mt-2 bg-gradient-to-r from-bridge-orange to-[#D14A06] text-white font-bold py-3 rounded-full shadow-[0_4px_20px_rgba(232,86,10,0.4)] hover:shadow-[0_8px_28px_rgba(232,86,10,0.5)] hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Güncelleniyor...
            </>
          ) : (
            "Şifreyi Güncelle →"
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
