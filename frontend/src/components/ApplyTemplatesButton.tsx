"use client";

import { CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  onApply: () => void;
};

export default function ApplyTemplatesButton({ onApply }: Props) {
  return (
    <Button
      onClick={onApply}
      data-tour="apply-templates"
      variant="outline"
      className="h-11 rounded-full border-expense px-4 font-bold text-expense-text hover:bg-expense hover:text-expense-foreground"
    >
      <CalendarPlus className="size-4" aria-hidden="true" />
      固定費を一括登録
    </Button>
  );
}
