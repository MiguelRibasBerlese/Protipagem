export function SocialProof() {
  const companies = [
    "Agência Bloom",
    "Studio Criativo",
    "WebMasters BR",
    "Digital House",
    "Pixel Agency",
  ];

  return (
    <section className="bg-[#F4F6F8] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-gray-400 mb-8">
          Usado por agências em todo o Brasil
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
          {companies.map((company) => (
            <span
              key={company}
              className="text-lg font-semibold text-gray-300 hover:text-gray-400 transition-colors"
            >
              {company}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
