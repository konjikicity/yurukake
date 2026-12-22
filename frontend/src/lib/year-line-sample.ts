import type { YearLineMonth } from "@/lib/year-line";

const FLOWS = [
  [280000, 168000],
  [280000, 154000],
  [298000, 141000],
  [280000, 196000],
  [280000, 318000],
  [420000, 184000],
  [280000, 172000],
  [280000, 326000],
  [316000, 158000],
  [280000, 176000],
  [280000, 149000],
  [460000, 205000],
];

export const SAMPLE_YEAR = 2026;
export const SAMPLE_TODAY = new Date(2026, 11, 1);
export const SAMPLE_MONTHS: YearLineMonth[] = FLOWS.map(([income, expense], i) => ({
  month: i + 1,
  income,
  expense,
  balance: income - expense,
}));
