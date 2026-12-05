"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChartColumn, Frown, PenLine, Smile, Sparkles, UserPlus } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PRIMARY_CTA = cn(
  buttonVariants({ size: "lg" }),
  "h-12 w-full max-w-xs rounded-full px-8 text-base font-bold shadow-md transition-shadow hover:shadow-lg sm:w-auto"
);
const SECONDARY_CTA = cn(
  buttonVariants({ variant: "outline", size: "lg" }),
  "h-12 w-full max-w-xs rounded-full px-8 text-base sm:w-auto"
);

const PREVIEW_BARS = [
  [56, 32],
  [56, 31],
  [60, 31],
  [56, 32],
  [56, 31],
  [92, 30],
];

const STEPS = [
  {
    icon: UserPlus,
    title: "アカウント登録",
    text: "メールアドレスとパスワードだけで、すぐにはじめられます",
    tone: "bg-primary/15 text-primary-text",
    dot: "bg-primary text-primary-foreground",
  },
  {
    icon: PenLine,
    title: "収入と支出を記録",
    text: "金額を入れるだけ。固定費はテンプレートで一括登録もできます",
    tone: "bg-income/15 text-income-text",
    dot: "bg-income text-income-foreground",
  },
  {
    icon: ChartColumn,
    title: "年間の流れを確認",
    text: "ダッシュボードで月ごとの収支がひと目でわかります",
    tone: "bg-expense/15 text-expense-text",
    dot: "bg-expense text-expense-foreground",
  },
];

function AppPreview() {
  return (
    <div
      role="img"
      aria-label="ゆるかけの画面イメージ"
      className="relative mx-auto w-full max-w-md rotate-1 rounded-3xl bg-card p-5 text-left shadow-xl ring-1 ring-foreground/10"
    >
      <div className="rounded-2xl bg-linear-to-br from-accent to-card p-4 ring-1 ring-primary/30">
        <p className="text-xs font-bold text-primary-text">12月（今月）</p>
        <p className="mt-1 text-xs text-muted-foreground">今月の収支</p>
        <p className="text-3xl font-bold text-primary-text tabular-nums">121,400円</p>
      </div>
      <div className="mt-4 grid grid-cols-3 divide-x divide-border rounded-xl bg-muted/60 py-2 text-center text-xs">
        <div>
          <p className="text-muted-foreground">収入</p>
          <p className="font-bold text-income-text tabular-nums">280,000円</p>
        </div>
        <div>
          <p className="text-muted-foreground">支出</p>
          <p className="font-bold text-expense-text tabular-nums">158,600円</p>
        </div>
        <div>
          <p className="text-muted-foreground">残高</p>
          <p className="font-bold tabular-nums">1,284,000円</p>
        </div>
      </div>
      <div className="mt-4 flex h-24 items-end justify-between gap-2 px-1">
        {PREVIEW_BARS.map(([income, expense], i) => (
          <div key={i} className="flex h-full flex-1 items-end justify-center gap-1">
            <div className="w-full rounded-t-md bg-income" style={{ height: `${income}%` }} />
            <div className="w-full rounded-t-md bg-expense" style={{ height: `${expense}%` }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TopPage() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(!!localStorage.getItem("token"));
  }, []);

  return (
    <div>
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="absolute inset-0 bg-linear-to-br from-accent via-background to-income/15" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:px-4 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-medium text-primary-text shadow-sm">
              <Sparkles className="size-4" aria-hidden="true" />
              かんたん・シンプルな家計簿
            </div>
            <h1 className="mb-6 text-3xl leading-tight font-bold text-foreground sm:text-4xl md:text-5xl">
              家計管理を、
              <br />
              <span className="whitespace-nowrap">
                <span className="text-primary-text">シンプル</span>に、<span className="text-income-text">ゆるく</span>。
              </span>
            </h1>
            <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-muted-foreground lg:mx-0">
              むずかしいことは抜きにして、収入と支出だけを記録するゆるい家計簿
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              {loggedIn ? (
                <Link href="/dashboard" className={PRIMARY_CTA}>
                  ダッシュボードへ
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              ) : (
                <>
                  <Link href="/register" className={PRIMARY_CTA}>
                    無料ではじめる
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link href="/login" className={SECONDARY_CTA}>
                    ログイン
                  </Link>
                </>
              )}
            </div>
          </div>
          <AppPreview />
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-xl font-bold text-foreground sm:text-2xl md:text-3xl">家計管理をゆるくはじめてみませんか？</h2>
          <p className="mb-12 text-muted-foreground">機能が多すぎる家計簿に疲れたあなたへ</p>
          <div className="grid items-stretch gap-4 text-left md:grid-cols-[1fr_auto_1fr]">
            <div className="rounded-3xl bg-muted/70 p-8">
              <span className="text-xs font-bold tracking-widest text-muted-foreground uppercase">Before</span>
              <div className="mt-4 flex size-12 items-center justify-center rounded-2xl bg-card text-expense-text">
                <Frown className="size-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold">家計簿アプリ、多すぎ問題</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                いろんなサービスがあって、いろいろな機能があるけど、よくわからない。結局どれを使えばいいの？機能が多すぎて続かない...
              </p>
            </div>
            <div className="flex items-center justify-center text-primary-text" aria-hidden="true">
              <ArrowRight className="size-6 rotate-90 md:rotate-0" />
            </div>
            <div className="rounded-3xl bg-card p-8 shadow-md ring-2 ring-primary">
              <span className="text-xs font-bold tracking-widest text-primary-text uppercase">After</span>
              <div className="mt-4 flex size-12 items-center justify-center rounded-2xl bg-accent text-primary-text">
                <Smile className="size-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold">ゆるかけはシンプル</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                家計管理がだれでもできる、収入と支出のシンプルなシステム。むずかしい設定も、複雑なカテゴリ分けも必要ありません。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 px-4 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">つかいかた</h2>
          <p className="mb-14 text-muted-foreground">3ステップですぐにはじめられます</p>
          <div className="relative">
            <div
              className="absolute top-10 right-[16.6%] left-[16.6%] hidden border-t-2 border-dashed border-border md:block"
              aria-hidden="true"
            />
            <ol className="relative grid gap-10 md:grid-cols-3">
              {STEPS.map(({ icon: Icon, title, text, tone, dot }, i) => (
                <li key={title} className="relative space-y-4">
                  <div className="relative mx-auto size-20 rounded-3xl bg-card">
                    <div className={cn("flex size-full items-center justify-center rounded-3xl", tone)}>
                      <Icon className="size-9" aria-hidden="true" />
                    </div>
                    <span
                      className={cn(
                        "absolute -top-2 -right-2 flex size-8 items-center justify-center rounded-full text-sm font-bold ring-4 ring-background",
                        dot
                      )}
                    >
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto max-w-4xl rounded-3xl bg-linear-to-br from-accent via-card to-income/15 px-6 py-14 text-center ring-1 ring-foreground/5">
          <h2 className="mb-4 text-2xl font-bold text-foreground md:text-3xl">
            {loggedIn ? "さっそく記録してみよう" : "さっそくはじめてみよう"}
          </h2>
          <p className="mb-10 text-muted-foreground">
            {loggedIn ? "ダッシュボードから今月の収支を記録できます。" : "登録は無料。むずかしい設定は一切ありません。"}
          </p>
          <Link href={loggedIn ? "/dashboard" : "/register"} className={PRIMARY_CTA}>
            {loggedIn ? "ダッシュボードへ" : "無料ではじめる"}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
