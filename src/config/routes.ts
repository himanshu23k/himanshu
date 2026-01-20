/**
 * Route Configuration
 */

export const ROUTES = {
  HOME: "/",
  DECISION: "/decisions/:decisionId",
} as const;

export function getDecisionRoute(decisionId: string): string {
  return `/decisions/${decisionId}`;
}
