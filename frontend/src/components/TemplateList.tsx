"use client";

import type { Category } from "@/types";
import ItemRow from "./ItemRow";
import AddItemForm from "./AddItemForm";

type Template = {
  id: number;
  name: string;
  amount: number;
  category_id: number | null;
};

type Props = {
  templates: Template[];
  categories: Category[];
  onAdd: (name: string, amount: number, categoryId?: number) => void;
  onDelete: (id: number) => void;
  onUpdate: (id: number, name: string, amount: number) => void;
};

export default function TemplateList({ templates, categories, onAdd, onDelete, onUpdate }: Props) {
  const findCategory = (categoryId: number | null) =>
    categoryId === null ? undefined : categories.find((c) => c.id === categoryId);

  return (
    <div className="space-y-4">
      {templates.length === 0 ? (
        <p className="rounded-xl border border-dashed border-border px-4 py-4 text-center text-sm text-muted-foreground">
          まだ固定費がありません
        </p>
      ) : (
        <div>
          {templates.map((t) => {
            const category = findCategory(t.category_id);
            return (
              <div key={t.id} className="flex items-center gap-2">
                {category && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                    <span
                      className="size-2 rounded-full"
                      style={{ backgroundColor: category.color ?? undefined }}
                      aria-hidden="true"
                    />
                    {category.name}
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <ItemRow id={t.id} name={t.name} amount={t.amount} onDelete={onDelete} onUpdate={onUpdate} />
                </div>
              </div>
            );
          })}
        </div>
      )}
      <div className="rounded-xl bg-muted/60 p-3">
        <p className="mb-2 text-sm font-bold">固定費を追加</p>
        <AddItemForm onAdd={onAdd} categories={categories} />
      </div>
    </div>
  );
}
