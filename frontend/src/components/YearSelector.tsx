"use client";

type Props = {
  year: number;
  onChange: (year: number) => void;
};

export default function YearSelector({ year, onChange }: Props) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);

  return (
    <select
      aria-label="表示する年"
      value={year}
      onChange={(e) => onChange(Number(e.target.value))}
      className="min-h-11 rounded-full border border-border bg-card px-4 text-base font-bold tabular-nums outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {years.map((y) => (
        <option key={y} value={y}>
          {y}
        </option>
      ))}
    </select>
  );
}
