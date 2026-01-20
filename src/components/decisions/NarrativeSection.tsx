import type { DecisionNarrative } from "@/types/content";

interface NarrativeSectionProps {
  narrative: DecisionNarrative;
  whyItMattered: string;
}

export default function NarrativeSection({ narrative, whyItMattered }: NarrativeSectionProps) {
  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-3xl space-y-12">
        
        {/* Context */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Context</h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            {narrative.context}
          </p>
        </div>

        {/* Why It Mattered */}
        <div className="bg-accent-600/5 border-l-4 border-accent-600 pl-6 py-4">
          <p className="text-gray-700 font-medium italic">
            {whyItMattered}
          </p>
        </div>

        {/* Tension */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">The Tension</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">
                What could have failed
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {narrative.tension.whatCouldHaveFailed}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">
                Resistance faced
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {narrative.tension.leadershipResistance}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">
                Trade-off accepted
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {narrative.tension.tradeOffAccepted}
              </p>
            </div>
          </div>
        </div>

        {/* The Decision */}
        <div className="bg-gray-900 text-white rounded-xl p-6 lg:p-8">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
            The Decision
          </h2>
          <p className="text-xl lg:text-2xl font-medium">
            {narrative.decision}
          </p>
        </div>

        {/* Alternatives Rejected */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Alternatives Rejected</h2>
          <div className="space-y-4">
            {narrative.alternativesRejected.map((alt, index) => (
              <div 
                key={index}
                className="border border-gray-200 rounded-lg p-4"
              >
                <p className="text-gray-900 font-medium mb-2">
                  {alt.option}
                </p>
                <p className="text-gray-500 text-sm">
                  {alt.whyRejected}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Accepted */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Risk Accepted</h2>
          <p className="text-gray-700 leading-relaxed">
            {narrative.riskAccepted}
          </p>
        </div>

        {/* Outcome */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Outcome</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500 mb-1">Coverage</p>
              <p className="text-gray-900 font-semibold text-lg">
                {narrative.outcome.coverage}
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm text-gray-500 mb-1">Accuracy</p>
              <p className="text-gray-900 font-semibold text-lg">
                {narrative.outcome.accuracy}
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 col-span-2">
              <p className="text-sm text-gray-500 mb-1">Cost Impact</p>
              <p className="text-gray-900 font-semibold text-lg">
                {narrative.outcome.costImpact}
              </p>
            </div>
          </div>
          <p className="text-gray-700 mt-4 leading-relaxed">
            {narrative.outcome.systemEffect}
          </p>
        </div>

        {/* Long-term Effect */}
        <div className="pt-8 border-t border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Long-term Effect</h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            {narrative.longTermEffect}
          </p>
        </div>

      </div>
    </section>
  );
}
