import { loadHeroConfig } from "@/lib/contentLoader";

export default function ValueSection() {
  const { data } = loadHeroConfig();
  const { valueProposition, principles } = data;

  return (
    <section className="relative z-20 py-20 lg:py-28 bg-gradient-to-b from-gray-100 to-gray-50">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        {/* Value Proposition Statement */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight mb-16 lg:mb-20 max-w-4xl">
          <span className="text-gray-400 italic">{valueProposition.prefix}</span>{" "}
          <span className="text-gray-900 font-semibold">{valueProposition.emphasis1}</span>{" "}
          <span className="text-gray-400 italic">{valueProposition.connector}</span>{" "}
          <span className="text-gray-900 font-semibold">{valueProposition.emphasis2}</span>{" "}
          <span className="text-gray-400">{valueProposition.suffix}</span>
        </h2>

        {/* Principle Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {principles.map((principle, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 lg:p-8 border border-gray-200/50 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-3">
                {principle.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
