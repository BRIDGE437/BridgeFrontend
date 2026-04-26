import { LoginBackground } from "@/components/auth/LoginBackground";
import { LoginCard } from "@/components/auth/LoginCard";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <LoginBackground>
      <LoginCard>
        <ForgotPasswordForm />
      </LoginCard>
    </LoginBackground>
  );
}
