"use client";

import { useState } from "react";
import { Upload, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

export function OrganizationIdentity() {
  const [companyName, setCompanyName] = useState("NexMint Labs");
  const [slug, setSlug] = useState("nexmint");
  const [website, setWebsite] = useState("nexmint.com.br");

  return (
    <Card className="border-[#E5E7EB] rounded-xl">
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold text-[#1A2332] mb-6">
          Identidade da Organização
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Logo Upload */}
          <div className="space-y-4">
            <Label className="text-sm font-medium text-[#1A2332]">
              Logo da Organização
            </Label>
            <div className="border-2 border-dashed border-[#E5E7EB] rounded-xl p-8 text-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                  <ImageIcon className="h-6 w-6 text-gray-400" />
                </div>
                <div>
                  <p className="text-sm text-[#1A2332] font-medium">
                    Arraste seu logo ou clique para enviar
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    PNG, JPG até 2MB
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-2 border-[#1ABC9C] text-[#1ABC9C] hover:bg-[#E8FAF6]"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Enviar Logo
                </Button>
              </div>
            </div>
          </div>

          {/* Current Logo Preview */}
          <div className="space-y-4">
            <Label className="text-sm font-medium text-[#1A2332]">
              Logo Atual
            </Label>
            <div className="w-20 h-20 rounded-xl bg-gray-200 flex items-center justify-center">
              <ImageIcon className="h-8 w-8 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="company-name" className="text-sm font-medium text-[#1A2332]">
              Nome da Empresa
            </Label>
            <Input
              id="company-name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="border-[#E5E7EB] focus:border-[#1ABC9C] focus:ring-[#1ABC9C]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="slug" className="text-sm font-medium text-[#1A2332]">
              Slug do Portal
            </Label>
            <Input
              id="slug"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="border-[#E5E7EB] focus:border-[#1ABC9C] focus:ring-[#1ABC9C]"
            />
            <p className="text-xs text-[#1ABC9C]">
              Seus clientes acessarão: portal.taskflow.com.br/{slug}
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="website" className="text-sm font-medium text-[#1A2332]">
              Site
            </Label>
            <Input
              id="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="border-[#E5E7EB] focus:border-[#1ABC9C] focus:ring-[#1ABC9C]"
            />
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <Button className="bg-[#1ABC9C] hover:bg-[#17a589] text-white">
            Salvar Alterações
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
