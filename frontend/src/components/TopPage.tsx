"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import GuestStartButton from "@/components/GuestStartButton";
import { RecordScene, StartScene, YearScene } from "@/components/StepScenes";
import YearLine from "@/components/YearLine";
import { SAMPLE_MONTHS, SAMPLE_TODAY, SAMPLE_YEAR } from "@/lib/year-line-sample";
import { cn } from "@/lib/utils";

const PRIMARY_CTA = cn(buttonVariants({ size: "lg" }), "h-13 rounded-full px-8 text-base font-bold");
const SECONDARY_CTA =
  "inline-flex h-13 items-center rounded-lg text-base text-primary-text underline underline-offset-4 outline-none hover:no-underline disabled:opacity-60 focus-visible:ring-3 focus-visible:ring-ring";

const STEPS = [
  { title: "アカウント登録", text: "メールアドレスとパスワードだけで、すぐにはじめられます。", Scene: StartScene },
  { title: "収入と支出を記録", text: "金額を入れるだけ。家賃などの固定費は、まとめて登録できます。", Scene: RecordScene },
  { title: "年間の流れを確認", text: "12か月の収支が1本のひもに並びます。緑はお金が残った月、ピンクは支出が多かった月です。", Scene: YearScene },
];

export default function TopPage() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(!!localStorage.getItem("token"));
  }, []);

  return (
    <div>
      <section className="overflow-hidden pt-10 md:pt-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:px-8 lg:grid-cols-[1fr_25rem] lg:items-end">
          <h1 className="text-5xl leading-[1.2] font-bold sm:text-6xl md:text-8xl">
            家計管理を、
            <br />
            シンプルに、
            <br />
            ゆるく。
          </h1>
          <div className="lg:pb-4">
            <p className="max-w-sm text-lg leading-relaxed">
              むずかしいことは抜きにして、収入と支出だけを記録する家計簿です。
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
              {loggedIn ? (
                <Link href="/dashboard" className={PRIMARY_CTA}>
                  ダッシュボードへ
                </Link>
              ) : (
                <>
                  <Link href="/register" className={PRIMARY_CTA}>
                    無料ではじめる
                  </Link>
                  <GuestStartButton className={SECONDARY_CTA} />
                  <Link href="/login" className={SECONDARY_CTA}>
                    ログイン
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
        <YearLine
          year={SAMPLE_YEAR}
          data={SAMPLE_MONTHS}
          today={SAMPLE_TODAY}
          sample
          className="mt-12 md:mt-16"
        />
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-20 md:px-8 md:py-28 lg:grid-cols-2 lg:gap-16">
        <h2 className="max-w-md text-3xl leading-snug font-bold text-balance md:text-4xl md:leading-snug">
          家計管理をゆるく
          <br />
          はじめてみませんか？
        </h2>
        <p className="max-w-lg text-lg leading-loose">
          機能が多すぎる家計簿は、続けるだけで疲れてしまいます。ゆるかけに入れるのは収入と支出だけ。項目名やカテゴリーは、書きたいときだけで大丈夫です。
        </p>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
          <h2 className="text-3xl font-bold md:text-4xl">つかいかた</h2>
          <ol className="mt-10 grid gap-12 md:grid-cols-3 md:gap-0">
            {STEPS.map(({ title, text, Scene }, i) => (
              <li key={title} className="group">
                <div className="overflow-hidden rounded-xl bg-background md:rounded-none md:group-first:rounded-l-xl md:group-last:rounded-r-xl">
                  <Scene />
                </div>
                <div className="mt-5 flex gap-3 md:pr-8">
                  <span className="text-3xl leading-none font-bold tabular-nums" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl leading-8 font-bold">{title}</h3>
                    <p className="mt-1 leading-relaxed text-muted-foreground">{text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <Link href={loggedIn ? "/dashboard" : "/register"} className={cn(PRIMARY_CTA, "mt-12")}>
            {loggedIn ? "今月の収支を記録する" : "無料ではじめる"}
          </Link>
        </div>
      </section>
    </div>
  );
}
