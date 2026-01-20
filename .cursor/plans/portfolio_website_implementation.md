---
name: Portfolio Website Implementation Plan
overview: Build a proof-of-work portfolio website with JSON-based content system, clean editorial design inspired by uxdesignerstockholm.se, and decision-focused narratives. Responsive design optimized for desktop with excellent mobile experience.
todos: []
---

# Portfolio Website Implementation Plan

## Strategy Reflection

This website transforms your resume into **proof-of-work narratives** that answer:
- What problem was non-obvious?
- What constraint made this hard?
- What trade-off did you consciously accept?
- What system did you design that scaled beyond you?
- What metric, behavior, or outcome changed because of this?

**Content Philosophy:** Decisions over features. Narratives over screenshots. Systems over artifacts.

**Core Positioning (One Dominant Axis):**
> Senior Product Manager building AI-powered systems that scale operations, quality, and growth.

UX and Growth emerge through work — not the headline. This avoids the "covering all bases" signal that reads as insecure.

**Home Page Philosophy:**
Home should **provoke, not explain**. Explanation belongs inside case studies.

## Version 1 Scope

### MUST Ship in V1

1. **Identity/Home Page** (Provocation, not explanation)
   - Positioning: "Senior Product Manager building AI-powered systems that scale operations, quality, and growth."
   - Operating Principles (not generic approaches)
   - 2 work previews with **decision hooks** (not descriptions)

2. **One Flagship Decision Story**
   - AI Quality Audit System (full decision narrative)
   - TL;DR view (30 seconds) + Decision narrative (2-3 minutes)

3. **Content System Foundation**
   - JSON-based content in `content-config/` folder
   - `decisions/` layer for decision-focused content
   - Content loader utility
   - Type-safe content structure

4. **Visual Theme** (Inspired by uxdesignerstockholm.se)
   - Clean, editorial design
   - Minimal, professional aesthetic
   - Strong typography hierarchy
   - Generous white space
   - Neutral color palette
   - Focus on content over decoration

5. **Responsive Design**
   - Desktop-first optimization (ultimate desktop experience)
   - Excellent mobile experience (not just "works on mobile")
   - Touch-friendly interactions
   - Readable typography at all sizes

### SHOULD Defer
- Affiliate system case study (least differentiated)
- Skills chips (feel junior — let work speak)
- Blog routing
- Resume/Contact page
- Full case study pages for all work (structure ready)

## Technical Architecture

**Stack:**
- React 19 + Vite 7 + TypeScript
- React Router
- Tailwind CSS with clean, editorial color palette
- JSON-based content system (all content externalized)

**Project Structure:**
```
content-config/
  pages/
    home.json              # Home page structure
  components/
    hero.json              # Hero component content
    workPreview.json       # Work highlights content
  decisions/               # Decision-focused content (new layer)
    ai-quality-audit.json  # Flagship decision story
    telehealth-system.json # Future decision story
  shared/
    defaults.json          # Default values
    principles.json        # Operating principles
    media.json            # Shared media assets

src/
  components/
    layout/               # Nav, Footer, Layout
    identity/            # Home page components
    decisions/           # Decision story components
    shared/               # Reusable UI primitives
  pages/
    Home.tsx              # Home page
    Decision.tsx          # Decision story page
  lib/
    contentLoader.ts      # Content loading utility
  types/
    content.ts           # Content type definitions
  config/
    routes.ts            # Route definitions
```

## Content Transformation Strategy

### From Resume to Proof-of-Work Narratives

**Example Transformation:**

**Resume Bullet:**
> "Designed and implemented an AI-powered quality audit system, boosting audit coverage from 7% manual reviews to 99.5% automated with 90%+ accuracy"

