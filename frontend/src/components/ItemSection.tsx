"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { SittingCat, SleepingCat } from "@/components/Cat";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { groupItemsByCategory } from "@/lib/group-items";
import { yen } from "@/lib/format";
import type { Category, Item } from "@/types";
import ItemRow from "./ItemRow";
import AddItemForm from "./AddItemForm";

const ACCENT = {
  income: { title: "text-income-text", dot: "bg-income", button: "bg-income text-income-foreground hover:bg-income/85", Cat: SittingCat, catSize: "w-12" },
  expense: { title: "text-expense-text", dot: "bg-expense", button: "bg-expense text-expense-foreground hover:bg-expense/85", Cat: SleepingCat, catSize: "w-20" },
} as const;

type Props = {
  title: string;
  accent: keyof typeof ACCENT;
  items: Item[];
  categories: Category[];
  onAdd: (name: string, amount: number, categoryId?: number) => void;
  onDelete: (id: number) => void;
  onUpdate: (id: number, name: string, amount: number) => void;
};

export default function ItemSection({
  title,
  accent,
  items,
  categories,
  onAdd,
  onDelete,
  onUpdate,
}: Props) {
  const [showForm, setShowForm] = useState(false);
  const groups = groupItemsByCategory(items, categories);
  const colors = ACCENT[accent];

  const handleAddAndClose = (name: string, amount: number, categoryId?: number) => {
    onAdd(name, amount, categoryId);
    setShowForm(false);
  };

  const total = items.reduce((sum, i) => sum + i.amount, 0);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2">
        <div className="flex items-baseline gap-3">
          <h2 className={cn("text-2xl font-bold", colors.title)}>{title}</h2>
          <span className="text-sm font-medium text-muted-foreground tabular-nums">{yen(total)}</span>
        </div>
        <Button
          className={cn("h-11 rounded-full px-4 font-bold md:h-9", showForm ? "" : colors.button)}
          variant={showForm ? "outline" : "default"}
          onClick={() => setShowForm(!showForm)}
          aria-expanded={showForm}
          data-tour={`add-${accent}`}
        >
          {showForm ? <X className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
          {showForm ? "とじる" : "追加"}
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {showForm && (
          <div className="rounded-xl bg-muted/60 p-3">
            <AddItemForm onAdd={handleAddAndClose} categories={categories} autoFocus />
          </div>
        )}
        {groups.length === 0 && !showForm && (
          <div className="rounded-xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">
            <colors.Cat className={cn("mx-auto mb-3", colors.catSize)} />
            <p>まだ登録がありません</p>
          </div>
        )}
        {groups.map((group) => (
          <div key={group.categoryId ?? "uncategorized"} className="border-t border-border pt-3">
            <div className="flex items-center gap-2">
              <span
                className={cn("size-2.5 shrink-0 rounded-full", group.categoryColor ? "" : colors.dot)}
                style={group.categoryColor ? { backgroundColor: group.categoryColor } : undefined}
                aria-hidden="true"
              />
              <span className="text-sm font-bold">{group.categoryName}</span>
              <span className="ml-auto pr-21 text-sm md:pr-17 text-muted-foreground tabular-nums">
                ({yen(group.items.reduce((s, i) => s + i.amount, 0))})
              </span>
            </div>
            <div className="pl-4.5">
              {group.items.map((item) => (
                <ItemRow
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  amount={item.amount}
                  onDelete={onDelete}
                  onUpdate={onUpdate}
                />
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
