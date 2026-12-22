import type { MonthlySummary } from "@/types";

export type YearLineMonth = Pick<MonthlySummary, "month" | "income" | "expense" | "balance">;

export type Peg = {
  month: number;
  balance: number;
  position: number;
  drop: number;
  length: number;
  negative: boolean;
  recorded: boolean;
  current: boolean;
  future: boolean;
};

export function sagAt(t: number) {
  return 4 * t * (1 - t);
}

export function layoutYearLine(data: YearLineMonth[], year: number, today: Date): Peg[] {
  const byMonth = new Map(data.map((d) => [d.month, d]));
  const max = Math.max(...data.map((d) => Math.abs(d.balance)), 1);
  const thisIndex = today.getFullYear() * 12 + today.getMonth();

  return Array.from({ length: 12 }, (_, i) => {
    const record = byMonth.get(i + 1);
    const balance = record?.balance ?? 0;
    const position = (i + 0.5) / 12;
    const index = year * 12 + i;

    return {
      month: i + 1,
      balance,
      position,
      drop: sagAt(position),
      length: Math.abs(balance) / max,
      negative: balance < 0,
      recorded: !!record && (record.income > 0 || record.expense > 0),
      current: index === thisIndex,
      future: index > thisIndex,
    };
  });
}