**Proof-of-Work Narrative:**
```json
{
  "title": "AI-Powered Quality Audit System",
  "problem": "Manual quality audits covered only 7% of consultations, creating inconsistent quality and high fixed costs (~25L INR/month) for doctor reviewers.",
  "constraint": "Needed to maintain 90%+ accuracy while scaling coverage 14x without proportional cost increase.",
  "decision": "Built an AI system that could audit 99.5% of consultations automatically, enabling a flexible gig model for doctors instead of fixed costs.",
  "outcome": "Reduced fixed costs by ~25L INR/month, achieved 99.5% coverage with 90%+ accuracy, enabled scalable gig economy model for quality assurance."
}
```

### Selected Work for V1 (Decision-Focused)

**V1 Priorities:**

1. **AI-Powered Quality Audit System** (Mosaic Wellness) — FLAGSHIP
   - Decision hook: "When manual audits capped quality visibility at 7%, I chose to automate judgment instead of hiring more reviewers."
   - Why it mattered: Quality audits were blocking scale and trust
   - Full decision story included in V1

2. **Telehealth Consultation System** (Mosaic Wellness) — COMING SOON
   - Decision hook: "When appointment completion lagged and sessions ran short, I designed an end-to-end system with zero dedicated engineering support initially."
   - Why it mattered: Low completion rates were driving churn
   - Preview only, full story deferred

**Deferred (least differentiated):**
- Affiliate Marketing System MVP

## Content Configuration Structure

### `content-config/pages/home.json`

```json
{
  "pageId": "home",
  "title": "Himanshu K. Khurana — Product & Growth Leader",
  "description": "Product & Growth Leader with 5+ years driving AI product innovation. Operating at the intersection of product strategy, UX, and applied AI.",
  "metadata": {
    "canonicalUrl": "https://himanshukhurana.com",
    "ogImage": "/og/home-og.webp",
    "keywords": [
      "Product Manager",
      "AI Product Manager",
      "Growth Leader",
      "UX Strategist",
      "Generative AI",
      "Product Strategy"
    ]
  },
  "sections": [
    {
      "id": "hero",
      "component": "hero",
      "order": 1,
      "ref": "hero-home"
    },
    {
      "id": "work-preview",
      "component": "workPreview",
      "order": 2,
      "ref": "workPreview-selected"
    }
  ]
}
```

### `content-config/components/hero.json`

```json
{
  "componentId": "hero-home",
  "data": {
    "name": "Himanshu K. Khurana",
    "positioning": "Senior Product Manager building AI-powered systems that scale operations, quality, and growth.",
    "principles": [
      {
        "title": "Design systems before features",
        "description": "I focus on building mechanisms that scale decisions, not just interfaces."
      },
      {
        "title": "Automate judgment, not just workflows",
        "description": "AI should replace bottlenecks in thinking, not just labor."
      },
      {
        "title": "Own outcomes, not lanes",
        "description": "I take responsibility across product, ops, and delivery when needed."
      }
    ],
    "companyLogos": [
      {
        "name": "Mosaic Wellness",
        "logo": "/logos/mosaic-wellness.svg",
        "alt": "Mosaic Wellness"
      }
    ]
  }
}
```

**Note on Company Logos:**
- Max 1-2 logos only
- Low contrast styling
- No hover emphasis
- Avoid credibility badge wall

### `content-config/components/workPreview.json`

Work previews lead with **decision hooks** (the choice made), not descriptions.

```json
{
  "componentId": "workPreview-selected",
  "data": {
    "title": "Selected work",
    "highlights": [
      {
        "id": "ai-quality-audit",
        "role": "Senior Product Manager",
        "company": "Mosaic Wellness",
        "title": "AI-Powered Quality Audit System",
        "decisionHook": "When manual audits capped quality visibility at 7%, I chose to automate judgment instead of hiring more reviewers.",
        "whyItMattered": "Quality audits were blocking scale and trust across the telehealth platform.",
        "image": {
          "src": "/work/ai-quality-audit-hero.webp",
          "alt": "AI Quality Audit System"
        },
        "decisionLink": "/decisions/ai-quality-audit"
      },
      {
        "id": "telehealth-system",
        "role": "Senior Product Manager",
        "company": "Mosaic Wellness",
        "title": "Telehealth Consultation System",
        "decisionHook": "When appointment completion lagged and sessions ran short, I designed an end-to-end system with zero dedicated engineering support initially.",
        "whyItMattered": "Low completion rates were driving churn and eroding customer trust in telehealth.",
        "image": {
          "src": "/work/telehealth-hero.webp",
          "alt": "Telehealth Consultation System"
        },
        "decisionLink": "/decisions/telehealth-system",
        "status": "coming-soon"
      }
    ]
  }
}
```

