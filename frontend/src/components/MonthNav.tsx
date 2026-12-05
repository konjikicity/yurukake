import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { adjacentMonth } from "@/lib/calendar";

type Props = {
  year: number;
  month: number;
};

const ARROW =
  "inline-flex size-11 items-center justify-center rounded-full border border-border bg-card text-primary-text outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50";

export default function MonthNav({ year, month }: Props) {
  const prev = adjacentMonth(year, month, -1);
  const next = adjacentMonth(year, month, 1);

  return (
    <div className="flex items-center gap-3">
      <Link href={`/dashboard/${prev.year}/${prev.month}`} aria-label="前の月" className={ARROW}>
        <ChevronLeft className="size-5" aria-hidden="true" />
      </Link>
      <h1 className="min-w-36 text-center text-2xl font-bold text-foreground tabular-nums md:text-3xl">
        {year}年{month}月
      </h1>
      <Link href={`/dashboard/${next.year}/${next.month}`} aria-label="次の月" className={ARROW}>
        <ChevronRight className="size-5" aria-hidden="true" />
      </Link>
    </div>
  );
}
