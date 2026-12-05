"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { mutate as globalMutate } from "swr";
import { CalendarClock, ChartColumn, Database, Landmark, LogOut, Tags, Upload, UserRound } from "lucide-react";
import { useUser } from "@/hooks/use-user";
import { useExpenseTemplates } from "@/hooks/use-templates";
import { useCategories } from "@/hooks/use-categories";
import { useSummary } from "@/hooks/use-summary";
import { logout } from "@/lib/auth";
import { runMutation } from "@/lib/mutate";
import api from "@/lib/api";
import TemplateList from "@/components/TemplateList";
import CategoryManager from "@/components/CategoryManager";
import AccountBalanceSettings from "@/components/AccountBalanceSettings";
import DataExportButton from "@/components/DataExportButton";
import DataImportDialog from "@/components/DataImportDialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import SummaryBar from "@/components/SummaryBar";
import { yen } from "@/lib/format";

const SECTIONS = [
  { id: "account", label: "アカウント", icon: UserRound },
  { id: "balance", label: "口座残高", icon: Landmark },
  { id: "templates", label: "固定費", icon: CalendarClock },
  { id: "categories", label: "カテゴリー", icon: Tags },
  { id: "data", label: "データ", icon: Database },
  { id: "summary", label: "今年のまとめ", icon: ChartColumn },
];

type SectionProps = {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
};

