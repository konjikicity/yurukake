"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { register } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Loader2, UserPlus } from "lucide-react";
import FormField from "@/components/FormField";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type FieldErrors = Record<string, string[]>;

export default function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFieldErrors({});
    try {
      await register(name, email, password, passwordConfirmation);
      toast.success("登録が完了しました");
      router.push("/dashboard");
    } catch (err: unknown) {
      const error = err as { response?: { status?: number; data?: { errors?: FieldErrors } } };
      if (error?.response?.status === 422 && error.response.data?.errors) {
        setFieldErrors(error.response.data.errors);
      } else {
        toast.error("登録に失敗しました");
      }
      setLoading(false);
    }
  };

  return (
    <Card className="mx-auto w-full max-w-md shadow-sm">
      <CardHeader className="pt-4 text-center">
        <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-2xl bg-income/15 text-income-text">
          <UserPlus className="size-6" aria-hidden="true" />
        </div>
        <CardTitle className="text-2xl font-bold">
          <h1>ユーザー登録</h1>
        </CardTitle>
        <p className="mt-1 text-sm text-muted-foreground">無料でアカウントを作成</p>
      </CardHeader>
      <CardContent className="px-6 pb-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField
            id="name"
            label="名前"
            autoComplete="nickname"
            placeholder="お名前"
            value={name}
            onChange={setName}
            errors={fieldErrors.name}
          />
          <FormField
            id="email"
            label="メールアドレス"
            type="email"
            autoComplete="email"
            placeholder="mail@example.com"
            value={email}
            onChange={setEmail}
            errors={fieldErrors.email}
          />
          <FormField
            id="password"
            label="パスワード"
            type="password"
            autoComplete="new-password"
            placeholder="8文字以上"
            value={password}
            onChange={setPassword}
            errors={fieldErrors.password}
          />
          <FormField
            id="password_confirmation"
            label="パスワード確認"
            type="password"
            autoComplete="new-password"
            placeholder="もう一度入力"
            value={passwordConfirmation}
            onChange={setPasswordConfirmation}
            errors={fieldErrors.password_confirmation}
          />
          <Button type="submit" className="h-11 w-full rounded-full font-bold" disabled={loading}>
            {loading && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            {loading ? "登録中..." : "登録"}
          </Button>
        </form>
        <div className="mt-6 border-t pt-4 text-center text-sm text-muted-foreground">
          すでにアカウントをお持ちの方は
          <Link href="/login" className="ml-1 inline-flex min-h-11 items-center font-bold text-primary-text hover:underline">
            ログイン
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
