"use client";

import { useState } from "react";
import { useSummary } from "@/hooks/use-summary";
import { useCategoryYearlySummary } from "@/hooks/use-category-yearly";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CategoryYearChart from "@/components/CategoryYearChart";
import YearSelector from "@/components/YearSelector";
import CurrentMonthCard from "@/components/CurrentMonthCard";
import MonthCard from "@/components/MonthCard";
import YearLine from "@/components/YearLine";
import YearChart from "@/components/YearChart";
import AccountBalanceCard from "@/components/AccountBalanceCard";
import SummaryBar from "@/components/SummaryBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { splitMonths } from "@/lib/calendar";
import DashboardLoading from "./loading";

export default function DashboardPage() {
  const [year, setYear] = useState(new Date().getFullYear());
  const { data: summary, isLoading } = useSummary(year);
  const { data: expenseYearly, isLoading: expenseLoading } = useCategoryYearlySummary(year, "expense");
  const { data: incomeYearly, isLoading: incomeLoading } = useCategoryYearlySummary(year, "income");

  if (isLoading) {
    return <DashboardLoading />;
  }

  const today = new Date();
  const { current: currentMonthData, others: otherMonths } = splitMonths(summary, year, today);

  const yearIncome = (summary ?? []).reduce((sum, s) => sum + s.income, 0);
  const yearExpense = (summary ?? []).reduce((sum, s) => sum + s.expense, 0);

  return (
    <div className="mx-auto max-w-6xl space-y-10 p-4 md:space-y-14 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-xl font-bold">{year}年の家計</h1>
        <YearSelector year={year} onChange={setYear} />
      </div>

      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        {currentMonthData && (
          <CurrentMonthCard
            year={year}
            month={currentMonthData.month}
            income={currentMonthData.income}
            expense={currentMonthData.expense}
            balance={currentMonthData.balance}
          />
        )}
        <AccountBalanceCard className="md:max-w-xs" />
      </div>

      <section aria-label={`${year}年の月ごとの収支`} data-tour="year-line" className="-mx-4 md:mx-0">
        <YearLine key={year} year={year} data={summary ?? []} today={today} />
      </section>

      <section aria-labelledby="year-total-heading" className="space-y-3">
        <h2 id="year-total-heading" className="text-xl font-bold">
          {year}年の合計
        </h2>
        <SummaryBar income={yearIncome} expense={yearExpense} />
      </section>

      <Card>
        <Tabs defaultValue="balance" className="gap-4">
          <CardHeader className="flex flex-wrap items-center justify-between gap-3">
            <CardTitle className="text-xl font-bold">
              <h2>年間推移</h2>
            </CardTitle>
            <TabsList>
              <TabsTrigger value="balance">収支</TabsTrigger>
              <TabsTrigger value="expense">支出カテゴリー</TabsTrigger>
              <TabsTrigger value="income">収入カテゴリー</TabsTrigger>
            </TabsList>
          </CardHeader>
          <CardContent>
            <TabsContent value="balance">{summary && <YearChart data={summary} />}</TabsContent>
            <TabsContent value="expense">
              <CategoryYearChart data={expenseYearly} isLoading={expenseLoading} />
            </TabsContent>
            <TabsContent value="income">
              <CategoryYearChart data={incomeYearly} isLoading={incomeLoading} />
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>

      <section aria-labelledby="months-heading" className="space-y-3">
        <h2 id="months-heading" className="text-xl font-bold">
          月ごとの記録
        </h2>
        {otherMonths.length > 0 ? (
          <ul className="divide-y divide-border overflow-hidden rounded-xl bg-card">
            {otherMonths.map((s) => (
              <li key={s.month}>
                <MonthCard
                  year={year}
                  month={s.month}
                  income={s.income}
                  expense={s.expense}
                  balance={s.balance}
                  prevIncome={s.prev_income}
                  prevExpense={s.prev_expense}
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground">
            {currentMonthData ? "今年はまだ今月だけです。" : "この年はまだはじまっていません。"}
          </p>
        )}
      </section>
    </div>
  );
}
