import { Check, Sparkles } from "lucide-react";

export function Features() {
  return (
    <section id="funcionalidades" className="py-20 lg:py-28">
      {/* Feature 1 - Kanban */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Left */}
            <div className="order-2 lg:order-1">
              <div className="rounded-xl border border-gray-200 shadow-lg overflow-hidden bg-white">
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-100 border-b border-gray-200">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                </div>
                <div className="p-4 bg-gray-50">
                  <div className="flex gap-4 overflow-hidden">
                    {["A Fazer", "Em Progresso", "Concluído"].map((col, i) => (
                      <div key={col} className="flex-1 min-w-[140px]">
                        <div className="flex items-center gap-2 mb-3">
                          <div className={`w-2 h-2 rounded-full ${
                            i === 0 ? "bg-gray-400" : i === 1 ? "bg-[#1ABC9C]" : "bg-green-500"
                          }`} />
                          <span className="text-xs font-medium text-gray-600">{col}</span>
                        </div>
                        <div className="space-y-2">
                          {[1, 2].map((card) => (
                            <div key={card} className="bg-white rounded-lg p-3 border border-gray-100 shadow-sm">
                              <div className="h-3 w-20 bg-gray-200 rounded mb-2" />
                              <div className="h-2 w-16 bg-gray-100 rounded mb-3" />
                              <div className="flex items-center gap-2">
                                <div className="w-5 h-5 rounded-full bg-[#1ABC9C]/20" />
                                <div className="h-2 w-10 bg-gray-100 rounded" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Text Right */}
            <div className="order-1 lg:order-2">
              <span className="inline-block text-xs font-semibold tracking-widest text-[#1ABC9C] uppercase mb-4">
                Gestão de Projetos
              </span>
              <h3 className="text-3xl font-bold text-[#1A2332] mb-4">
                Kanban, Lista, Calendário e Timeline
              </h3>
              <p className="text-gray-500 mb-6">
                Visualize seus projetos do jeito que preferir. Drag-and-drop intuitivo, 
                prioridades visuais e subtarefas — tudo sincronizado em tempo real com sua equipe.
              </p>
              <ul className="space-y-3">
                {[
                  "Múltiplas visualizações sincronizadas",
                  "Prioridades e tags customizáveis",
                  "Histórico completo de alterações",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#E8FAF6] flex items-center justify-center">
                      <Check className="w-3 h-3 text-[#1ABC9C]" />
                    </div>
                    <span className="text-sm text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Feature 2 - Portal do Cliente */}
      <div id="portal" className="bg-[#E8FAF6] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Left */}
            <div>
              <span className="inline-block text-xs font-semibold tracking-widest text-[#1ABC9C] uppercase mb-4">
                Portal do Cliente
              </span>
              <h3 className="text-3xl font-bold text-[#1A2332] mb-4">
                Seu cliente nunca mais vai te ligar para saber o status
              </h3>
              <p className="text-gray-500 mb-6">
                Um link único e personalizado com sua marca. O cliente vê o progresso, 
                aprova entregáveis e se comunica com a equipe — sem precisar de login complicado.
              </p>
              <ul className="space-y-3">
                {[
                  "White-label com sua marca",
                  "Aprovação de entregas integrada",
                  "Chat direto com a equipe",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-white flex items-center justify-center">
                      <Check className="w-3 h-3 text-[#1ABC9C]" />
                    </div>
                    <span className="text-sm text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Image Right */}
            <div>
              <div className="rounded-xl border border-gray-200 shadow-lg overflow-hidden bg-white">
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-100 border-b border-gray-200">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                </div>
                <div className="p-6 bg-white">
                  {/* Portal Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#1ABC9C]" />
                      <span className="text-sm font-medium text-gray-600">Agência Bloom</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gray-200" />
                  </div>
                  {/* Progress */}
                  <div className="bg-[#E8FAF6] rounded-xl p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="h-4 w-32 bg-[#1ABC9C]/30 rounded" />
                      <span className="text-lg font-bold text-[#1ABC9C]">65%</span>
                    </div>
                    <div className="h-3 w-full bg-[#1ABC9C]/20 rounded-full overflow-hidden">
                      <div className="h-full w-[65%] bg-[#1ABC9C] rounded-full" />
                    </div>
                  </div>
                  {/* Deliverables */}
                  <div className="space-y-2">
                    {["Homepage Aprovada", "Blog em Revisão"].map((item, i) => (
                      <div key={item} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            i === 0 ? "bg-green-100" : "bg-amber-100"
                          }`}>
                            <Check className={`w-3 h-3 ${i === 0 ? "text-green-500" : "text-amber-500"}`} />
                          </div>
                          <span className="text-sm text-gray-600">{item}</span>
                        </div>
                        <div className="h-6 w-16 bg-gray-200 rounded" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature 3 - IA */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Left */}
            <div>
              <div className="rounded-xl border border-gray-200 shadow-lg overflow-hidden bg-white">
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-100 border-b border-gray-200">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                </div>
                <div className="p-6 bg-white">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#E8FAF6] flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-[#1ABC9C]" />
                    </div>
                    <div>
                      <div className="h-4 w-24 bg-gray-200 rounded mb-1" />
                      <div className="h-3 w-32 bg-gray-100 rounded" />
                    </div>
                  </div>
                  <div className="bg-[#E8FAF6] rounded-xl p-4 mb-4">
                    <div className="space-y-2">
                      <div className="h-3 w-full bg-[#1ABC9C]/20 rounded" />
                      <div className="h-3 w-4/5 bg-[#1ABC9C]/20 rounded" />
                      <div className="h-3 w-3/4 bg-[#1ABC9C]/20 rounded" />
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-amber-50 border border-amber-100 rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center">
                      <span className="text-amber-500 text-xs">!</span>
                    </div>
                    <div>
                      <div className="h-3 w-32 bg-amber-200 rounded mb-1" />
                      <div className="h-2 w-24 bg-amber-100 rounded" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Text Right */}
            <div>
              <span className="inline-block text-xs font-semibold tracking-widest text-[#1ABC9C] uppercase mb-4">
                Inteligência Artificial
              </span>
              <h3 className="text-3xl font-bold text-[#1A2332] mb-4">
                IA que conhece seus projetos
              </h3>
              <p className="text-gray-500 mb-6">
                Com 1 clique, gere resumos executivos prontos para enviar ao cliente. 
                Receba alertas automáticos de projetos em risco antes que o cliente perceba.
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E8FAF6]">
                <Sparkles className="w-5 h-5 text-[#1ABC9C]" />
                <span className="text-sm font-medium text-[#1ABC9C]">Powered by Claude AI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
