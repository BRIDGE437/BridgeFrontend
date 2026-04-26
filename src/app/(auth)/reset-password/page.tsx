import { Suspense } from "react";
import { LoginBackground } from "@/components/auth/LoginBackground";
import { LoginCard } from "@/components/auth/LoginCard";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";

export default function ResetPasswordPage() {
  return (
    <LoginBackground>
      <LoginCard>
        <Suspense fallback={<div className="text-gray-400 text-sm">Yükleniyor...</div>}>
          <ResetPasswordForm />
        </Suspense>
      </LoginCard>
    </LoginBackground>
  );
}
