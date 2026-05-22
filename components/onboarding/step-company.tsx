"use client";

import { useState } from "react";
import { Building2, Upload, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const presetColors = [
  "#1ABC9C",
  "#3B82F6",
  "#8B5CF6",
  "#EC4899",
  "#F59E0B",
  "#EF4444",
];

interface StepCompanyProps {
  onNext: () => void;
  onSkip: () => void;
}

export function StepCompany({ onNext, onSkip }: StepCompanyProps) {
  const [selectedColor, setSelectedColor] = useState("#1ABC9C");
  const [customColor, setCustomColor] = useState("#1ABC9C");

  return (
    <div className="w-full max-w-[480px] mx-auto space-y-6">
      <div className="flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-[#E8FAF6] rounded-full flex items-center justify-center mb-4">
          <Building2 className="w-8 h-8 text-[#1ABC9C]" />
        </div>
        <h1 className="text-[28px] font-bold text-[#1A2332]">Configure sua empresa</h1>
        <p className="text-[#6B7280] mt-1">
          Estas informações aparecerão no portal dos seus clientes
        </p>
      </div>

      <div className="space-y-4">
        {/* Logo Upload */}
        <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#1ABC9C] transition-colors cursor-pointer">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
              <Upload className="w-6 h-6 text-gray-400" />
            </div>
            <span className="text-sm font-medium text-[#1A2332]">Adicionar logo da empresa</span>
            <span className="text-xs text-gray-400">PNG ou JPG, recomendado 200x200px</span>
          </div>
        </div>

        {/* Company Name */}
        <div className="space-y-2">
          <Label htmlFor="companyName">Nome da empresa</Label>
          <Input
            id="companyName"
            defaultValue="NexMint Labs"
            className="h-11"
          />
        </div>

        {/* Website */}
        <div className="space-y-2">
          <Label htmlFor="website">Site</Label>
          <Input
            id="website"
            defaultValue="nexmint.com.br"
            className="h-11"
          />
        </div>

        {/* Color Picker */}
        <div className="space-y-3">
          <Label>Cor principal</Label>
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              {presetColors.map((color) => (
                <button
                  key={color}
                  onClick={() => {
                    setSelectedColor(color);
                    setCustomColor(color);
                  }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-110 ${
                    selectedColor === color ? "ring-2 ring-offset-2 ring-[#1A2332]" : ""
                  }`}
                  style={{ backgroundColor: color }}
                >
                  {selectedColor === color && <Check className="w-4 h-4 text-white" />}
                </button>
              ))}
            </div>
            <Input
              value={customColor}
              onChange={(e) => {
                setCustomColor(e.target.value);
                setSelectedColor(e.target.value);
              }}
              className="w-24 h-8 text-sm font-mono"
            />
          </div>
        </div>

        {/* Preview */}
        <div className="border border-gray-200 rounded-xl p-4 bg-gray-50">
          <p className="text-xs text-gray-500 mb-2">Prévia do portal</p>
          <div className="bg-white rounded-lg border border-gray-200 p-3">
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded flex items-center justify-center"
                style={{ backgroundColor: selectedColor }}
              >
                <span className="text-white text-xs font-bold">N</span>
              </div>
              <span className="text-sm font-medium">Portal NexMint Labs</span>
            </div>
            <div
              className="h-1 rounded-full mt-3"
              style={{ backgroundColor: selectedColor, width: "65%" }}
            />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <Button
          onClick={onNext}
          className="w-full h-11 bg-[#1ABC9C] hover:bg-[#17a589] text-white font-bold"
        >
          Continuar →
        </Button>
        <button
          onClick={onSkip}
          className="w-full text-sm text-gray-500 hover:text-gray-700"
        >
          Pular esta etapa
        </button>
      </div>
    </div>
  );
}
