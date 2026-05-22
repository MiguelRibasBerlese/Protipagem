"use client";

import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";

interface PortalFooterProps {
  onOpenChat?: () => void;
}

export function PortalFooter({ onOpenChat }: PortalFooterProps) {
  return (
    <footer className="bg-white border-t border-[#E5E7EB] px-4 py-6 md:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <MessageCircle className="h-5 w-5 text-[#6B7280]" />
            <span className="text-[#1A2332]">Tem alguma dúvida?</span>
          </div>
          <Button
            className="bg-[#1ABC9C] hover:bg-[#16A085] text-white"
            onClick={onOpenChat}
          >
            Falar com a equipe
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
        <div className="mt-6 pt-4 border-t border-[#E5E7EB] text-center">
          <span className="text-xs text-[#9CA3AF]">
            Powered by MintBoard · NexMint Labs
          </span>
        </div>
      </div>
    </footer>
  );
}
