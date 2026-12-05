import { yen } from "@/lib/format";
import { cn } from "@/lib/utils";

type Props = {
  income: number;
  expense: number;
  className?: string;
};

export default function SummaryBar({ income, expense, className }: Props) {
  const balance = income - expense;
  const stats = [
    { label: "収入合計", value: income, dot: "bg-income", text: "text-income-text" },
    { label: "支出合計", value: expense, dot: "bg-expense", text: "text-expense-text" },
    { label: "収支", value: balance, dot: "bg-primary", text: balance < 0 ? "text-expense-text" : "text-primary-text" },
  ];

  return (
    <dl
      className={cn(
        "grid grid-cols-3 divide-x divide-border rounded-xl bg-card py-3 ring-1 ring-foreground/10 md:py-4",
        className
      )}
    >
      {stats.map((s) => (
        <div key={s.label} className="min-w-0 px-2 text-center md:px-4">
          <dt className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground md:text-sm">
            <span className={cn("size-2 shrink-0 rounded-full", s.dot)} aria-hidden="true" />
            {s.label}
          </dt>
          <dd className={cn("mt-1 text-base font-bold tabular-nums md:text-2xl", s.text)}>{yen(s.value)}</dd>
        </div>
      ))}
    </dl>
  );
}
