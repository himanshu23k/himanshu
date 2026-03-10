import { loadThinkingConfig } from "@/lib/contentLoader";

export default function ThinkingTab() {
  const { data } = loadThinkingConfig();
  const { title } = data;

  return (
    <div className="max-w-3xl">
      {/* Section Title */}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight mb-12 lg:mb-16">
        <span className="text-gray-400 italic">{title.prefix}</span>{" "}
        <span className="text-white font-semibold">{title.emphasis1}</span>{" "}
        <span className="text-gray-400 italic">{title.connector}</span>{" "}
        <span className="text-white font-semibold">{title.emphasis2}</span>{" "}
        <span className="text-gray-400">{title.suffix}</span>
      </h2>

      <div className="space-y-16">
        {/* How I decide */}
        <div>
          <h3 className="text-xl lg:text-2xl font-semibold text-white mb-6">
            {data.howIDecide.title}
          </h3>
          <ul className="space-y-2.5">
            {data.howIDecide.heuristics.map((heuristic, index) => (
              <li key={index} className="text-base lg:text-lg text-gray-300 leading-relaxed">
                {heuristic}
              </li>
            ))}
          </ul>
        </div>

        {/* What I don't optimize for */}
        <div>
          <h3 className="text-xl lg:text-2xl font-semibold text-white mb-6">
            {data.whatIDontOptimizeFor.title}
          </h3>
          <ul className="space-y-2.5">
            {data.whatIDontOptimizeFor.items.map((item, index) => (
              <li key={index} className="text-base lg:text-lg text-gray-300 leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
