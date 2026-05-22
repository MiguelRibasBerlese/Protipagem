"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function TaskDetails() {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isEditingDesc, setIsEditingDesc] = useState(false);
  const [title, setTitle] = useState("Desenvolver Homepage");
  const [description, setDescription] = useState(
    "Desenvolver a página inicial do site com as seções: hero, sobre, serviços, depoimentos e contato. Seguir o design aprovado no Figma."
  );

  const tags = ["frontend", "homepage", "urgente"];

  return (
    <Card className="border-[#E5E7EB] rounded-xl">
      <CardContent className="p-6 space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
          Detalhes da Tarefa
        </h3>

        {/* Title */}
        <div className="group relative">
          {isEditingTitle ? (
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={() => setIsEditingTitle(false)}
              autoFocus
              className="text-[22px] font-bold text-[#1A2332] w-full bg-transparent border-b-2 border-[#1ABC9C] outline-none pb-1"
            />
          ) : (
            <div
              onClick={() => setIsEditingTitle(true)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <h2 className="text-[22px] font-bold text-[#1A2332]">{title}</h2>
              <Pencil className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          )}
        </div>

        {/* Description */}
        <div className="group relative">
          {isEditingDesc ? (
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onBlur={() => setIsEditingDesc(false)}
              autoFocus
              rows={3}
              className="w-full text-gray-600 bg-gray-50 border border-[#1ABC9C] rounded-lg p-3 outline-none resize-none"
            />
          ) : (
            <div
              onClick={() => setIsEditingDesc(true)}
              className="flex items-start gap-2 cursor-pointer p-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <p className="text-gray-600 flex-1">{description}</p>
              <Pencil className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5" />
            </div>
          )}
        </div>

        {/* Tags */}
        <div className="flex items-center gap-2 pt-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-[#E8FAF6] text-[#1ABC9C] rounded-full text-sm font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
