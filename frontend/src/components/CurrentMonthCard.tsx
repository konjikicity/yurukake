"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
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
    <section aria-labelledby="current-month-heading">
      <h2 id="current-month-heading" className="text-base text-muted-foreground">
        {month}月の収支
      </h2>
      <p
        className={cn(
          "text-5xl leading-tight font-bold tracking-tight tabular-nums md:text-7xl",
          balance < 0 && "text-expense-text"
        )}
      >
        {yen(balance)}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Link
          href={`/dashboard/${year}/${month}`}
          data-tour="record-month"
          className={cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-base font-bold")}
        >
          {month}月を記録する
        </Link>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex min-h-11 items-center gap-1 rounded-lg px-2 text-sm text-primary-text outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring"
        >
          {open ? "内訳をとじる" : "内訳を見る"}
          <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} aria-hidden="true" />
        </button>
      </div>
      {open && (
        <dl className="mt-3 flex gap-8">
          <div>
            <dt className="text-sm text-muted-foreground">収入</dt>
            <dd className="text-xl font-bold text-income-text tabular-nums">{yen(income)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">支出</dt>
            <dd className="text-xl font-bold text-expense-text tabular-nums">{yen(expense)}</dd>
          </div>
        </dl>
      )}
    </section>
  );
}
