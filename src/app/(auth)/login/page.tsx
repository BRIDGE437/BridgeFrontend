import { LoginBackground } from "@/components/auth/LoginBackground";
import { LoginCard } from "@/components/auth/LoginCard";
import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <LoginBackground>
      <LoginCard>
        <LoginForm />
      </LoginCard>
    </LoginBackground>
  );
}
