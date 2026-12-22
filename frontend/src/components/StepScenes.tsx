import type { ReactNode } from "react";

const INK = "var(--foreground)";
const SKY = "var(--background)";
const CLOTH = "var(--card)";

const lineY = (x: number) => 34 + 4 * 16 * (x / 320) * (1 - x / 320);

function Scene({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 320 220" className="block w-full" aria-hidden="true">
      <path d="M0 188 Q80 178 160 186 T320 188 V220 H0 Z" fill="var(--muted)" />
      <rect x="-4" y="22" width="8" height="172" rx="4" fill={INK} />
      <rect x="316" y="22" width="8" height="172" rx="4" fill={INK} />
      <path d="M0 34 Q160 66 320 34" fill="none" stroke={INK} strokeWidth="2" />
      {children}
    </svg>
  );
}

function Peg({ x }: { x: number }) {
  return <rect x={x - 3} y={lineY(x) - 6} width="6" height="15" rx="2" fill="var(--chart-4)" />;
}

function Cloth({ x, width, height, fill, children }: { x: number; width: number; height: number; fill: string; children?: ReactNode }) {
  const top = lineY(x + width / 2);
  const bottom = top + height;
  return (
    <g>
      <path
        d={`M${x} ${lineY(x)} L${x + width} ${lineY(x + width)} V${bottom - 4} Q${x + width * 0.75} ${bottom + 5} ${x + width / 2} ${bottom} T${x} ${bottom - 2} Z`}
        fill={fill}
      />
      {children}
      <Peg x={x + 7} />
      <Peg x={x + width - 7} />
    </g>
  );
}

function CatHead({ x, y, asleep }: { x: number; y: number; asleep?: boolean }) {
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

export function StartScene() {
  return (
    <Scene>
      <Cloth x={52} width={92} height={62} fill="var(--chart-1)">
        <path d="M66 60 L98 86 L130 62" fill="none" stroke="var(--primary-foreground)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </Cloth>
      <path d="M108 194 Q86 196 88 176 Q89 168 96 168" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <path d="M104 198 Q100 146 130 146 Q160 146 156 198 Z" fill={INK} />
      <CatHead x={130} y={138} />
      <path d="M196 162 Q198 142 216 148 Q226 134 242 146 Q262 140 264 162 Z" fill="var(--income)" />
      <path d="M222 162 Q226 144 244 150 Q258 150 258 162 Z" fill="var(--expense)" />
      <path d="M188 160 H272 L264 194 Q263 199 258 199 H202 Q197 199 196 194 Z" fill="var(--chart-4)" />
      <path d="M194 172 H267 M197 184 H264" stroke={CLOTH} strokeWidth="3" strokeLinecap="round" />
    </Scene>
  );
}

export function RecordScene() {
  return (
    <Scene>
      <Cloth x={36} width={58} height={58} fill="var(--income)" />
      <Cloth x={128} width={96} height={64} fill="var(--expense)">
        <text x="169" y="89" textAnchor="middle" fontSize="20" fontWeight="700" fill="var(--expense-foreground)">
          1,200円
        </text>
      </Cloth>
      <path d="M262 196 Q286 194 280 172 Q278 164 286 160" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <path d="M216 198 Q212 132 240 130 Q268 132 266 198 Z" fill={INK} />
      <path d="M228 146 Q212 124 218 66" fill="none" stroke={INK} strokeWidth="12" strokeLinecap="round" />
      <CatHead x={243} y={120} />
      <path d="M94 168 Q96 154 110 158 Q124 148 136 168 Z" fill="var(--income)" />
      <path d="M82 166 H148 L142 194 Q141 199 136 199 H94 Q89 199 88 194 Z" fill="var(--chart-4)" />
      <path d="M88 177 H143 M90 188 H141" stroke={CLOTH} strokeWidth="3" strokeLinecap="round" />
    </Scene>
  );
}

export function YearScene() {
  return (
    <Scene>
      <Cloth x={22} width={38} height={54} fill="var(--income)" />
      <Cloth x={70} width={38} height={76} fill="var(--income)" />
      <Cloth x={118} width={38} height={32} fill="var(--expense)" />
      <Cloth x={166} width={38} height={60} fill="var(--income)" />
      <Cloth x={214} width={38} height={44} fill="var(--income)" />
      <Cloth x={262} width={38} height={92} fill="var(--income)" />
      <path d="M134 198 Q118 158 166 156 Q220 156 218 198 Z" fill={INK} />
      <path d="M212 192 Q238 202 236 184" fill="none" stroke={INK} strokeWidth="8" strokeLinecap="round" />
      <CatHead x={134} y={180} asleep />
    </Scene>
  );
}
