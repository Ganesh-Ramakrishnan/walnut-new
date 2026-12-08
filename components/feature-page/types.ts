/**
 * Content model for a feature detail page.
 * Every /features/* page renders <FeaturePage data={...} /> with one of these.
 * Layout follows "Feature page template – Jira & Azure import" from the design files.
 */
export type FeaturePageData = {
  /** Short name shown in the breadcrumb, e.g. "Jira & Azure DevOps Import". */
  name: string;

  hero: {
    eyebrow: string; // "JIRA & AZURE DEVOPS IMPORT"
    titleLine1: string; // dark line, e.g. "Your stories in Jira."
    titleLine2: string; // orange line, e.g. "Supercharged by AI."
    description: string;
    /** Two floating cards on the right of the hero. */
    cards: [HeroCard, HeroCard];
  };

  /** Exactly three headline stats under the hero. First value is shown in orange. */
  stats: [Stat, Stat, Stat];

  steps: {
    eyebrow: string; // "ZERO RE-PLATFORMING"
    title: string;
    description: string;
    items: [Step, Step, Step];
  };

  live: {
    eyebrow: string; // "LIVE WORKBOARD SYNC"
    title: string;
    description: string;
    cards: [LiveCard, LiveCard, LiveCard];
  };

  capabilities: {
    eyebrow: string; // "COMPREHENSIVE COVERAGE"
    title: string;
    /** Six items, shown as a 3×2 grid. */
    items: Capability[];
  };

  governance: {
    eyebrow: string; // "WORKBOARD GOVERNANCE"
    title: string; // big two-line heading; use \n to force the break
    description: string;
    checklist: string[]; // ~4 items
    status: {
      label: string; // green live label, e.g. "Workboard sync active"
      title: string;
      rows: { key: string; value: string }[]; // ~3 rows
    };
  };

  faqs: { question: string; answer: string }[];

  cta: {
    eyebrow: string; // "UNIFIED WORKBOARDS"
    title: string;
    description: string;
  };

  /** Three related feature links shown at the bottom. */
  related: { title: string; desc: string; href: string }[];
};

export type HeroCard = {
  /** Two-letter badge, e.g. "JI" or "AZ". */
  badge: string;
  source: string; // "Jira Software"
  status: string; // "Synced"
  title: string; // "PROJ-1048 · User Authentication MFA"
  meta: string; // "Epic: Identity & Access · 5 pts · High"
  highlight: string; // orange strip text
};

export type Stat = { value: string; label: string; sub: string };

export type Step = { title: string; desc: string };

export type LiveCard = {
  source: string;
  status: string;
  title: string;
  meta: string;
  footer: string;
};

export type Capability = { tag: string; title: string; desc: string };
