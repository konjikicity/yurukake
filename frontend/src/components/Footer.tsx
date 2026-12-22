import { SleepingCat } from "@/components/Cat";

export default function Footer() {
  return (
    <footer className="mx-auto mt-16 flex max-w-6xl flex-wrap items-baseline gap-x-3 px-4 py-8 md:px-8">
      <span className="font-bold">ゆるかけ</span>
      <span className="text-sm text-muted-foreground">ゆるい家計簿</span>
      <SleepingCat className="w-14" />
    </footer>
  );
}
