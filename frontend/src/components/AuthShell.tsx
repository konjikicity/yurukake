import { CalendarClock, ChartColumn, PenLine } from "lucide-react";

const POINTS = [
  { icon: PenLine, text: "金額だけ入れればOK。項目名もカテゴリーもなくて大丈夫" },
  { icon: CalendarClock, text: "家賃などの固定費はボタンひとつでまとめて登録" },
  { icon: ChartColumn, text: "1年の流れをグラフでふんわり振り返り" },
];

export default function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto grid max-w-5xl items-center gap-10 p-4 py-10 md:p-8 md:py-16 lg:grid-cols-2">
      <section className="hidden rounded-3xl bg-linear-to-br from-accent via-card to-income/15 p-10 ring-1 ring-foreground/5 lg:block">
        <p className="text-sm font-bold text-primary-text">ゆるい家計簿</p>
        <p className="mt-3 text-3xl leading-snug font-bold">
          家計管理を、
          <br />
          シンプルに、ゆるく。
        </p>
        <ul className="mt-8 space-y-4">
          {POINTS.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-card text-primary-text shadow-sm">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="pt-1.5 text-sm text-muted-foreground">{text}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10 rounded-2xl bg-card p-5 shadow-sm" aria-hidden="true">
          <p className="text-xs text-muted-foreground">今月の収支</p>
          <p className="text-3xl font-bold text-primary-text tabular-nums">121,400円</p>
          <div className="mt-3 space-y-1.5">
            <div className="h-2 w-full rounded-full bg-income" />
            <div className="h-2 w-3/5 rounded-full bg-expense" />
          </div>
        </div>
      </section>
      <div className="w-full">{children}</div>
    </div>
  );
}