function Section({ id, title, description, children }: SectionProps) {
  return (
    <Card id={id} className="scroll-mt-24">
      <CardHeader>
        <CardTitle className="text-lg font-bold">
          <h2>{title}</h2>
        </CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export default function MyPage() {
  const router = useRouter();
  const [importOpen, setImportOpen] = useState(false);
  const { data: user } = useUser();
  const { data: templates, mutate } = useExpenseTemplates();
  const { data: incomeCategories, mutate: mutateIncCat } = useCategories("income");
  const { data: expenseCategories, mutate: mutateExpCat } = useCategories("expense");
  const currentYear = new Date().getFullYear();
  const { data: summary } = useSummary(currentYear);

  const totalIncome = summary?.reduce((s, m) => s + m.income, 0) ?? 0;
  const totalExpense = summary?.reduce((s, m) => s + m.expense, 0) ?? 0;
  const monthsWithData = summary?.filter((m) => m.income > 0 || m.expense > 0).length ?? 0;
  const avgExpense = monthsWithData > 0 ? Math.round(totalExpense / monthsWithData) : 0;

  const mutateCategories = () => {
    mutateIncCat();
    mutateExpCat();
  };

  const handleAdd = (name: string, amount: number, categoryId?: number) =>
    runMutation(
      () => api.post("/api/expense-templates", { name, amount, category_id: categoryId ?? null }),
      { error: "固定費を追加できませんでした", onDone: mutate }
    );

  const handleDelete = (id: number) =>
    runMutation(() => api.delete(`/api/expense-templates/${id}`), {
      error: "固定費を削除できませんでした",
      onDone: mutate,
    });

  const handleUpdate = (id: number, name: string, amount: number) =>
    runMutation(() => api.put(`/api/expense-templates/${id}`, { name, amount }), {
      error: "固定費を更新できませんでした",
      onDone: mutate,
    });

  const handleAddIncomeCategory = (name: string, color: string) =>
    runMutation(() => api.post("/api/categories", { type: "income", name, color }), {
      error: "カテゴリーを追加できませんでした",
      onDone: mutateIncCat,
    });

  const handleAddExpenseCategory = (name: string, color: string) =>
    runMutation(() => api.post("/api/categories", { type: "expense", name, color }), {
      error: "カテゴリーを追加できませんでした",
      onDone: mutateExpCat,
    });

  const handleDeleteCategory = (id: number) =>
    runMutation(() => api.delete(`/api/categories/${id}`), {
      error: "カテゴリーを削除できませんでした",
      onDone: mutateCategories,
    });

  const handleUpdateCategory = (id: number, name: string, color: string) =>
    runMutation(() => api.put(`/api/categories/${id}`, { name, color }), {
      error: "カテゴリーを更新できませんでした",
      onDone: mutateCategories,
    });

  const handleLogout = () =>
    runMutation(() => logout(), {
      error: "ログアウトできませんでした",
      onDone: () => router.push("/login"),
    });

  return (
    <div className="mx-auto max-w-5xl p-4 md:p-8">
      <h1 className="mb-6 text-2xl font-bold">マイページ</h1>
      <div className="grid gap-6 lg:grid-cols-[200px_minmax(0,1fr)] lg:items-start">
        <nav aria-label="マイページの項目" className="-mx-4 overflow-x-auto px-4 lg:sticky lg:top-24 lg:mx-0 lg:px-0">
          <ul className="flex gap-2 lg:flex-col lg:gap-1">
            {SECTIONS.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm whitespace-nowrap text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 lg:flex lg:rounded-lg lg:border-0 lg:bg-transparent lg:px-3 lg:hover:bg-muted"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-6">
          <Section id="account" title="アカウント">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary/15 text-2xl font-bold text-primary-text">
                  {user?.name?.charAt(0) ?? "?"}
                </div>
                <div className="min-w-0">
                  <p className="text-lg font-bold text-foreground">{user?.name ?? "---"}</p>
                  <p className="text-sm break-all text-muted-foreground">{user?.email ?? "---"}</p>
                </div>
              </div>
              <Button variant="outline" className="h-11 rounded-full px-5" onClick={handleLogout}>
                <LogOut className="size-4" aria-hidden="true" />
                ログアウト
              </Button>
            </div>
          </Section>

          <Section
            id="balance"
            title="口座残高"
            description="いま口座にいくらあるかを入れておくと、ダッシュボードで確認できます。"
          >
            <AccountBalanceSettings />
          </Section>

          <Section
            id="templates"
            title="固定費"
            description="毎月の固定費を登録しておくと、月の詳細画面から一括で追加できます。"
          >
            <TemplateList
              templates={templates ?? []}
              categories={expenseCategories ?? []}
              onAdd={handleAdd}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
            />
          </Section>

          <Section id="categories" title="カテゴリー" description="明細をまとめる分類です。色はグラフにも使われます。">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-sm font-bold text-income-text">
                  <span className="size-2 rounded-full bg-income" aria-hidden="true" />
                  収入カテゴリー
                </h3>
                <CategoryManager
                  categories={incomeCategories ?? []}
                  type="income"
                  onAdd={handleAddIncomeCategory}
                  onDelete={handleDeleteCategory}
                  onUpdate={handleUpdateCategory}
                />
              </div>
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-sm font-bold text-expense-text">
                  <span className="size-2 rounded-full bg-expense" aria-hidden="true" />
                  支出カテゴリー
                </h3>
                <CategoryManager
                  categories={expenseCategories ?? []}
                  type="expense"
                  onAdd={handleAddExpenseCategory}
                  onDelete={handleDeleteCategory}
                  onUpdate={handleUpdateCategory}
                />
              </div>
            </div>
          </Section>

          <Section id="data" title="データ" description="CSVで持ち出したり、他のアプリからまとめて取り込めます。">
            <div className="flex flex-wrap gap-3">
              <DataExportButton year={currentYear} />
              <Button variant="outline" className="h-11 rounded-full px-5" onClick={() => setImportOpen(true)}>
                <Upload className="size-4" />
                CSVを取り込む
              </Button>
            </div>
          </Section>

          <Section id="summary" title={`${currentYear}年のまとめ`}>
            <div className="space-y-3">
              <SummaryBar income={totalIncome} expense={totalExpense} className="ring-0 bg-muted/60" />
              <p className="text-sm text-muted-foreground">
                月平均支出 <span className="font-bold text-foreground tabular-nums">{yen(avgExpense)}</span>
              </p>
            </div>
          </Section>
        </div>
      </div>

      <DataImportDialog
        open={importOpen}
        onOpenChange={setImportOpen}
        onImported={() => {
          mutate();
          mutateCategories();
          globalMutate((key) => typeof key === "string" && key.startsWith("/api/"));
        }}
      />
    </div>
  );
}
