"use client";

import GuestStartButton from "@/components/GuestStartButton";
import { useUser } from "@/hooks/use-user";
import { useStorage } from "@/lib/storage";

export default function GuestEntry() {
  const token = useStorage("token");
  const { data: user } = useUser();

  if (user?.is_guest) {
    return (
      <p className="mx-auto mt-4 w-full max-w-md px-6 text-sm text-muted-foreground lg:mr-0">
        ゲストの記録は引き継がれません。登録またはログインすると消えます。
      </p>
    );
  }

  if (token) return null;

  return (
    <div className="mx-auto mt-4 flex w-full max-w-md flex-wrap items-center gap-x-2 px-6 text-sm text-muted-foreground lg:mr-0">
      登録する前に使い心地を見たい方は
      <GuestStartButton className="min-h-11 rounded-lg font-bold text-primary-text outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring disabled:opacity-60" />
    </div>
  );
}
