"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import type { CategorySeries, CategoryYearlySummary } from "@/types";
import { axisTick, legendText, manYen, tooltipStyle } from "@/lib/chart";

type Props = {
  data: CategoryYearlySummary | undefined;
  isLoading?: boolean;
};

const fallbackColor = (index: number) => `var(--chart-${(index % 8) + 1})`;

function axes(series: CategorySeries[]) {
  return (
    <>
      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
      <XAxis dataKey="month" tickFormatter={(m) => `${m}月`} tickLine={false} axisLine={false} tick={axisTick} interval={0} />
      <YAxis tickLine={false} axisLine={false} tick={axisTick} width={44} tickFormatter={manYen} />
      <Tooltip
        formatter={(value, name) => [`${Number(value).toLocaleString()}円`, series.find((s) => s.key === name)?.name ?? name]}
        labelFormatter={(m) => `${m}月`}
        {...tooltipStyle}
      />
      <Legend
        iconType="circle"
        iconSize={10}
        formatter={(key) => legendText(series.find((s) => s.key === key)?.name ?? key)}
      />
    </>
  );
}

export default function CategoryYearChart({ data, isLoading }: Props) {
  if (isLoading) {
    return <Skeleton className="h-64 w-full rounded-xl md:h-72" />;
  }

  const series = data?.series ?? [];

  if (series.length === 0) {
    return <p className="text-muted-foreground text-center py-8">データがありません</p>;
  }

  return (
    <Tabs defaultValue="stacked">
      <TabsList className="self-end">
        <TabsTrigger value="stacked">積み上げ</TabsTrigger>
        <TabsTrigger value="line">折れ線</TabsTrigger>
      </TabsList>

      <TabsContent value="stacked">
        <div className="h-64 w-full md:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data?.data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
              {axes(series)}
              {series.map((s, i) => (
                <Bar
                  key={s.key}
                  dataKey={s.key}
                  name={s.key}
                  stackId="a"
                  fill={s.color ?? fallbackColor(i)}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </TabsContent>

      <TabsContent value="line">
        <div className="h-64 w-full md:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data?.data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
              {axes(series)}
              {series.map((s, i) => (
                <Line
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.key}
                  stroke={s.color ?? fallbackColor(i)}
                  strokeWidth={2}
                  dot={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </TabsContent>
    </Tabs>
  );
}
