/**
 * Content Loader
 * Loads and resolves content from JSON configuration files
 */

import type {
  PageConfig,
  HeroConfig,
  WorkPreviewConfig,
  DecisionStoryConfig,
  DefaultsConfig,
  ThinkingConfig,
  BackgroundConfig,
} from "@/types/content";

// Import JSON files
import homeConfig from "../../content-config/pages/home.json";
import heroConfig from "../../content-config/components/hero.json";
import workPreviewConfig from "../../content-config/components/workPreview.json";
import thinkingConfig from "../../content-config/components/thinking.json";
import backgroundConfig from "../../content-config/components/background.json";
import aiQualityAuditDecision from "../../content-config/decisions/ai-quality-audit.json";
import telehealthDecision from "../../content-config/decisions/telehealth-system.json";
import defaults from "../../content-config/shared/defaults.json";

// ============================================================================
// Page Configuration
// ============================================================================

const PAGE_CONFIGS: Record<string, PageConfig> = {
  home: homeConfig as PageConfig,
};

export function loadPageConfig(pageId: string): PageConfig | null {
  return PAGE_CONFIGS[pageId] ?? null;
}

// ============================================================================
// Component Configuration
// ============================================================================

const COMPONENT_CONFIGS = {
  "hero-home": heroConfig as HeroConfig,
  "workPreview-selected": workPreviewConfig as WorkPreviewConfig,
};

export function loadHeroConfig(): HeroConfig {
  return COMPONENT_CONFIGS["hero-home"];
}

export function loadWorkPreviewConfig(): WorkPreviewConfig {
  return COMPONENT_CONFIGS["workPreview-selected"];
}

export function loadThinkingConfig(): ThinkingConfig {
  return thinkingConfig as ThinkingConfig;
}

export function loadBackgroundConfig(): BackgroundConfig {
  return backgroundConfig as BackgroundConfig;
}

// ============================================================================
// Decision Stories
// ============================================================================

const DECISION_CONFIGS: Record<string, DecisionStoryConfig> = {
  "ai-quality-audit": aiQualityAuditDecision as DecisionStoryConfig,
  "telehealth-system": telehealthDecision as DecisionStoryConfig,
};

export function loadDecisionConfig(decisionId: string): DecisionStoryConfig | null {
  return DECISION_CONFIGS[decisionId] ?? null;
}

export function getAllDecisionIds(): string[] {
  return Object.keys(DECISION_CONFIGS);
}

// ============================================================================
// Shared Configuration
// ============================================================================

export function loadDefaults(): DefaultsConfig {
  return defaults as DefaultsConfig;
}

export function getNavigationItems() {
  return (defaults as DefaultsConfig).navigation.items;
}

export function getFooterConfig() {
  return (defaults as DefaultsConfig).footer;
}
