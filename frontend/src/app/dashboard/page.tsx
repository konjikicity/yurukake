"use client";

import { useState } from "react";
import { useSummary } from "@/hooks/use-summary";
import { useCategoryYearlySummary } from "@/hooks/use-category-yearly";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CategoryYearChart from "@/components/CategoryYearChart";
import YearSelector from "@/components/YearSelector";
import CurrentMonthCard from "@/components/CurrentMonthCard";
import MonthCard from "@/components/MonthCard";
import YearChart from "@/components/YearChart";
import AccountBalanceCard from "@/components/AccountBalanceCard";
import SummaryBar from "@/components/SummaryBar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { splitMonths } from "@/lib/calendar";
import { cn } from "@/lib/utils";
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
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:space-y-8 md:p-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{year}年の家計</p>
          <h1 className="text-2xl font-bold text-foreground">ダッシュボード</h1>
        </div>
        <YearSelector year={year} onChange={setYear} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {currentMonthData && (
          <div className="lg:col-span-2">
            <CurrentMonthCard
              year={year}
              month={currentMonthData.month}
              income={currentMonthData.income}
              expense={currentMonthData.expense}
              balance={currentMonthData.balance}
            />
          </div>
        )}
        <AccountBalanceCard className={cn("h-full", !currentMonthData && "lg:col-span-3")} />
      </div>

      <section aria-labelledby="year-total-heading" className="space-y-3">
        <h2 id="year-total-heading" className="text-lg font-bold">
          {year}年の合計
        </h2>
        <SummaryBar income={yearIncome} expense={yearExpense} />
      </section>

      <Card>
        <Tabs defaultValue="balance" className="gap-4">
          <CardHeader className="flex flex-wrap items-center justify-between gap-3">
            <CardTitle className="text-lg font-bold">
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
        <h2 id="months-heading" className="text-lg font-bold">
          月ごとの記録
        </h2>
        {otherMonths.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {otherMonths.map((s) => (
              <MonthCard
                key={s.month}
                year={year}
                month={s.month}
                income={s.income}
                expense={s.expense}
                balance={s.balance}
                prevIncome={s.prev_income}
                prevExpense={s.prev_expense}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-muted/60 px-4 py-6 text-center text-sm text-muted-foreground">
            {currentMonthData ? "今年はまだ今月だけです。" : "この年はまだはじまっていません。"}
          </p>
        )}
      </section>
    </div>
  );
}
