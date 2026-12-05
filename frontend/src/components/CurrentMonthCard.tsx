"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { yen } from "@/lib/format";
import { cn } from "@/lib/utils";

type Props = {
  year: number;
  month: number;
  income: number;
  expense: number;
  balance: number;
};

export default function CurrentMonthCard({ year, month, income, expense, balance }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Card className="h-full bg-linear-to-br from-accent to-card to-60% ring-primary/50">
      <CardHeader className="flex flex-row items-center justify-between gap-2">
        <CardTitle className="flex items-center gap-2 text-base font-bold text-primary-text">
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          {month}月（今月）
        </CardTitle>
        <Link
          href={`/dashboard/${year}/${month}`}
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "min-h-11 rounded-full pr-2 pl-4 md:min-h-9")}
        >
          くわしく
          <ChevronRight className="size-4" />
        </Link>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-4">
        <div>
          <p className="text-sm text-muted-foreground">今月の収支</p>
          <p
            className={cn(
              "text-4xl font-bold tracking-tight tabular-nums md:text-5xl",
              balance < 0 ? "text-expense-text" : "text-primary-text"
            )}
          >
            {yen(balance)}
          </p>
        </div>

        <div className="mt-auto border-t pt-2">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex min-h-11 w-full items-center justify-between rounded-lg text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {open ? "内訳をとじる" : "内訳を見る"}
            <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
          </button>
          {open && (
            <dl className="grid grid-cols-2 gap-3 pb-1 text-sm">
              <div className="rounded-xl bg-income/15 px-3 py-2">
                <dt className="text-xs text-muted-foreground">収入</dt>
                <dd className="font-bold text-income-text tabular-nums">{yen(income)}</dd>
              </div>
              <div className="rounded-xl bg-expense/15 px-3 py-2">
                <dt className="text-xs text-muted-foreground">支出</dt>
                <dd className="font-bold text-expense-text tabular-nums">{yen(expense)}</dd>
              </div>
            </dl>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
