import { Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      initials: "RM",
      name: "Ricardo Mendes",
      company: "Agência Bloom",
      color: "bg-blue-500",
      quote: "Paramos de usar WhatsApp para atualizar cliente. O portal do MintBoard profissionalizou completamente nossa entrega.",
    },
    {
      initials: "CA",
      name: "Camila Alves",
      company: "Studio Criativo",
      color: "bg-purple-500",
      quote: "A IA que gera resumo do projeto é incrível. Economizo 2 horas por semana só nisso.",
    },
    {
      initials: "FS",
      name: "Felipe Santos",
      company: "WebMasters BR",
      color: "bg-[#1ABC9C]",
      quote: "Finalmente uma ferramenta brasileira que entende agência. Suporte via WhatsApp é diferencial enorme.",
    },
  ];

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl lg:text-4xl font-bold text-[#1A2332] text-center mb-12">
          O que dizem as agências que usam MintBoard
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-white border border-gray-200 rounded-xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-full ${testimonial.color} flex items-center justify-center`}>
                  <span className="text-white font-semibold">{testimonial.initials}</span>
                </div>
                <div>
                  <p className="font-semibold text-[#1A2332]">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.company}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-gray-600">&quot;{testimonial.quote}&quot;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
