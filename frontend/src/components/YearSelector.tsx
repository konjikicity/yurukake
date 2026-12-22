"use client";

import { ChevronDown } from "lucide-react";

type Props = {
  year: number;
  onChange: (year: number) => void;
};

export default function YearSelector({ year, onChange }: Props) {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);

  return (
    <div className="relative">
      <select
        aria-label="表示する年"
        value={year}
        onChange={(e) => onChange(Number(e.target.value))}
        className="min-h-11 appearance-none rounded-full bg-card pr-10 pl-5 text-base font-bold tabular-nums outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {years.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2" aria-hidden="true" />
    </div>
  );
}
