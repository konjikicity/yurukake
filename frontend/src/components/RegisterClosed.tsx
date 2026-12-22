"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function RegisterClosed() {
  return (
    <Card className="mx-auto w-full max-w-md lg:mr-0">
      <CardHeader className="px-6 pt-4">
        <CardTitle className="text-2xl font-bold">
          <h1>新規登録</h1>
        </CardTitle>
      </CardHeader>
      <CardContent className="px-6 pb-4">
        <p className="leading-relaxed">新規登録のページは現在利用できません。</p>
        <div className="mt-6 border-t pt-6">
          <p className="text-sm text-muted-foreground">すでにアカウントをお持ちの方はログインできます。</p>
          <Link href="/login" className={cn(buttonVariants(), "mt-3 h-11 w-full rounded-full font-bold")}>
            ログイン
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
