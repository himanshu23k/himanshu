import type { DecisionTldr } from "@/types/content";

interface TldrSectionProps {
  tldr: DecisionTldr;
  role: string;
  company: string;
  period: string;
}

export default function TldrSection({ tldr, role, company, period }: TldrSectionProps) {
  return (
    <section className="py-8 lg:py-12 border-b border-gray-200">
      <div className="max-w-3xl">
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-2 mb-6 text-sm text-gray-500">
          <span>{role}</span>
          <span className="text-gray-300">·</span>
          <span>{company}</span>
          <span className="text-gray-300">·</span>
          <span>{period}</span>
          <span className="text-gray-300">·</span>
          <span className="text-gray-400">{tldr.readTime}</span>
        </div>

        {/* TL;DR */}
        <div className="bg-gray-50 rounded-xl p-6 lg:p-8">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-4">
            TL;DR
          </h2>
          
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500 mb-1">Decision</p>
              <p className="text-gray-900 font-medium text-lg">
                {tldr.decision}
              </p>
            </div>
            
            <div>
              <p className="text-sm text-gray-500 mb-1">Outcome</p>
              <p className="text-gray-900 font-medium text-lg">
                {tldr.outcome}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
