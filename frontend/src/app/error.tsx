"use client";

import { useEffect } from "react";
import Link from "next/link";
import { SleepingCat } from "@/components/Cat";
import { Button } from "@/components/ui/button";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: Props) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-24 md:px-8 md:py-32">
      <SleepingCat className="w-40" />
      <h1 className="text-3xl font-bold">うまく読み込めませんでした</h1>
      <p className="text-sm text-muted-foreground">
        少し時間をおいて、もう一度ためしてみてください。
      </p>
      <div className="mt-2 flex flex-wrap gap-3">
        <Button onClick={reset} className="h-11 rounded-full px-6">もう一度ためす</Button>
        <Link href="/dashboard">
          <Button variant="outline" className="h-11 rounded-full px-6">ダッシュボードへ</Button>
        </Link>
      </div>
    </div>
  );
}
