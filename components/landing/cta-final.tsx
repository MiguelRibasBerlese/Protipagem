import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CTAFinal() {
  return (
    <section className="bg-[#1A2332] py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
          Pronto para profissionalizar sua agência?
        </h2>
        <p className="text-white/70 mb-8 text-lg">
          Comece hoje. Configure em 5 minutos. Impressione seus clientes amanhã.
        </p>
        <Button 
          size="lg" 
          className="bg-[#1ABC9C] hover:bg-[#16A085] text-white text-base px-8 py-6 rounded-xl mb-6"
          asChild
        >
          <Link href="/register">Começar 14 dias grátis</Link>
        </Button>
        <p className="text-white/50 text-sm">
          Sem cartão · Cancele quando quiser · Suporte via WhatsApp
        </p>
      </div>
    </section>
  );
}
