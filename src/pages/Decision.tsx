import { useParams, Navigate } from "react-router-dom";
import { loadDecisionConfig } from "@/lib/contentLoader";
import DecisionStory from "@/components/decisions/DecisionStory";

export default function Decision() {
  const { decisionId } = useParams<{ decisionId: string }>();
  
  if (!decisionId) {
    return <Navigate to="/" replace />;
  }

  const decision = loadDecisionConfig(decisionId);

  if (!decision) {
    return (
      <div className="py-24">
        <div className="max-w-content mx-auto px-6 lg:px-8 text-center">
          <h1 className="text-2xl font-semibold text-gray-900 mb-4">
            Decision story not found
          </h1>
          <p className="text-gray-600 mb-8">
            The decision story you're looking for doesn't exist.
          </p>
          <a 
            href="/"
            className="text-accent-600 hover:text-accent-700 font-medium"
          >
            ← Back to home
          </a>
        </div>
      </div>
    );
  }

  return <DecisionStory decision={decision} />;
}
