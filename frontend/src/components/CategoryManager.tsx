"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Category } from "@/types";

const DEFAULT_COLORS = [
  "#ff9800", "#2196f3", "#4caf50", "#e91e63",
  "#9c27b0", "#00bcd4", "#ff5722", "#607d8b",
];

type Props = {
  categories: Category[];
  type: "income" | "expense";
  onAdd: (name: string, color: string) => void;
  onDelete: (id: number) => void;
  onUpdate: (id: number, name: string, color: string) => void;
};

export default function CategoryManager({ categories, type, onAdd, onDelete, onUpdate }: Props) {
  const [name, setName] = useState("");
  const [color, setColor] = useState(DEFAULT_COLORS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    onAdd(name, color);
    setName("");
    setColor(DEFAULT_COLORS[(categories.length + 1) % DEFAULT_COLORS.length]);
  };

  return (
    <div className="space-y-3">
      {categories.length === 0 && (
        <p className="rounded-xl border border-dashed border-border px-4 py-4 text-center text-sm text-muted-foreground">
          まだカテゴリーがありません
        </p>
      )}
      <ul className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <li key={cat.id} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card py-0.5 pr-0.5 pl-3 text-sm">
            <span
              className="size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: cat.color || "#ccc" }}
              aria-hidden="true"
            />
            <span className="max-w-40 truncate">{cat.name}</span>
            <Button
              variant="ghost"
              size="icon"
              className="size-11 rounded-full text-muted-foreground md:size-9 hover:bg-destructive/10 hover:text-destructive"
              onClick={() => onDelete(cat.id)}
              aria-label={`${cat.name}を削除`}
            >
              <Trash2 className="size-3.5" />
            </Button>
          </li>
        ))}
      </ul>
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          aria-label="カテゴリーの色"
          className="size-11 shrink-0 cursor-pointer rounded-full border border-border bg-card p-1.5 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-none [&::-webkit-color-swatch-wrapper]:p-0"
        />
        <Input
          placeholder="カテゴリー名"
          aria-label="カテゴリー名"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="h-11 min-w-0 flex-1"
        />
        <Button type="submit" className="h-11 rounded-full px-5 font-bold">
          追加
        </Button>
      </form>
    </div>
  );
}
