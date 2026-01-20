import type { DecisionStoryConfig } from "@/types/content";
import TldrSection from "./TldrSection";
import NarrativeSection from "./NarrativeSection";

interface DecisionStoryProps {
  decision: DecisionStoryConfig;
}

export default function DecisionStory({ decision }: DecisionStoryProps) {
  const hasNarrative = decision.narrative !== undefined;

  return (
    <article className="py-12 lg:py-16">
      <div className="max-w-content mx-auto px-6 lg:px-8">
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-8 max-w-3xl">
          {decision.title}
        </h1>

        {/* TL;DR */}
        <TldrSection 
          tldr={decision.tldr}
          role={decision.role}
          company={decision.company}
          period={decision.period}
        />

        {/* Full Narrative */}
        {hasNarrative && decision.narrative && (
          <NarrativeSection 
            narrative={decision.narrative}
            whyItMattered={decision.whyItMattered}
          />
        )}

        {/* Coming Soon State */}
        {!hasNarrative && (
          <section className="py-12 lg:py-16">
            <div className="max-w-3xl">
              <div className="bg-gray-50 rounded-xl p-8 text-center">
                <p className="text-gray-600 mb-2">
                  Full story coming soon.
                </p>
                <p className="text-gray-500 text-sm">
                  {decision.whyItMattered}
                </p>
              </div>
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
