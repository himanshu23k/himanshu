import { loadWorkPreviewConfig } from "@/lib/contentLoader";
import DecisionCard from "@/components/shared/DecisionCard";

export default function WorkPreview() {
  const { data } = loadWorkPreviewConfig();
  const { title } = data;

  return (
    <section id="work-preview" className="relative z-20 py-20 lg:py-28 bg-dark-800">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        {/* Section Title */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight mb-16 lg:mb-20 max-w-4xl">
          <span className="text-gray-400 italic">{title.prefix}</span>{" "}
          <span className="text-white font-semibold">{title.emphasis1}</span>{" "}
          <span className="text-gray-400 italic">{title.connector}</span>{" "}
          <span className="text-white font-semibold">{title.emphasis2}</span>{" "}
          <span className="text-gray-400">{title.suffix}</span>
        </h2>

        {/* Work Highlights */}
        <div className="grid grid-cols-1 gap-12 lg:gap-16">
          {data.highlights.map((highlight) => (
            <DecisionCard key={highlight.id} highlight={highlight} isDark />
          ))}
        </div>
      </div>
    </section>
  );
}
