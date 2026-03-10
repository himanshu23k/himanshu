/**
 * Content Type Definitions
 * All types for JSON content configuration
 */

// ============================================================================
// Common Types
// ============================================================================

export interface MediaAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

// ============================================================================
// Page Configuration
// ============================================================================

export interface PageMetadata {
  canonicalUrl: string;
  ogImage: string;
  keywords: string[];
}

export interface PageSection {
  id: string;
  component: string;
  order: number;
  ref: string;
}

export interface PageConfig {
  pageId: string;
  title: string;
  description: string;
  metadata: PageMetadata;
  sections: PageSection[];
}

// ============================================================================
// Hero Component
// ============================================================================

export interface OperatingPrinciple {
  title: string;
  description: string;
}

export interface CompanyLogo {
  name: string;
  logo: string;
  alt: string;
}

export interface HeroHeadline {
  prefix: string;
  emphasis: string[];
  suffix: string;
}

export interface ValueProposition {
  prefix: string;
  emphasis1: string;
  connector: string;
  emphasis2: string;
  suffix: string;
}

export interface HeroData {
  name: string;
  headline: HeroHeadline;
  roles: string[];
  profileImage: MediaAsset;
  companyLogos: CompanyLogo[];
  valueProposition: ValueProposition;
  principles: OperatingPrinciple[];
}

export interface HeroConfig {
  componentId: string;
  data: HeroData;
}

// ============================================================================
// Work Preview Component
// ============================================================================

export type WorkStatus = "available" | "coming-soon";

export interface WorkHighlight {
  id: string;
  role: string;
  company: string;
  title: string;
  decisionHook: string;
  whyItMattered: string;
  image: MediaAsset;
  decisionLink: string;
  status: WorkStatus;
}

export interface SectionTitle {
  prefix: string;
  emphasis1: string;
  connector: string;
  emphasis2: string;
  suffix: string;
}

export interface WorkPreviewData {
  title: SectionTitle;
  highlights: WorkHighlight[];
}

export interface WorkPreviewConfig {
  componentId: string;
  data: WorkPreviewData;
}

// ============================================================================
// Thinking Component
// ============================================================================

export interface ThinkingData {
  title: SectionTitle;
  howIDecide: {
    title: string;
    heuristics: string[];
  };
  whatIDontOptimizeFor: {
    title: string;
    items: string[];
  };
}

export interface ThinkingConfig {
  componentId: string;
  data: ThinkingData;
}

// ============================================================================
// Background Component
// ============================================================================

export interface TimelineMetric {
  value: string;
  label: string;
}

export interface TimelineWorkEntry {
  role: string;
  company: string;
  duration: string;
  businessImpact?: string;
  highlights: string[];
  metrics?: TimelineMetric[];
}

export interface TimelineRecognitionEntry {
  title: string;
  year: string;
  description?: string;
}

export interface TimelineEducationEntry {
  degree: string;
  institution: string;
  period: string;
}

export interface TimelineExplorationEntry {
  title: string;
  description: string;
}

/** URL only, or { src: full-size URL, preview?: thumbnail URL }. */
export type TimelineImageEntry = string | { src: string; preview?: string };

export interface TimelinePeriod {
  period: string;
  narrative?: string;
  images?: TimelineImageEntry[];
  work?: TimelineWorkEntry[];
  recognition?: TimelineRecognitionEntry[];
  education?: TimelineEducationEntry[];
  explorations?: TimelineExplorationEntry[];
}

export interface BackgroundProfileIntro {
  name: string;
  title: string;
  description: string;
  imageUrl: string;
  /** Optional direct phone number, e.g. +918699986425 */
  phone?: string;
  /** Optional email for mailto links */
  email?: string;
  /** Optional WhatsApp number, e.g. 8699986425 (no country code) */
  whatsappNumber?: string;
  linkedinUrl?: string;
}

export interface BackgroundSections {
  profileLabel?: string;
  profileSubtitle?: string;
  profileTimelineConnector?: string;
  connectorSubtitle?: string;
  timelineLabel?: string;
  linksLabel?: string;
}

export interface BackgroundData {
  title: SectionTitle;
  intro?: string;
  sections?: BackgroundSections;
  labels?: {
    impact?: string;
    education?: string;
  };
  profileIntro?: BackgroundProfileIntro;
  timeline: TimelinePeriod[];
  links: {
    linkedin: string;
    email: string;
  };
}

export interface BackgroundConfig {
  componentId: string;
  data: BackgroundData;
}

// ============================================================================
// Decision Story
// ============================================================================

export interface DecisionTldr {
  decision: string;
  outcome: string;
  readTime: string;
}

export interface DecisionTension {
  whatCouldHaveFailed: string;
  leadershipResistance: string;
  tradeOffAccepted: string;
}

export interface AlternativeRejected {
  option: string;
  whyRejected: string;
}

export interface DecisionOutcome {
  coverage: string;
  accuracy: string;
  costImpact: string;
  systemEffect: string;
}

export interface DecisionNarrative {
  context: string;
  tension: DecisionTension;
  decision: string;
  alternativesRejected: AlternativeRejected[];
  riskAccepted: string;
  outcome: DecisionOutcome;
  longTermEffect: string;
}

export interface DecisionStoryConfig {
  decisionId: string;
  title: string;
  role: string;
  company: string;
  period: string;
  status?: WorkStatus;
  tldr: DecisionTldr;
  narrative?: DecisionNarrative;
  whyItMattered: string;
}

// ============================================================================
// Shared Configuration
// ============================================================================

export interface NavigationItem {
  label: string;
  path: string;
  type: "internal" | "external";
}

export interface FooterConfig {
  email: string;
  linkedin: string;
  copyright: string;
}

export interface DefaultsConfig {
  components: {
    hero: { className: string };
    workPreview: { layout: string };
    decisionCard: { showImage: boolean };
  };
  navigation: {
    items: NavigationItem[];
  };
  footer: FooterConfig;
}
