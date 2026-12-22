"use client";

import { use } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useIncomeItems, useExpenseItems } from "@/hooks/use-items";
import { useCategorySummary } from "@/hooks/use-categories";
import IncomeSection from "@/components/IncomeSection";
import ExpenseSection from "@/components/ExpenseSection";
import SummaryBar from "@/components/SummaryBar";
import ApplyTemplatesButton from "@/components/ApplyTemplatesButton";
import CategoryPieChart from "@/components/CategoryPieChart";
import AccountBalanceCard from "@/components/AccountBalanceCard";
import MonthNav from "@/components/MonthNav";
import { runMutation } from "@/lib/mutate";
import api from "@/lib/api";

type Props = {
  params: Promise<{ year: string; month: string }>;
};

export default function MonthDetailPage({ params }: Props) {
  const { year: yearStr, month: monthStr } = use(params);
  const year = Number(yearStr);
  const month = Number(monthStr);
  const { data: incomeItems } = useIncomeItems(year, month);
  const { data: expenseItems, mutate: mutateExpense } = useExpenseItems(year, month);
  const { data: expenseSummary } = useCategorySummary(year, month, "expense");
  const { data: incomeSummary } = useCategorySummary(year, month, "income");
  const totalIncome = incomeItems?.reduce((sum, i) => sum + i.amount, 0) ?? 0;
  const totalExpense = expenseItems?.reduce((sum, i) => sum + i.amount, 0) ?? 0;

  const handleApplyTemplates = () =>
    runMutation(() => api.post("/api/expense-templates/apply", { year, month }), {
      success: "固定費を登録しました",
      error: "固定費を登録できませんでした",
      onDone: mutateExpense,
    });

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-4 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Link
            href="/dashboard"
            className="-ml-1 inline-flex min-h-11 items-center gap-0.5 rounded-lg pr-2 text-sm text-primary-text outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            ダッシュボードへ戻る
          </Link>
          <MonthNav year={year} month={month} />
        </div>
        <ApplyTemplatesButton onApply={handleApplyTemplates} />
      </div>

      <SummaryBar income={totalIncome} expense={totalExpense} lead />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <div className="space-y-6">
          <IncomeSection year={year} month={month} />
          <ExpenseSection year={year} month={month} />
        </div>
        <aside className="space-y-8">
          {expenseSummary && expenseSummary.length > 0 && (
            <Card>
              <CardContent>
                <CategoryPieChart data={expenseSummary} title="支出カテゴリー" />
              </CardContent>
            </Card>
          )}
          {incomeSummary && incomeSummary.length > 1 && (
            <Card>
              <CardContent>
                <CategoryPieChart data={incomeSummary} title="収入カテゴリー" />
              </CardContent>
            </Card>
          )}
          <AccountBalanceCard />
        </aside>
      </div>
    </div>
  );
}
