import Link from "next/link";
import { RopeCat } from "@/components/Cat";
import { layoutYearLine, sagAt, type Peg, type YearLineMonth } from "@/lib/year-line";
import { manYen } from "@/lib/chart";
import { yen } from "@/lib/format";
import { cn } from "@/lib/utils";

type Props = {
  year: number;
  data: YearLineMonth[];
  today?: Date;
  sample?: boolean;
  compact?: boolean;
  className?: string;
};

const CAT_POSITION = 8 / 12;

const shortYen = (value: number) => (value < 0 ? `-${manYen(-value)}` : manYen(value));

function Tag({ peg, compact }: { peg: Peg; compact?: boolean }) {
  return (
    <>
      <span
        className={cn(
          "relative z-10 flex h-7 w-6 items-center justify-center rounded-md text-xs font-bold tabular-nums md:h-8 md:w-9 md:text-sm",
          compact && "md:h-7 md:w-7 md:text-xs",
          peg.current && "bg-foreground text-background",
          !peg.current && peg.recorded && "bg-card text-foreground",
          !peg.current && !peg.recorded && "bg-muted text-muted-foreground"
        )}
      >
        {peg.month}
      </span>
      {peg.recorded && (
        <span
          className={cn("-mt-1 min-h-1.5 w-full rounded-b-lg", peg.negative ? "bg-expense" : "bg-income")}
          style={{ height: `calc(var(--cloth) * ${peg.length} + 0.25rem)` }}
        />
      )}
      {peg.recorded && !compact && (
        <span
          className={cn(
            "mt-2 hidden text-sm whitespace-nowrap tabular-nums md:block",
            peg.negative ? "font-bold text-expense-text" : "text-foreground"
          )}
        >
          {shortYen(peg.balance)}
        </span>
      )}
    </>
  );
}

const TAG_CLASS = "yl-sway flex w-full origin-top flex-col items-center rounded-lg";

export default function YearLine({ year, data, today = new Date(), sample, compact, className }: Props) {
  const pegs = layoutYearLine(data, year, today);

  return (
    <div
      className={cn(
        "relative [--cloth:7rem] [--sag:1.75rem]",
        compact ? "h-52" : "h-48 md:h-80 md:[--cloth:11rem] md:[--sag:3.5rem]",
        className
      )}
      {...(sample ? { role: "img", "aria-label": "12か月の収支をひもに掛けた見本" } : {})}
    >
      <svg
        viewBox="0 0 100 1"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-3 h-(--sag) w-full overflow-visible"
        aria-hidden="true"
      >
        <path
          d="M0 0 Q50 2 100 0"
          fill="none"
          stroke="var(--foreground)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {sample && (
        <RopeCat
          className={cn("absolute w-18", !compact && "md:w-28")}
          style={{ left: `${CAT_POSITION * 100}%`, top: `calc(0.75rem + var(--sag) * ${sagAt(CAT_POSITION)})` }}
        />
      )}
      <ol className="absolute inset-0" aria-hidden={sample || undefined}>
        {pegs.map((peg) => {
          const linked = !sample && (peg.recorded || !peg.future);
          return (
            <li
              key={peg.month}
              className="absolute w-[6.6%] max-w-14 -translate-x-1/2"
              style={{ left: `${peg.position * 100}%`, top: `calc(var(--sag) * ${peg.drop})` }}
            >
              {linked ? (
                <Link
                  href={`/dashboard/${year}/${peg.month}`}
                  aria-label={`${peg.month}月 ${peg.recorded ? `収支 ${yen(peg.balance)}` : "記録なし"}`}
                  aria-current={peg.current ? "date" : undefined}
                  className={cn(
                    TAG_CLASS,
                    "outline-none hover:opacity-80 focus-visible:ring-3 focus-visible:ring-ring"
                  )}
                  style={{ animationDelay: `${peg.month * 40}ms` }}
                >
                  <Tag peg={peg} compact={compact} />
                </Link>
              ) : (
                <div className={TAG_CLASS} style={{ animationDelay: `${peg.month * 40}ms` }}>
                  <Tag peg={peg} compact={compact} />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