**Key Changes:**
- Removed skills chips (feel junior — let work speak)
- Added `decisionHook` (leads with the choice, not description)
- Added `whyItMattered` (business framing)
- Changed `caseStudyLink` to `decisionLink`
- Added `status: "coming-soon"` for incomplete stories
- Deferred affiliate system (least differentiated)

### `content-config/decisions/ai-quality-audit.json` (Flagship Decision Story)

```json
{
  "decisionId": "ai-quality-audit",
  "title": "AI-Powered Quality Audit System",
  "role": "Senior Product Manager",
  "company": "Mosaic Wellness",
  "period": "2024",
  
  "tldr": {
    "decision": "Automate quality audits with AI instead of scaling manual reviewers",
    "outcome": "99.5% coverage with 90%+ accuracy, saving ~25L INR/month",
    "readTime": "30 seconds"
  },
  
  "narrative": {
    "context": "Telehealth consultations were growing faster than QA capacity. Manual audits covered only 7% of consultations, creating inconsistent quality and eroding trust.",
    
    "tension": {
      "whatCouldHaveFailed": "AI models could have produced unacceptable false positive rates, flagging good consultations as problematic and damaging doctor morale.",
      "leadershipResistance": "Initial skepticism about AI reliability vs. human judgment for medical quality assessment.",
      "tradeOffAccepted": "Temporary higher false positive rate during model training in exchange for eventual 14x coverage increase."
    },
    
    "decision": "Automate quality audits instead of scaling manual reviewers",
    
    "alternativesRejected": [
      {
        "option": "Hire more doctor reviewers",
        "whyRejected": "Linear cost scaling, still capped at ~15-20% coverage"
      },
      {
        "option": "Random sample audits",
        "whyRejected": "Would miss systematic quality issues, no learning loop"
      },
      {
        "option": "Post-hoc patient feedback only",
        "whyRejected": "Reactive, not preventive; damage already done"
      }
    ],
    
    "riskAccepted": "Temporary false positives in early AI models while the system learned patterns.",
    
    "outcome": {
      "coverage": "7% → 99.5%",
      "accuracy": "90%+ maintained",
      "costImpact": "~25L INR/month reduction in fixed costs",
      "systemEffect": "Enabled gig-based QA model with cost elasticity"
    },
    
    "longTermEffect": "Created a scalable quality system that learns and improves, rather than a headcount problem that grows with volume."
  },
  
  "whyItMattered": "Quality audits were the bottleneck blocking telehealth scale and trust."
}
```

**Decision Story Structure:**
1. **TL;DR** (30 seconds) - Decision + Outcome
2. **Narrative** (2-3 minutes) - Context, Tension, Decision, Alternatives, Outcome
3. **Tension elements** - What could have failed, resistance faced, trade-offs accepted

This structure signals staff+ maturity and can be reused across case studies.

## Visual Design Implementation (Inspired by uxdesignerstockholm.se)

### Design Principles

- **Clean & Editorial:** Minimal design, content-first approach
- **Strong Typography:** Clear hierarchy, readable fonts
- **Generous White Space:** Breathing room for content
- **Neutral Palette:** Professional, timeless colors
- **Focus on Outcomes:** Let work speak through clear presentation

### Color System (Editorial Palette)

```javascript
// tailwind.config.js
colors: {
  // Neutral grays for text and backgrounds
  gray: {
    50: '#fafafa',   // Light background
    100: '#f5f5f5',
    900: '#171717',   // Dark text
    950: '#0a0a0a',   // Headings
  },
  // Accent (minimal, used sparingly)
  accent: {
    600: '#2563eb',   // Blue accent for links/CTAs
    700: '#1d4ed8',
  },
  // Text
  text: {
    primary: '#171717',   // Dark for body
    secondary: '#525252', // Medium gray for secondary
    muted: '#737373',    // Muted text
  }
}
```

