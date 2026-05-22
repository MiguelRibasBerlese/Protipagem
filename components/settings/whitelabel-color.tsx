"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const presetColors = [
  { id: "teal", value: "#1ABC9C" },
  { id: "blue", value: "#3B82F6" },
  { id: "purple", value: "#8B5CF6" },
  { id: "orange", value: "#F97316" },
  { id: "pink", value: "#EC4899" },
  { id: "red", value: "#EF4444" },
];

export function WhitelabelColor() {
  const [selectedColor, setSelectedColor] = useState("#1ABC9C");
  const [customHex, setCustomHex] = useState("#1ABC9C");

  const handleColorSelect = (color: string) => {
    setSelectedColor(color);
    setCustomHex(color);
  };

  const handleCustomHexChange = (value: string) => {
    setCustomHex(value);
    if (/^#[0-9A-Fa-f]{6}$/.test(value)) {
      setSelectedColor(value);
    }
  };

  return (
    <Card className="border-[#E5E7EB] rounded-xl">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-[#1A2332] mb-2">
          White-label — Cor Primária
        </h3>
        <p className="text-sm text-[#6B7280] mb-6">
          Cor de destaque da sua organização
        </p>

        <div className="flex flex-wrap items-center gap-4 mb-6">
          {/* Preset Colors */}
          <div className="flex items-center gap-3">
            {presetColors.map((color) => (
              <button
                key={color.id}
                onClick={() => handleColorSelect(color.value)}
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110",
                  selectedColor === color.value && "ring-2 ring-offset-2 ring-gray-400"
                )}
                style={{ backgroundColor: color.value }}
              >
                {selectedColor === color.value && (
                  <Check className="h-5 w-5 text-white" />
                )}
              </button>
            ))}
          </div>

          {/* Custom Hex Input */}
          <div className="flex items-center gap-2">
            <div
              className="w-10 h-10 rounded-lg border border-[#E5E7EB]"
              style={{ backgroundColor: selectedColor }}
            />
            <Input
              value={customHex}
              onChange={(e) => handleCustomHexChange(e.target.value)}
              className="w-28 border-[#E5E7EB] focus:border-[#1ABC9C] focus:ring-[#1ABC9C] font-mono text-sm"
              placeholder="#000000"
            />
          </div>
        </div>

        {/* Preview */}
        <div className="mb-6">
          <Label className="text-sm font-medium text-[#1A2332] mb-3 block">
            Preview do Portal
          </Label>
          <div className="w-64 h-40 rounded-xl border border-[#E5E7EB] bg-gray-50 overflow-hidden">
            <div
              className="h-10 flex items-center px-4"
              style={{ backgroundColor: selectedColor }}
            >
              <span className="text-white text-sm font-medium">Seu portal</span>
            </div>
            <div className="p-4 space-y-2">
              <div className="h-3 w-24 bg-gray-200 rounded" />
              <div className="h-2 w-32 bg-gray-200 rounded" />
              <div className="h-2 w-28 bg-gray-200 rounded" />
              <div
                className="h-6 w-20 rounded mt-3"
                style={{ backgroundColor: selectedColor }}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button className="bg-[#1ABC9C] hover:bg-[#17a589] text-white">
            Salvar Cor
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
