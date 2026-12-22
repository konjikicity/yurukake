"use client";

import { useEffect, useState } from "react";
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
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

const scrollToSection = (event: React.MouseEvent, id: string) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const section = document.getElementById(id);
  if (!section) return;
  event.preventDefault();
  if (window.location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`);
  section.focus({ preventScroll: true });
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
};

type SectionProps = {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
};

function Section({ id, title, description, children }: SectionProps) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-heading`} className="scroll-mt-20 outline-none space-y-4 px-4 py-6 md:px-6 md:py-8">
      <div className="space-y-1">
        <h2 id={`${id}-heading`} className="text-xl font-bold">
          {title}
        </h2>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      {children}
    </section>
  );
}

export default function MyPage() {
  const router = useRouter();
  const [importOpen, setImportOpen] = useState(false);
  const [leaveOpen, setLeaveOpen] = useState(false);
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

  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: "start" });
  }, []);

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
    <div className="mx-auto max-w-6xl p-4 md:p-8">
      <h1 className="mb-6 text-3xl font-bold md:text-4xl">マイページ</h1>
      <div className="grid gap-6 lg:grid-cols-[200px_minmax(0,1fr)] lg:items-start">
        <nav aria-label="マイページの項目" className="-mx-4 overflow-x-auto px-4 lg:sticky lg:top-24 lg:mx-0 lg:px-0">
          <ul className="flex gap-2 lg:flex-col lg:gap-1">
            {SECTIONS.map(({ id, label, icon: Icon }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(event) => scrollToSection(event, id)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-card px-4 text-sm whitespace-nowrap text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 lg:flex lg:rounded-lg lg:bg-transparent lg:px-3 lg:hover:bg-muted"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 divide-y divide-border rounded-xl bg-card">
          <Section id="account" title="アカウント">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-muted text-2xl font-bold">
                  {user?.name?.charAt(0) ?? "?"}
                </div>
                <div className="min-w-0">
                  <p className="text-lg font-bold text-foreground">{user?.name ?? "---"}</p>
                  <p className="text-sm break-all text-muted-foreground">{user?.is_guest ? "お試し中" : (user?.email ?? "---")}</p>
                </div>
              </div>
              <Button variant="outline" className="h-11 rounded-full px-5" onClick={() => (user?.is_guest ? setLeaveOpen(true) : handleLogout())}>
                <LogOut className="size-4" aria-hidden="true" />
                {user?.is_guest ? "ゲスト利用を終える" : "ログアウト"}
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
              <SummaryBar income={totalIncome} expense={totalExpense} />
              <p className="text-sm text-muted-foreground">
                月平均支出 <span className="font-bold text-foreground tabular-nums">{yen(avgExpense)}</span>
              </p>
            </div>
          </Section>
        </div>
      </div>

      <Dialog open={leaveOpen} onOpenChange={setLeaveOpen}>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle className="text-lg font-bold">ゲスト利用を終えますか？</DialogTitle>
            <DialogDescription>ゲストで入れた記録はすべて消え、元に戻せません。</DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <Button variant="outline" className="h-11 rounded-full px-5" onClick={() => setLeaveOpen(false)}>
              続ける
            </Button>
            <Button variant="destructive" className="h-11 rounded-full px-5 font-bold" onClick={handleLogout}>
              記録を消して終える
            </Button>
          </div>
        </DialogContent>
      </Dialog>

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
