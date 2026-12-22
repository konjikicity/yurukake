import Link from "next/link";
import { SittingCat } from "@/components/Cat";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 px-4 py-24 md:px-8 md:py-32">
      <SittingCat className="w-28" />
      <h1 className="text-3xl font-bold">ページが見つかりません</h1>
      <p className="text-sm text-muted-foreground">
        アドレスが変わったか、消えてしまったみたいです。
      </p>
      <div className="mt-2 flex flex-wrap gap-3">
        <Link href="/dashboard">
          <Button className="h-11 rounded-full px-6">ダッシュボードへ</Button>
        </Link>
        <Link href="/">
          <Button variant="outline" className="h-11 rounded-full px-6">トップへ</Button>
        </Link>
      </div>
    </div>
  );
}
