import { X, Check, ArrowDown } from "lucide-react";

export function ProblemSolution() {
  const problems = [
    {
      title: "Clientes ligando para saber o status",
      description: "Sem visibilidade, você vira o suporte do projeto",
    },
    {
      title: "WhatsApp para tudo",
      description: "Updates perdidos, aprovações sem registro, retrabalho constante",
    },
    {
      title: "Excel para o financeiro",
      description: "Sem visão de rentabilidade, inadimplência invisível",
    },
  ];

  const solutions = [
    {
      title: "Portal do cliente nativo",
      description: "Seu cliente acompanha em tempo real, aprova entregas e se comunica — tudo com sua marca",
    },
    {
      title: "IA que trabalha por você",
      description: "Resumos automáticos, alertas de risco e sugestões de tarefas com Claude AI",
    },
    {
      title: "Financeiro integrado",
      description: "Parcelas, status de pagamento e visão de caixa dentro do próprio projeto",
    },
  ];

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Problem Section */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest text-[#1ABC9C] uppercase mb-4">
            O Problema
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1A2332]">
            Você usa 4 ferramentas onde deveria usar 1
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {problems.map((problem, i) => (
            <div
              key={i}
              className="bg-red-50 border border-red-100 rounded-xl p-6"
            >
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center mb-4">
                <X className="w-5 h-5 text-red-500" />
              </div>
              <h3 className="font-semibold text-[#1A2332] mb-2">{problem.title}</h3>
              <p className="text-sm text-gray-500">{problem.description}</p>
            </div>
          ))}
        </div>

        {/* Arrow Divider */}
        <div className="flex justify-center mb-16">
          <div className="w-12 h-12 rounded-full bg-[#E8FAF6] flex items-center justify-center">
            <ArrowDown className="w-6 h-6 text-[#1ABC9C]" />
          </div>
        </div>

        {/* Solution Section */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest text-[#1ABC9C] uppercase mb-4">
            A Solução
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1A2332]">
            MintBoard centraliza tudo em um único hub
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {solutions.map((solution, i) => (
            <div
              key={i}
              className="bg-[#E8FAF6] border border-[#1ABC9C]/20 rounded-xl p-6"
            >
              <div className="w-10 h-10 rounded-full bg-[#1ABC9C]/20 flex items-center justify-center mb-4">
                <Check className="w-5 h-5 text-[#1ABC9C]" />
              </div>
              <h3 className="font-semibold text-[#1A2332] mb-2">{solution.title}</h3>
              <p className="text-sm text-gray-500">{solution.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
