import Link from "next/link";
import { Sparkles, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8FAF6] text-[#1ABC9C] text-sm font-medium mb-8">
            <Sparkles className="w-4 h-4" />
            <span>IA integrada com Claude</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1A2332] leading-tight mb-6">
            <span className="block">Sua equipe entrega.</span>
            <span className="block font-semibold">Seu cliente acompanha.</span>
            <span className="block text-[#1ABC9C]">Você cresce.</span>
          </h1>

          {/* Subtext */}
          <p className="max-w-2xl mx-auto text-lg text-gray-500 mb-10">
            O único sistema de gestão de projetos brasileiro com portal do cliente nativo, 
            IA integrada e controle financeiro — tudo em um lugar, em BRL.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <Button 
              size="lg" 
              className="bg-[#1ABC9C] hover:bg-[#16A085] text-white text-base px-8 py-6 rounded-xl"
              asChild
            >
              <Link href="/register">Começar 14 dias grátis</Link>
            </Button>
            <Button 
              variant="ghost" 
              size="lg" 
              className="text-gray-600 hover:text-[#1A2332] text-base gap-2"
            >
              <Play className="w-5 h-5" />
              Ver demonstração
            </Button>
          </div>

          {/* Trust line */}
          <p className="text-sm text-gray-400">
            Sem cartão de crédito · Cancele quando quiser · Suporte via WhatsApp
          </p>
        </div>

        {/* Hero Mockup */}
        <div className="mt-16 max-w-5xl mx-auto">
          <div className="relative rounded-xl border border-gray-200 shadow-2xl overflow-hidden bg-white">
            {/* Browser Frame */}
            <div className="flex items-center gap-2 px-4 py-3 bg-gray-100 border-b border-gray-200">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400" />
                <span className="w-3 h-3 rounded-full bg-yellow-400" />
                <span className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 bg-white rounded-md text-xs text-gray-400 border border-gray-200">
                  app.mintboard.com.br
                </div>
              </div>
            </div>
            
            {/* Dashboard Mockup */}
            <div className="flex h-[400px] lg:h-[500px]">
              {/* Sidebar */}
              <div className="w-16 lg:w-56 bg-[#1A2332] p-4 hidden sm:block">
                <div className="flex items-center gap-2 mb-8">
                  <div className="w-8 h-8 rounded-lg bg-[#1ABC9C] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">M</span>
                  </div>
                  <span className="text-white font-semibold text-sm hidden lg:block">MintBoard</span>
                </div>
                <div className="space-y-2">
                  {["Dashboard", "Projetos", "Tarefas", "Financeiro", "Equipe"].map((item, i) => (
                    <div 
                      key={item}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
                        i === 0 
                          ? "bg-[#1ABC9C]/20 text-[#1ABC9C] border-l-2 border-[#1ABC9C]" 
                          : "text-gray-400"
                      }`}
                    >
                      <div className="w-4 h-4 rounded bg-current opacity-40" />
                      <span className="hidden lg:block">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Content Area */}
              <div className="flex-1 bg-gray-50 p-4 lg:p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="h-6 w-32 bg-gray-200 rounded mb-2" />
                    <div className="h-4 w-48 bg-gray-100 rounded" />
                  </div>
                  <div className="h-10 w-28 bg-[#1ABC9C] rounded-lg" />
                </div>
                
                {/* Stats Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  {[
                    { color: "#1ABC9C", value: "12" },
                    { color: "#F59E0B", value: "5" },
                    { color: "#3B82F6", value: "R$ 45k" },
                    { color: "#8B5CF6", value: "98%" },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white rounded-xl p-4 border border-gray-100">
                      <div className="w-8 h-8 rounded-lg mb-2" style={{ backgroundColor: `${stat.color}20` }}>
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="w-4 h-4 rounded" style={{ backgroundColor: stat.color }} />
                        </div>
                      </div>
                      <div className="h-5 w-12 bg-gray-200 rounded mb-1" />
                      <div className="h-3 w-16 bg-gray-100 rounded" />
                    </div>
                  ))}
                </div>
                
                {/* Project Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {[1, 2].map((i) => (
                    <div key={i} className="bg-white rounded-xl p-4 border border-gray-100">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-[#1ABC9C]/20" />
                        <div>
                          <div className="h-4 w-24 bg-gray-200 rounded mb-1" />
                          <div className="h-3 w-16 bg-gray-100 rounded" />
                        </div>
                      </div>
                      <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[#1ABC9C] rounded-full" 
                          style={{ width: `${40 + i * 25}%` }} 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
