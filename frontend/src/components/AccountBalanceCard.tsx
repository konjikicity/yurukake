"use client";

import Link from "next/link";
import { useAccountBalance } from "@/hooks/use-account-balance";
import { useSummary } from "@/hooks/use-summary";
import { yen } from "@/lib/format";
import { Skeleton } from "@/components/ui/skeleton";

const LINK =
  "inline-flex min-h-11 items-center rounded-lg text-sm text-primary-text underline underline-offset-4 outline-none hover:no-underline focus-visible:ring-3 focus-visible:ring-ring";

export default function AccountBalanceCard({ className }: { className?: string }) {
  const { data: balance, isLoading } = useAccountBalance();
  const { data: summary } = useSummary(balance?.year ?? null);
  const monthBalance = summary?.find((s) => s.month === balance?.month)?.balance;

  return (
    <section aria-labelledby="account-balance-heading" className={className}>
      <h2 id="account-balance-heading" className="text-base text-muted-foreground">
        現在の口座残高
      </h2>
      {isLoading ? (
        <Skeleton className="mt-1 h-9 w-44" />
      ) : balance?.amount == null ? (
        <>
          <p className="mt-1">口座残高がまだ登録されていません。</p>
          <Link href="/mypage#balance" className={LINK}>
            マイページで入力する
          </Link>
        </>
      ) : (
        <>
          <p className="text-3xl font-bold tracking-tight tabular-nums">{yen(balance.amount)}</p>
          {monthBalance != null && monthBalance < 0 && (
            <p className="mt-1 text-sm text-expense-text tabular-nums">
              {balance.month}月の収支 {yen(monthBalance)} を引くと {yen(balance.amount + monthBalance)}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-x-4">
            {balance.updated_on && (
              <p className="text-sm text-muted-foreground tabular-nums">
                {balance.updated_on.replaceAll("-", "/")} 入力
              </p>
            )}
            <Link href="/mypage#balance" className={LINK}>
              {balance.is_current ? "残高を更新する" : "今月の残高を入力する"}
            </Link>
          </div>
        </>
      )}
    </section>
  );
}
