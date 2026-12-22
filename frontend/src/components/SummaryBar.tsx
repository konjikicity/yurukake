import { yen } from "@/lib/format";
import { cn } from "@/lib/utils";

type Props = {
  income: number;
  expense: number;
  lead?: boolean;
  className?: string;
};

export default function SummaryBar({ income, expense, lead, className }: Props) {
  const balance = income - expense;
  const stats = [
    { label: "収入合計", value: income, text: "text-income-text", main: false },
    { label: "支出合計", value: expense, text: "text-expense-text", main: false },
    { label: "収支", value: balance, text: balance < 0 ? "text-expense-text" : "text-foreground", main: true },
  ];

  return (
    <dl className={cn("flex flex-wrap items-end gap-x-6 gap-y-3 md:gap-x-12", className)}>
      {stats.map((s) => (
        <div key={s.label} className={cn(lead && s.main && "order-first w-full md:w-auto")}>
          <dt className="text-sm text-muted-foreground">{s.label}</dt>
          <dd
            className={cn(
              "font-bold tabular-nums",
              lead && s.main ? "text-5xl leading-tight md:text-6xl" : "text-lg md:text-2xl",
              s.text
            )}
          >
            {yen(s.value)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
