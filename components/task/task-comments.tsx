"use client";

import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Comment {
  id: string;
  author: string;
  initials: string;
  color: string;
  time: string;
  text: string;
}

const comments: Comment[] = [
  {
    id: "1",
    author: "Miguel",
    initials: "MB",
    color: "bg-[#1ABC9C]",
    time: "2h atrás",
    text: "Seção hero finalizada, aguardando feedback do design",
  },
  {
    id: "2",
    author: "Beatriz",
    initials: "BS",
    color: "bg-purple-500",
    time: "1h atrás",
    text: "Aprovado! Pode seguir para a seção Sobre",
  },
  {
    id: "3",
    author: "João",
    initials: "JR",
    color: "bg-amber-500",
    time: "30min atrás",
    text: "Preciso de acesso ao Figma para os ícones",
  },
];

export function TaskComments() {
  const [newComment, setNewComment] = useState("");

  return (
    <Card className="border-[#E5E7EB] rounded-xl">
      <CardContent className="p-6 space-y-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
          Comentários
        </h3>

        <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="flex gap-3">
              <Avatar className="w-8 h-8 flex-shrink-0">
                <AvatarFallback className={`${comment.color} text-white text-xs`}>
                  {comment.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm text-[#1A2332]">
                    {comment.author}
                  </span>
                  <span className="text-xs text-gray-400">{comment.time}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{comment.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 pt-4 border-t border-gray-100">
          <Avatar className="w-8 h-8 flex-shrink-0">
            <AvatarFallback className="bg-[#1A2332] text-white text-xs">
              MB
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-2">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Escreva um comentário..."
              rows={2}
              className="w-full p-3 text-sm border border-gray-200 rounded-lg resize-none focus:outline-none focus:border-[#1ABC9C] focus:ring-1 focus:ring-[#1ABC9C]"
            />
            <div className="flex justify-end">
              <Button className="bg-[#1ABC9C] hover:bg-[#17a589] text-white text-sm h-8 px-4">
                Comentar
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
