"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { startGuest } from "@/lib/auth";
import { runMutation } from "@/lib/mutate";

type Props = {
  className?: string;
};

export default function GuestStartButton({ className }: Props) {
  const router = useRouter();
  const [starting, setStarting] = useState(false);

  const handleStart = async () => {
    setStarting(true);
    const session = await runMutation(() => startGuest(), { error: "ゲストモードを始められませんでした" });
    if (session) {
      router.push("/dashboard");
    } else {
      setStarting(false);
    }
  };

  return (
    <button type="button" onClick={handleStart} disabled={starting} className={className}>
      {starting ? "準備しています..." : "ゲストで試す"}
    </button>
  );
}
