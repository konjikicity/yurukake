"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { login } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { LogIn, Loader2 } from "lucide-react";
import FormField from "@/components/FormField";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type FieldErrors = Record<string, string[]>;

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFieldErrors({});
    try {
      await login(email, password);
      toast.success("ログインしました");
      router.push("/dashboard");
    } catch (err: unknown) {
      const error = err as { response?: { status?: number; data?: { errors?: FieldErrors } } };
      if (error?.response?.status === 422 && error.response.data?.errors) {
        setFieldErrors(error.response.data.errors);
      } else {
        toast.error("ログインに失敗しました");
      }
      setLoading(false);
    }
  };

  return (
    <Card className="mx-auto w-full max-w-md shadow-sm">
      <CardHeader className="pt-4 text-center">
        <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-2xl bg-accent text-primary-text">
          <LogIn className="size-6" aria-hidden="true" />
        </div>
        <CardTitle className="text-2xl font-bold">
          <h1>ログイン</h1>
        </CardTitle>
        <p className="mt-1 text-sm text-muted-foreground">おかえりなさい。今日もゆるくつけましょう</p>
      </CardHeader>
      <CardContent className="px-6 pb-4">
        <form onSubmit={handleSubmit} className="space-y-4">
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
            autoComplete="current-password"
            placeholder="パスワードを入力"
            value={password}
            onChange={setPassword}
            errors={fieldErrors.password}
          />
          <Button type="submit" className="h-11 w-full rounded-full font-bold" disabled={loading}>
            {loading && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            {loading ? "ログイン中..." : "ログイン"}
          </Button>
        </form>
        <div className="mt-6 border-t pt-4 text-center text-sm text-muted-foreground">
          アカウントをお持ちでない方は
          <Link href="/register" className="ml-1 inline-flex min-h-11 items-center font-bold text-primary-text hover:underline">
            新規登録
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
