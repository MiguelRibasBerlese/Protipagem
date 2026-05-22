"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Check, Shield, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

function getPasswordStrength(password: string): { level: number; label: string; color: string } {
  if (password.length === 0) return { level: 0, label: "", color: "bg-muted" };
  if (password.length < 6) return { level: 1, label: "Fraca", color: "bg-red-500" };
  if (password.length < 10) return { level: 2, label: "Média", color: "bg-yellow-500" };
  return { level: 3, label: "Forte", color: "bg-green-500" };
}

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);

  const strength = getPasswordStrength(password);

  return (
    <div className="min-h-screen flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-[40%] bg-[#1A2332] text-white flex-col justify-between p-10">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#1ABC9C] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">TF</span>
            </div>
            <span className="font-bold text-xl">MintBoard</span>
          </div>
          <span className="text-[#1ABC9C] text-sm ml-10">by NexMint Labs</span>
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-bold leading-tight">
            Comece grátis.<br />
            Sem cartão de crédito.
          </h1>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 text-sm text-gray-300">
            <div className="w-8 h-8 bg-[#1ABC9C]/20 rounded-full flex items-center justify-center">
              <Shield className="w-4 h-4 text-[#1ABC9C]" />
            </div>
            <span>14 dias grátis sem compromisso</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-300">
            <div className="w-8 h-8 bg-[#1ABC9C]/20 rounded-full flex items-center justify-center">
              <Clock className="w-4 h-4 text-[#1ABC9C]" />
            </div>
            <span>Cancele quando quiser</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-300">
            <div className="w-8 h-8 bg-[#1ABC9C]/20 rounded-full flex items-center justify-center">
              <MessageCircle className="w-4 h-4 text-[#1ABC9C]" />
            </div>
            <span>Suporte via WhatsApp incluído</span>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-10 bg-white">
        <div className="w-full max-w-md space-y-6">
          {/* Mobile Logo */}
          <div className="lg:hidden flex flex-col items-center mb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#1ABC9C] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">MB</span>
              </div>
              <span className="font-bold text-xl text-[#1A2332]">MintBoard</span>
            </div>
          </div>

          <div className="text-center lg:text-left">
            <h2 className="text-[28px] font-bold text-[#1A2332]">Criar sua conta</h2>
            <p className="text-[#6B7280] mt-1">Configure sua agência em menos de 2 minutos</p>
          </div>

          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Seu nome completo</Label>
              <Input
                id="name"
                type="text"
                placeholder="João Silva"
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="company">Nome da sua empresa / agência</Label>
              <Input
                id="company"
                type="text"
                placeholder="Agência Digital"
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">E-mail profissional</Label>
              <Input
                id="email"
                type="email"
                placeholder="voce@suaagencia.com.br"
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Mínimo 8 caracteres"
                  className="h-11 pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {password.length > 0 && (
                <div className="space-y-1">
                  <div className="flex gap-1 h-1">
                    <div className={`flex-1 rounded-full ${strength.level >= 1 ? strength.color : "bg-muted"}`} />
                    <div className={`flex-1 rounded-full ${strength.level >= 2 ? strength.color : "bg-muted"}`} />
                    <div className={`flex-1 rounded-full ${strength.level >= 3 ? strength.color : "bg-muted"}`} />
                  </div>
                  <p className={`text-xs ${strength.level === 1 ? "text-red-500" : strength.level === 2 ? "text-yellow-600" : "text-green-600"}`}>
                    {strength.label}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-start gap-2">
              <Checkbox
                id="terms"
                checked={agreed}
                onCheckedChange={(checked) => setAgreed(checked as boolean)}
                className="mt-0.5"
              />
              <Label htmlFor="terms" className="text-sm font-normal text-[#6B7280] leading-tight">
                Concordo com os{" "}
                <Link href="/termos" className="text-[#1ABC9C] hover:underline">
                  Termos de Uso
                </Link>{" "}
                e{" "}
                <Link href="/privacidade" className="text-[#1ABC9C] hover:underline">
                  Política de Privacidade
                </Link>
              </Label>
            </div>

            <Button
              type="submit"
              className="w-full h-11 bg-[#1ABC9C] hover:bg-[#17a589] text-white font-bold"
              disabled={!agreed}
            >
              Criar conta grátis
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-[#6B7280]">ou</span>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full h-11 font-medium"
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Registrar com Google
          </Button>

          <p className="text-center text-sm text-[#6B7280]">
            Já tem uma conta?{" "}
            <Link href="/" className="text-[#1ABC9C] font-medium hover:underline">
              Entrar
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
