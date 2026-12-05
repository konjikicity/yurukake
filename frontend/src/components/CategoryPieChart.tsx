"use client";

import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import type { CategorySummary } from "@/types";
import { yen } from "@/lib/format";
import { tooltipStyle } from "@/lib/chart";

const CHART_COLORS = Array.from({ length: 8 }, (_, i) => `var(--chart-${i + 1})`);

type Props = {
  data: CategorySummary[];
  title?: string;
};

export default function CategoryPieChart({ data, title }: Props) {
  if (data.length === 0) {
    return (
      <div>
        {title && <h3 className="mb-4 text-base font-bold">{title}</h3>}
        <p className="py-8 text-center text-muted-foreground">データがありません</p>
      </div>
    );
  }

  const total = data.reduce((sum, d) => sum + d.total, 0);
  const rows = data
    .map((d, index) => ({
      ...d,
      color: d.category_color ?? CHART_COLORS[index % CHART_COLORS.length],
      share: total > 0 ? Math.round((d.total / total) * 100) : 0,
    }))
    .sort((a, b) => b.total - a.total);

  return (
    <div>
      {title && <h3 className="mb-3 text-base font-bold">{title}</h3>}
      {rows.length === 1 ? (
        <p className="text-2xl font-bold tabular-nums">{yen(total)}</p>
      ) : (
        <div className="relative mx-auto aspect-square w-full max-w-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={rows}
                dataKey="total"
                nameKey="category_name"
                cx="50%"
                cy="50%"
                innerRadius="62%"
                outerRadius="95%"
                paddingAngle={2}
                stroke="var(--card)"
                strokeWidth={2}
              >
                {rows.map((entry, index) => (
                  <Cell key={entry.category_id ?? `uncategorized-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${Number(value).toLocaleString()}円`} {...tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs text-muted-foreground">合計</span>
            <span className="text-lg font-bold tabular-nums">{yen(total)}</span>
          </div>
        </div>
      )}
      <ul className="mt-4 space-y-1.5 text-sm">
        {rows.map((r, index) => (
          <li key={r.category_id ?? `uncategorized-${index}`} className="flex items-center gap-2">
            <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: r.color }} aria-hidden="true" />
            <span className="min-w-0 flex-1 truncate">{r.category_name}</span>
            <span className="tabular-nums">{yen(r.total)}</span>
            <span className="w-10 text-right text-xs text-muted-foreground tabular-nums">{r.share}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
