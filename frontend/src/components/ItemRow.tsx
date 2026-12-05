"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Trash2 } from "lucide-react";
import { yen } from "@/lib/format";

type Props = {
  id: number;
  name: string;
  amount: number;
  onDelete: (id: number) => void;
  onUpdate: (id: number, name: string, amount: number) => void;
};

export default function ItemRow({ id, name, amount, onDelete, onUpdate }: Props) {
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(name);
  const [editAmount, setEditAmount] = useState(amount.toString());

  const handleSave = () => {
    onUpdate(id, editName, Number(editAmount));
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="flex flex-wrap items-center gap-2 rounded-xl bg-muted/60 p-2">
        <Input
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          aria-label="項目名"
          className="h-11 min-w-0 flex-1 bg-card"
        />
        <Input
          type="number"
          inputMode="numeric"
          value={editAmount}
          onChange={(e) => setEditAmount(e.target.value)}
          aria-label="金額"
          className="h-11 w-28 bg-card sm:w-32"
        />
        <div className="flex gap-2">
          <Button className="h-11 rounded-full px-4 font-bold" onClick={handleSave}>保存</Button>
          <Button className="h-11 rounded-full px-4" variant="ghost" onClick={() => setEditing(false)}>取消</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="group/row -mx-2 flex items-center justify-between gap-2 rounded-lg px-2 transition-colors hover:bg-muted/60">
      <span className="min-w-0 truncate">{name}</span>
      <div className="flex shrink-0 items-center">
        <span
          className="mr-1 cursor-pointer font-bold tabular-nums hover:text-primary-text"
          onClick={() => setEditing(true)}
        >
          {yen(amount)}
        </span>
        <Button
          size="icon"
          variant="ghost"
          className="size-11 text-muted-foreground hover:text-foreground md:size-9"
          onClick={() => setEditing(true)}
          aria-label="編集"
        >
          <Pencil className="size-4" />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          className="size-11 text-muted-foreground hover:bg-destructive/10 hover:text-destructive md:size-9"
          onClick={() => onDelete(id)}
          aria-label="削除"
        >
          <Trash2 className="size-4" />
        </Button>
      </div>
    </div>
  );
}
