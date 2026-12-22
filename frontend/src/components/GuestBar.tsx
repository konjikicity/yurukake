"use client";

import Link from "next/link";
import { useUser } from "@/hooks/use-user";

export default function GuestBar() {
  const { data: user } = useUser();

  if (!user?.is_guest) return null;

  return (
    <div data-tour="guest-bar" className="bg-muted">
      <div className="mx-auto flex min-h-11 max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4 text-sm md:px-8">
        <p>ゲスト利用中</p>
        <Link
          href="/register"
          className="inline-flex min-h-11 items-center rounded-lg font-bold text-primary-text underline underline-offset-4 outline-none hover:no-underline focus-visible:ring-3 focus-visible:ring-ring"
        >
          会員登録
        </Link>
      </div>
    </div>
  );
}
