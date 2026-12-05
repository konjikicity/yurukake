import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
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

function YoyBadge({ rate }: { rate: number }) {
  const Icon = rate > 0 ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium tabular-nums",
        rate > 0 && "bg-expense/15 text-expense-text",
        rate < 0 && "bg-income/15 text-income-text",
        rate === 0 && "bg-muted text-muted-foreground"
      )}
    >
      <span className="sr-only">支出の前年同月比</span>
      {rate !== 0 && <Icon className="size-3" />}
      <span>{`${rate > 0 ? "+" : ""}${rate}%`}</span>
    </span>
  );
}

function FlowBars({ income, expense }: { income: number; expense: number }) {
  const max = Math.max(income, expense, 1);
  return (
    <div className="space-y-1" aria-hidden="true">
      <div className="h-1.5 rounded-full bg-muted">
        <div className="h-full rounded-full bg-income" style={{ width: `${(income / max) * 100}%` }} />
      </div>
      <div className="h-1.5 rounded-full bg-muted">
        <div className="h-full rounded-full bg-expense" style={{ width: `${(expense / max) * 100}%` }} />
      </div>
    </div>
  );
}

export default function MonthCard({ year, month, income, expense, balance, prevExpense }: Props) {
  const yoyRate =
    prevExpense !== undefined && prevExpense > 0
      ? Math.round(((expense - prevExpense) / prevExpense) * 100)
      : null;
  const isEmpty = income === 0 && expense === 0;

  return (
    <Link
      href={`/dashboard/${year}/${month}`}
      className="group block h-full rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <Card
        size="sm"
        className="h-full transition-all group-hover:-translate-y-0.5 group-hover:shadow-md group-hover:ring-primary/50"
      >
        <CardContent className="flex h-full flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-base font-bold">{month}月</span>
            {!isEmpty && yoyRate !== null && <YoyBadge rate={yoyRate} />}
          </div>
          {isEmpty ? (
            <p className="flex flex-1 items-center text-sm text-muted-foreground">記録なし</p>
          ) : (
            <>
              <p className={cn("text-xl font-bold tabular-nums", balance < 0 ? "text-expense-text" : "text-foreground")}>
                {yen(balance)}
              </p>
              <FlowBars income={income} expense={expense} />
              <dl className="grid grid-cols-2 gap-x-2 text-xs">
                <div>
                  <dt className="text-muted-foreground">収入</dt>
                  <dd className="font-medium text-income-text tabular-nums">{yen(income)}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">支出</dt>
                  <dd className="font-medium text-expense-text tabular-nums">{yen(expense)}</dd>
                </div>
              </dl>
            </>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
