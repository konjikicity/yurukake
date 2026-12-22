import AuthShell from "@/components/AuthShell";
import GuestEntry from "@/components/GuestEntry";
import RegisterForm from "@/components/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthShell>
      <RegisterForm />
      <GuestEntry />
    </AuthShell>
  );
}
