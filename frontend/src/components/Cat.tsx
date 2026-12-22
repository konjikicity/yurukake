import { cn } from "@/lib/utils";

const INK = "var(--foreground)";
const SKY = "var(--background)";

type Props = { className?: string };

export function CatHead({ x, y, asleep }: { x: number; y: number; asleep?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-21 -4 L-19 -25 Q-18 -28 -15 -26 L-5 -17 H5 L15 -26 Q18 -28 19 -25 L21 -4 Z" fill={INK} />
      <ellipse rx="23" ry="19" fill={INK} />
      {asleep ? (
        <path d="M-14 0 Q-10 4 -6 0 M6 0 Q10 4 14 0" fill="none" stroke={SKY} strokeWidth="2" strokeLinecap="round" />
      ) : (
        <g fill={SKY}>
          <circle cx="-9" cy="-1" r="2.6" />
          <circle cx="9" cy="-1" r="2.6" />
        </g>
      )}
      <path d="M-4 7 Q-2 10 0 7 Q2 10 4 7" fill="none" stroke={SKY} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="0" cy="5" r="2" fill="var(--expense)" />
    </g>
  );
}

export function SittingCat({ className }: Props) {
  return (
    <svg viewBox="82 108 80 92" className={cn("block", className)} aria-hidden="true" data-cat="sitting">
      <path d="M108 194 Q86 196 88 176 Q89 168 96 168" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <path d="M104 198 Q100 146 130 146 Q160 146 157 192 Q157 198 151 198 Z" fill={INK} />
      <CatHead x={130} y={138} />
    </svg>
  );
}

export function SleepingCat({ className }: Props) {
  return (
    <svg viewBox="109 151 134 49" className={cn("block", className)} aria-hidden="true" data-cat="sleeping">
      <path d="M134 198 Q118 158 166 156 Q220 156 218 198 Z" fill={INK} />
      <path d="M212 192 Q238 202 236 184" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <CatHead x={134} y={180} asleep />
    </svg>
  );
}

export function RopeCat({ className, style }: Props & { style?: React.CSSProperties }) {
  return (
    <svg
      viewBox="0 0 120 100"
      className={cn("block -translate-x-[83%] -translate-y-[66%]", className)}
      style={style}
      aria-hidden="true"
      data-cat="rope"
    >
      <path d="M18 69 Q10 30 58 28 Q106 28 106 60 Q106 69 98 69 Z" fill={INK} />
      <path d="M100 60 Q103 74 99 82 Q96 90 101 95" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <CatHead x={34} y={30} asleep />
    </svg>
  );
}
