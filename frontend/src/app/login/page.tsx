import AuthShell from "@/components/AuthShell";
import GuestEntry from "@/components/GuestEntry";
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <AuthShell>
      <LoginForm />
      <GuestEntry />
    </AuthShell>
  );
}