### Typography

- **Headings:** Strong, bold sans-serif (Inter Bold or similar)
- **Body Text:** Clean, readable sans-serif (Inter Regular)
- **Hierarchy:** Clear size and weight differentiation
- **Line Height:** Generous for readability (1.6-1.8 for body)

### Layout Patterns (from uxdesignerstockholm.se)

1. **Hero Section:**
   - Large name with strong positioning statement (one dominant axis)
   - Three Operating Principles (not generic approaches)
   - Understated company logo (max 1-2, low contrast)

2. **Work Section:**
   - Section title: "Selected work"
   - Each work item shows:
     - Role + Company
     - Project title
     - Decision hook (the choice made, not description)
     - "Why it mattered" (business framing)
     - "View Decision Story" link
     - Hero image/screenshot

3. **Decision Story Page:**
   - TL;DR view (30 seconds)
   - Full decision narrative (2-3 minutes)
   - Progressive disclosure for deep system breakdown

4. **Spacing:**
   - Large section padding (py-24 or similar)
   - Generous spacing between elements
   - Clear visual separation between sections

### Responsive Design Strategy

**Desktop-First Optimization:**
- Ultimate desktop experience as primary target
- Large typography, generous white space
- Full-width layouts with centered content max-width (1200px)

**Mobile Excellence (not afterthought):**
- Touch-friendly tap targets (min 44px)
- Readable typography (min 16px body, 1.6 line-height)
- Collapsed navigation (hamburger or minimal)
- Stacked layouts for work cards
- Decision stories remain scannable
- Operating principles stack vertically

**Breakpoints:**
```css
/* Mobile-first breakpoints */
sm: 640px   /* Large phones */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops */
2xl: 1536px /* Large desktops */
```

**Key Responsive Behaviors:**
- Hero: Name scales down, principles stack on mobile
- Work cards: Side-by-side on desktop, stacked on mobile
- Decision stories: Full narrative on desktop, collapsible sections on mobile
- Navigation: Full nav on desktop, hamburger on mobile

## Component Architecture

### `src/components/identity/Hero.tsx`

Consumes content from `content-config/components/hero.json`:
- Large name display (responsive scaling)
- Strong positioning statement (one dominant axis)
- Three Operating Principles (not generic approaches)
- Understated company logo (max 1-2, low contrast)

### `src/components/identity/WorkPreview.tsx`

Consumes content from `content-config/components/workPreview.json`:
- Section title: "Selected work"
- Work cards displaying:
  - Role + Company name
  - Project title
  - **Decision hook** (the choice, not description)
  - **Why it mattered** (business framing)
  - Hero image
  - "View Decision Story" link (or "Coming soon" modal for incomplete)

### `src/components/decisions/DecisionStory.tsx`

Full decision narrative page:
- TL;DR section (decision + outcome, 30 seconds)
- Context section
- Tension section (what could have failed, resistance, trade-offs)
- Alternatives rejected (with reasoning)
- Outcome and long-term effect
- Progressive disclosure for additional depth

### `src/components/shared/OperatingPrinciple.tsx`

Reusable component for operating principles:
- Title (the principle)
- Description (how it manifests)
- Clean, minimal styling
- Responsive: side-by-side on desktop, stacked on mobile

### `src/components/shared/CompanyLogo.tsx`

Displays company logo (singular, understated):
- Low contrast styling
- No hover emphasis
- Max 1-2 logos

### `src/components/shared/DecisionCard.tsx`

Work preview card with decision hook:
- Role + Company
- Title
- Decision hook (the choice made)
- Why it mattered
- Image
- Link to decision story (or "Coming soon" state)

## Implementation Steps

1. **Project Setup**
   - Initialize React + Vite + TypeScript
   - Configure Tailwind with editorial color palette
   - Set up responsive breakpoints
   - Set up routing (including decision story routes)

