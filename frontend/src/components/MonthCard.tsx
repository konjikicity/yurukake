import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { yen } from "@/lib/format";
import { cn } from "@/lib/utils";

type Props = {
  year: number;
  month: number;
  income: number;
  expense: number;
  balance: number;
  prevIncome?: number;
  prevExpense?: number;
};

export default function MonthCard({ year, month, income, expense, balance, prevExpense }: Props) {
  const isEmpty = income === 0 && expense === 0;
  const yoyRate =
    prevExpense !== undefined && prevExpense > 0
      ? Math.round(((expense - prevExpense) / prevExpense) * 100)
      : null;

  return (
    <Link
      href={`/dashboard/${year}/${month}`}
      className="flex min-h-14 items-center gap-3 px-4 py-3 outline-none hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset md:px-6"
    >
      <div className="grid min-w-0 flex-1 grid-cols-[3.5rem_1fr] items-baseline gap-y-1 md:grid-cols-[4rem_10rem_1fr]">
        <span className="font-bold tabular-nums">{month}月</span>
        {isEmpty ? (
          <p className="text-sm text-muted-foreground">記録なし</p>
        ) : (
          <>
            <p className={cn("text-lg font-bold tabular-nums md:text-right", balance < 0 && "text-expense-text")}>
              {yen(balance)}
            </p>
            <div className="col-start-2 flex flex-wrap gap-x-4 gap-y-0.5 text-sm md:col-start-3 md:grid md:grid-cols-[1fr_1fr_11rem] md:pl-10">
              <dl className="contents">
                <div className="flex gap-1.5">
                  <dt className="text-muted-foreground">収入</dt>
                  <dd className="text-income-text tabular-nums">{yen(income)}</dd>
                </div>
                <div className="flex gap-1.5">
                  <dt className="text-muted-foreground">支出</dt>
                  <dd className="text-expense-text tabular-nums">{yen(expense)}</dd>
                </div>
              </dl>
              {yoyRate !== null && (
                <p className="text-muted-foreground tabular-nums md:text-right">
                  {`前年より支出 ${yoyRate > 0 ? "+" : ""}${yoyRate}%`}
                </p>
              )}
            </div>
          </>
        )}
      </div>
      <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
    </Link>
  );
}
