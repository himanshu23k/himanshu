import { loadWorkPreviewConfig } from "@/lib/contentLoader";
import CurtainDecisionCard from "@/components/shared/CurtainDecisionCard";

export default function WhatIveBuiltTab() {
  const { data } = loadWorkPreviewConfig();
  const { title } = data;

  return (
    <div>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight mb-12 lg:mb-16 max-w-4xl">
        <span className="text-gray-400 italic">{title.prefix}</span>{" "}
        <span className="text-white font-semibold">{title.emphasis1}</span>{" "}
        <span className="text-gray-400 italic">{title.connector}</span>{" "}
        <span className="text-white font-semibold">{title.emphasis2}</span>{" "}
        <span className="text-gray-400">{title.suffix}</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {data.highlights.map((highlight, index) => (
          <CurtainDecisionCard key={`${highlight.id}-${index}`} highlight={highlight} />
        ))}
      </div>
    </div>
  );
}