2. **Content System**
   - Create `content-config/` folder structure
   - Create `pages/`, `components/`, `decisions/`, `shared/` folders
   - Create JSON files with decision-focused content
   - Build `contentLoader.ts` utility
   - Define TypeScript content types

3. **Components**
   - Build layout components (Nav, Layout, Footer)
   - Build identity components (Hero, WorkPreview)
   - Build decision components (DecisionStory, DecisionCard)
   - Build shared components (OperatingPrinciple, CompanyLogo)
   - Connect components to content loader

4. **Styling**
   - Implement clean, editorial color system
   - Set up typography hierarchy
   - Add generous white space
   - Implement responsive design (desktop-first, mobile-excellent)
   - Style decision cards with decision hooks

5. **Home Page**
   - Assemble Home page (provocation, not explanation)
   - Operating principles section
   - Work previews with decision hooks
   - Connect to content loader

6. **Flagship Decision Story**
   - Build AI Quality Audit decision page
   - TL;DR view + full narrative
   - Progressive disclosure
   - Handle "Coming soon" state for other stories

7. **Coming Soon Handling**
   - Don't dead-link to empty routes
   - "Story coming soon" triggers a modal with:
     - Short decision summary
     - "Notify me" option (optional)
   - Or inline "Coming soon" badge on card

## Files to Create

### Core Setup
- `package.json`
- `vite.config.ts`
- `tsconfig.json` + `tsconfig.app.json` + `tsconfig.node.json`
- `tailwind.config.js`
- `postcss.config.js`
- `index.html`

### Source Files
- `src/main.tsx`
- `src/App.tsx`
- `src/index.css`
- `src/config/routes.ts`

**Pages:**
- `src/pages/Home.tsx`
- `src/pages/Decision.tsx`

**Layout Components:**
- `src/components/layout/Layout.tsx`
- `src/components/layout/Nav.tsx`
- `src/components/layout/Footer.tsx`

**Identity Components:**
- `src/components/identity/Hero.tsx`
- `src/components/identity/WorkPreview.tsx`

**Decision Components:**
- `src/components/decisions/DecisionStory.tsx`
- `src/components/decisions/TldrSection.tsx`
- `src/components/decisions/NarrativeSection.tsx`

**Shared Components:**
- `src/components/shared/OperatingPrinciple.tsx`
- `src/components/shared/CompanyLogo.tsx`
- `src/components/shared/DecisionCard.tsx`

**Library:**
- `src/lib/contentLoader.ts`
- `src/types/content.ts`

### Content Configuration (JSON)

**Pages:**
- `content-config/pages/home.json`

**Components:**
- `content-config/components/hero.json`
- `content-config/components/workPreview.json`

**Decisions:**
- `content-config/decisions/ai-quality-audit.json` (flagship)
- `content-config/decisions/telehealth-system.json` (coming soon placeholder)

**Shared:**
- `content-config/shared/defaults.json`
- `content-config/shared/principles.json`
- `content-config/shared/media.json`

## Success Criteria

**Content & Architecture:**
- Content is fully externalized to JSON (no hardcoded strings)
- Resume content transformed into decision-focused narratives
- `decisions/` layer enables reusable decision content
- Architecture supports easy content updates and expansion

**Design & Experience:**
- Clean, editorial design inspired by uxdesignerstockholm.se
- Responsive: ultimate desktop experience + excellent mobile experience
- Home page provokes, doesn't explain
- Operating principles signal seniority (not generic approaches)

**Narrative Quality:**
- Work previews lead with decision hooks (the choice made)
- Each highlight includes "Why it mattered" (business framing)
- Metrics include tension (what could have failed, trade-offs accepted)
- Flagship decision story (AI Quality Audit) is complete

**Audience Impact:**
- Senior product leader can understand your thinking in < 2 minutes
- Founder can imagine working with you in < 5 minutes
- Site feels designed by someone who respects cognition
- Portfolio doesn't ask for attention — it earns it