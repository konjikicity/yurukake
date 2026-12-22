import type { CategorySummary } from "@/types";
import { yen } from "@/lib/format";

const CHART_COLORS = Array.from({ length: 8 }, (_, i) => `var(--chart-${i + 1})`);

type Props = {
  data: CategorySummary[];
  title?: string;
};

export default function CategoryPieChart({ data, title }: Props) {
  const total = data.reduce((sum, d) => sum + d.total, 0);
  const max = Math.max(...data.map((d) => d.total), 1);
  const rows = data
    .map((d, index) => ({
      ...d,
      color: d.category_color ?? CHART_COLORS[index % CHART_COLORS.length],
      share: total > 0 ? Math.round((d.total / total) * 100) : 0,
    }))
    .sort((a, b) => b.total - a.total);

  return (
    <div>
      {title && <h2 className="mb-4 text-lg font-bold">{title}</h2>}
      {rows.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">データがありません</p>
      ) : (
        <ul className="space-y-3 text-sm">
          {rows.map((r, index) => (
            <li key={r.category_id ?? `uncategorized-${index}`}>
              <div className="flex items-baseline gap-2">
                <span className="min-w-0 flex-1 truncate">{r.category_name}</span>
                <span className="tabular-nums">{yen(r.total)}</span>
                <span className="w-9 text-right text-xs text-muted-foreground tabular-nums">{r.share}%</span>
              </div>
              <div
                className="mt-1 h-2 min-w-1 rounded-r-full"
                style={{ width: `${(r.total / max) * 100}%`, backgroundColor: r.color }}
                aria-hidden="true"
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
