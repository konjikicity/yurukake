"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import type { MonthlySummary } from "@/types";
import { axisTick, legendText, manYen, tooltipStyle } from "@/lib/chart";

type Props = {
  data: MonthlySummary[];
};

export default function YearChart({ data }: Props) {
  const chartData = data.map((d) => ({
    name: `${d.month}月`,
    income: d.income,
    expense: d.expense,
  }));

  return (
    <div className="h-64 w-full md:h-72">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: 0 }} barGap={2}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
          <XAxis dataKey="name" tickLine={false} axisLine={false} tick={axisTick} interval={0} />
          <YAxis tickLine={false} axisLine={false} tick={axisTick} width={44} tickFormatter={manYen} />
          <Tooltip formatter={(value) => `${Number(value).toLocaleString()}円`} {...tooltipStyle} />
          <Legend iconType="circle" iconSize={10} formatter={legendText} />
          <Bar dataKey="income" name="収入" fill="var(--income)" radius={[6, 6, 0, 0]} maxBarSize={28} />
          <Bar dataKey="expense" name="支出" fill="var(--expense)" radius={[6, 6, 0, 0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
