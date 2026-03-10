import { useState } from "react";
import { Link } from "react-router-dom";
import type { WorkHighlight } from "@/types/content";

interface DecisionCardProps {
  highlight: WorkHighlight;
  isDark?: boolean;
}

export default function DecisionCard({ highlight, isDark = false }: DecisionCardProps) {
  const [showComingSoon, setShowComingSoon] = useState(false);
  const isComingSoon = highlight.status === "coming-soon";

  const CardContent = () => (
    <div className="flex flex-col lg:flex-row lg:gap-8 lg:h-[50vh]">
      {/* Image placeholder - 60% width on desktop */}
      <div className={`aspect-[16/9] lg:aspect-auto lg:h-full rounded-lg overflow-hidden mb-6 lg:mb-0 lg:w-[60%] lg:flex-shrink-0 ${
        isDark ? "bg-dark-600" : "bg-gray-100"
      }`}>
        <div className={`w-full h-full flex items-center justify-center ${
          isDark 
            ? "bg-gradient-to-br from-dark-600 to-dark-700" 
            : "bg-gradient-to-br from-gray-100 to-gray-200"
        }`}>
          <span className={`text-sm ${isDark ? "text-gray-500" : "text-gray-400"}`}>
            {highlight.image.alt}
          </span>
        </div>
      </div>

      {/* Content - 40% width on desktop */}
      <div className="lg:w-[40%] lg:max-w-[40%] lg:flex-shrink-0 lg:flex lg:flex-col lg:h-full lg:overflow-y-auto lg:overflow-x-hidden lg:min-h-0 lg:py-4">
        {/* Role & Company */}
        <div className="flex items-center gap-2 mb-3">
          <span className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
            {highlight.role}
          </span>
          <span className={isDark ? "text-gray-600" : "text-gray-300"}>·</span>
          <span className={`text-sm ${isDark ? "text-gray-400" : "text-gray-500"}`}>
            {highlight.company}
          </span>
          {isComingSoon && (
            <span className={`ml-2 px-2 py-0.5 text-xs font-medium rounded ${
              isDark 
                ? "text-gray-400 bg-white/5" 
                : "text-gray-500 bg-gray-100"
            }`}>
              Coming soon
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className={`font-semibold text-xl lg:text-2xl mb-4 break-words w-full max-w-full ${
          isDark ? "text-white" : "text-gray-900"
        }`}>
          {highlight.title}
        </h3>

        {/* Decision Hook */}
        <p className={`text-base lg:text-lg leading-relaxed mb-4 break-words w-full max-w-full overflow-wrap-anywhere ${
          isDark ? "text-gray-300" : "text-gray-700"
        }`}>
          {highlight.decisionHook}
        </p>

        {/* Why It Mattered */}
        <p className={`text-sm italic break-words w-full max-w-full ${isDark ? "text-gray-500" : "text-gray-500"}`}>
          {highlight.whyItMattered}
        </p>

        {/* Link */}
        <div className="mt-6">
          <span className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${
            isComingSoon 
              ? isDark ? "text-gray-500" : "text-gray-400"
              : isDark ? "text-accent-400 hover:text-accent-500" : "text-accent-600 hover:text-accent-700"
          }`}>
            {isComingSoon ? "Story coming soon" : "View decision story"}
            {!isComingSoon && (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            )}
          </span>
        </div>
      </div>
    </div>
  );

  // Coming soon modal
  const ComingSoonModal = () => (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
      onClick={() => setShowComingSoon(false)}
    >
      <div 
        className={`rounded-xl p-6 max-w-md w-full shadow-xl ${
          isDark ? "bg-dark-700" : "bg-white"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className={`font-semibold text-lg mb-2 ${isDark ? "text-white" : "text-gray-900"}`}>
          {highlight.title}
        </h3>
        <p className={`text-sm mb-4 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
          {highlight.decisionHook}
        </p>
        <p className={`text-sm italic mb-6 ${isDark ? "text-gray-500" : "text-gray-500"}`}>
          Full story coming soon.
        </p>
        <button
          onClick={() => setShowComingSoon(false)}
          className={`w-full py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
            isDark 
              ? "bg-white/10 hover:bg-white/20 text-white" 
              : "bg-gray-100 hover:bg-gray-200 text-gray-700"
          }`}
        >
          Close
        </button>
      </div>
    </div>
  );

  if (isComingSoon) {
    return (
      <>
        <article 
          className="cursor-pointer group"
          onClick={() => setShowComingSoon(true)}
        >
          <CardContent />
        </article>
        {showComingSoon && <ComingSoonModal />}
      </>
    );
  }

  return (
    <Link to={highlight.decisionLink} className="block group">
      <article>
        <CardContent />
      </article>
    </Link>
  );
}
