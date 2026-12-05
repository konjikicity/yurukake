import type { ReactNode } from "react";

export const axisTick = { fill: "var(--muted-foreground)", fontSize: 11 };

export const tooltipStyle = {
  contentStyle: {
    background: "var(--popover)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    color: "var(--popover-foreground)",
    fontSize: 13,
  },
  itemStyle: { color: "var(--popover-foreground)" },
  labelStyle: { color: "var(--muted-foreground)" },
  cursor: { fill: "var(--muted)", opacity: 0.6 },
};

export const legendText = (label: ReactNode) => <span className="text-foreground">{label}</span>;

export const manYen = (v: number) => (v >= 10000 ? `${Math.round(v / 10000)}万` : String(v));
