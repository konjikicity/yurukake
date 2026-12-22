"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useUser } from "@/hooks/use-user";
import { useStorage, writeStorage } from "@/lib/storage";

const DONE_KEY = "guest_tour_done";
const GAP = 12;
const EDGE = 16;
const FALLBACK_MS = 1500;

type Step = { target: string; path: string; title: string; text: string };

function buildSteps(today: Date): Step[] {
  const monthPath = `/dashboard/${today.getFullYear()}/${today.getMonth() + 1}`;
  return [
    {
      target: "year-line",
      path: "/dashboard",
      title: "1年の収支が、ひもに並びます",
      text: "札が長いほど金額の大きい月です。緑はお金が残った月、ピンクは支出が多かった月。いまは見本の記録が入っています。",
    },
    {
      target: "record-month",
      path: "/dashboard",
      title: "記録はここから",
      text: "今月のページを開いて、収入と支出を入れます。",
    },
    {
      target: "add-expense",
      path: monthPath,
      title: "金額だけで記録できます",
      text: "「追加」を押して金額を入れるだけ。項目名とカテゴリーは、なくても大丈夫です。",
    },
    {
      target: "apply-templates",
      path: monthPath,
      title: "固定費はまとめて登録",
      text: "家賃やスマホ代など、毎月同じ支出を一度に入れられます。内容はマイページで変えられます。",
    },
    {
      target: "guest-bar",
      path: monthPath,
      title: "自由に試してください",
      text: "ゲストの記録は7日で消えます。会員登録すると、見本のない新しい家計簿から始まります。",
    },
  ];
}

function TourDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [steps] = useState(() => buildSteps(new Date()));
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const isLast = index === steps.length - 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    nextRef.current?.focus();
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    const startedAt = performance.now();
    let frame = 0;
    let scrolled = false;

    const place = () => {
      frame = requestAnimationFrame(place);
      const spot = spotRef.current;
      const panel = panelRef.current;
      if (!spot || !panel) return;

      const target = document.querySelector(`[data-tour="${step.target}"]`);
      if (!target) {
        spot.style.opacity = "0";
        panel.style.opacity = performance.now() - startedAt > FALLBACK_MS ? "1" : "0";
        panel.style.top = `${Math.max(EDGE, (window.innerHeight - panel.offsetHeight) / 2)}px`;
        panel.style.left = `${Math.max(EDGE, (window.innerWidth - panel.offsetWidth) / 2)}px`;
        return;
      }

      if (!scrolled) {
        scrolled = true;
        target.scrollIntoView({ block: "center" });
      }

      const rect = target.getBoundingClientRect();
      const below = rect.bottom + GAP * 2;
      const above = rect.top - GAP * 2 - panel.offsetHeight;
      const lowest = window.innerHeight - panel.offsetHeight - EDGE;
      const top = below <= lowest ? below : above >= EDGE ? above : lowest;
      const left = rect.left + rect.width / 2 - panel.offsetWidth / 2;
      const rightmost = window.innerWidth - panel.offsetWidth - EDGE;

      spot.style.opacity = "1";
      spot.style.top = `${rect.top - GAP / 2}px`;
      spot.style.left = `${rect.left - GAP / 2}px`;
      spot.style.width = `${rect.width + GAP}px`;
      spot.style.height = `${rect.height + GAP}px`;
      panel.style.opacity = "1";
      panel.style.top = `${top}px`;
      panel.style.left = `${Math.max(EDGE, Math.min(left, rightmost))}px`;
    };

    frame = requestAnimationFrame(place);
    return () => cancelAnimationFrame(frame);
  }, [step]);

  const goTo = (next: number) => {
    if (steps[next].path !== pathname) router.push(steps[next].path);
    setIndex(next);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="guest-tour-title"
      aria-describedby="guest-tour-text"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent text-foreground backdrop:bg-transparent"
    >
      <div
        ref={spotRef}
        aria-hidden="true"
        className="fixed rounded-2xl opacity-0 shadow-[0_0_0_200vmax_rgb(10_25_32/0.6)]"
      />
      <div ref={panelRef} className="fixed w-80 max-w-[calc(100vw-2rem)] rounded-xl bg-card p-5 opacity-0">
        <div aria-live="polite">
          <h2 id="guest-tour-title" className="text-lg leading-snug font-bold">
            {step.title}
          </h2>
          <p id="guest-tour-text" className="mt-2 text-sm leading-relaxed">
            {step.text}
          </p>
        </div>
        <div className="mt-4 flex items-center gap-1">
          <span className="mr-auto text-sm text-muted-foreground tabular-nums">
            {index + 1} / {steps.length}
          </span>
          {index > 0 && (
            <Button variant="ghost" className="h-11 rounded-full px-3" onClick={() => goTo(index - 1)}>
              戻る
            </Button>
          )}
          {!isLast && (
            <Button variant="ghost" className="h-11 rounded-full px-3" onClick={onClose}>
              スキップ
            </Button>
          )}
          <Button
            ref={nextRef}
            className="h-11 rounded-full px-5 font-bold"
            onClick={() => (isLast ? onClose() : goTo(index + 1))}
          >
            {isLast ? "使ってみる" : "次へ"}
          </Button>
        </div>
      </div>
    </dialog>
  );
}

export default function GuestTour() {
  const pathname = usePathname();
  const { data: user } = useUser();
  const done = useStorage(DONE_KEY);
  const [started, setStarted] = useState(false);

  const eligible = !!user?.is_guest && done === null;

  if (eligible && !started && pathname === "/dashboard") setStarted(true);
  if (!eligible && started) setStarted(false);

  if (!eligible || !started) return null;

  return <TourDialog onClose={() => writeStorage(DONE_KEY, "1")} />;
}
