"use client";

import Link from "next/link";
import { ChevronRight, Landmark } from "lucide-react";
import { useAccountBalance } from "@/hooks/use-account-balance";
import { useSummary } from "@/hooks/use-summary";
import { yen } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const TITLE = "現在の口座残高";

function Title() {
  return (
    <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
      <Landmark className="size-4" aria-hidden="true" />
      {TITLE}
    </CardTitle>
  );
}

export default function AccountBalanceCard({ className }: { className?: string }) {
  const { data: balance, isLoading } = useAccountBalance();
  const { data: summary } = useSummary(balance?.year ?? null);
  const monthBalance = summary?.find((s) => s.month === balance?.month)?.balance;

  if (isLoading) {
    return (
      <Card className={className}>
        <CardHeader>
          <Title />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-8 w-40" />
        </CardContent>
      </Card>
    );
  }

  if (balance?.amount == null) {
    return (
      <Card className={className}>
        <CardHeader>
          <Title />
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            口座残高がまだ登録されていません。{" "}
            <Link href="/mypage" className="text-primary-text hover:underline">
              マイページで入力する
            </Link>
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={className}>
      <CardHeader>
        <Title />
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-3">
        <div>
          <p className="text-3xl font-bold tracking-tight text-foreground tabular-nums">
            {yen(balance.amount)}
          </p>
          {balance.updated_on && (
            <p className="text-xs text-muted-foreground mt-1 tabular-nums">
              {balance.updated_on.replaceAll("-", "/")} 入力
            </p>
          )}
          {monthBalance != null && monthBalance < 0 && (
            <p className="mt-2 rounded-lg bg-expense/15 px-2 py-1 text-sm text-expense-text tabular-nums">
              収支 {yen(monthBalance)} → 差引後 {yen(balance.amount + monthBalance)}
            </p>
          )}
        </div>
        <Link
          href="/mypage"
          className="mt-auto inline-flex min-h-11 items-center gap-1 self-start rounded-lg text-sm text-primary-text outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {balance.is_current ? "残高を更新する" : "今月の残高を入力する"}
          <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      </CardContent>
    </Card>
  );
}
