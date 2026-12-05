"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, UserRound } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ThemeToggle";
import MobileNav from "@/components/MobileNav";

const NAV_LINKS = [
  {
    href: "/dashboard",
    label: "ダッシュボード",
    icon: LayoutDashboard,
    active: (path: string) => path === "/dashboard" || path.startsWith("/dashboard/"),
  },
  { href: "/mypage", label: "マイページ", icon: UserRound, active: (path: string) => path === "/mypage" },
];

export default function Header() {
  const pathname = usePathname();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(!!localStorage.getItem("token"));
  }, [pathname]);

  const isAuthPage = pathname === "/login" || pathname === "/register";

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex min-h-11 items-center gap-2 rounded-lg text-xl font-bold text-primary-text transition-opacity outline-none hover:opacity-80 focus-visible:ring-3 focus-visible:ring-ring/50">
          <svg className="size-7" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
            <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
            <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
          </svg>
          ゆるかけ
        </Link>
        <div className="flex items-center gap-1 md:gap-3">
          <ThemeToggle />
          <nav className="hidden items-center md:flex">
            {loggedIn ? (
              <div className="flex items-center gap-1 rounded-full bg-muted p-1">
                {NAV_LINKS.map(({ href, label, icon: Icon, active }) => (
                  <Link
                    key={href}
                    href={href}
                    aria-current={active(pathname) ? "page" : undefined}
                    className={cn(
                      "inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-sm font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
                      active(pathname) && "bg-card font-bold text-foreground shadow-sm"
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </Link>
                ))}
              </div>
            ) : (
              !isAuthPage && (
                <Link href="/login" className={cn(buttonVariants({ size: "lg" }), "rounded-full px-5 font-bold")}>
                  ログイン
                </Link>
              )
            )}
          </nav>
          <div className="md:hidden">
            <MobileNav loggedIn={loggedIn} activePath={pathname} />
          </div>
        </div>
      </div>
    </header>
  );
}
