"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";

interface ChecklistItem {
  id: string;
  title: string;
  completed: boolean;
}

const initialItems: ChecklistItem[] = [
  { id: "1", title: "Responsivo mobile", completed: true },
  { id: "2", title: "Cross-browser", completed: true },
  { id: "3", title: "Performance >90 Lighthouse", completed: false },
  { id: "4", title: "Acessibilidade WCAG", completed: false },
];

export function TaskChecklist() {
  const [items, setItems] = useState<ChecklistItem[]>(initialItems);

  const completedCount = items.filter((i) => i.completed).length;

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, completed: !i.completed } : i))
    );
  };

  return (
    <Card className="border-[#E5E7EB] rounded-xl">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
            Checklist de Qualidade
          </h3>
          <span className="text-sm text-gray-600">
            {completedCount}/{items.length} itens
          </span>
        </div>

        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Checkbox
                id={`check-${item.id}`}
                checked={item.completed}
                onCheckedChange={() => toggleItem(item.id)}
                className="data-[state=checked]:bg-[#1ABC9C] data-[state=checked]:border-[#1ABC9C]"
              />
              <label
                htmlFor={`check-${item.id}`}
                className={`flex-1 cursor-pointer text-sm ${
                  item.completed
                    ? "text-gray-400 line-through"
                    : "text-gray-700"
                }`}
              >
                {item.title}
              </label>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
