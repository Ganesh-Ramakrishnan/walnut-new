import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "AI Gap Analysis",
  hero: {
    eyebrow: "AI Gap Analysis",
    titleLine1: "Find what's built.",
    titleLine2: "Missing, and broken.",
    description:
      "WalnutAI semantically audits requirements against code — identifying missing logic, outdated stories, and code quality issues before QA.",
    cards: [
      {
        badge: "WA",
        source: "WalnutAI Gap Report",
        status: "Missing",
        title: "US-104 · Password Reset Rate Limiting",
        meta: "0% match · routes/auth.ts:42",
        highlight: "No rate-limiter wrapper found on the reset endpoint",
      },
      {
        badge: "WA",
        source: "WalnutAI Gap Report",
        status: "Outdated",
        title: "US-305 · OAuth 2.0 PKCE Flow",
        meta: "Story drift · Jira criteria specify implicit grant",
        highlight: "Suggestion ready: update criteria to match PKCE specs",
      },
    ],
  },
  stats: [
    { value: "100X", label: "More expensive to fix in production", sub: "Catch defects at the requirements stage instead" },
    { value: "50%", label: "Fewer production defects", sub: "Gaps flagged before sprint close" },
    { value: "3", label: "Automated phases", sub: "Connect, audit, and report" },
  ],
  steps: {
    eyebrow: "ROI & cost prevention",
    title: "Defects caught before QA cost 100X less than those in production",
    description:
      "Fixing bugs in production costs 100× more than resolving them during development. WalnutAI flags gaps before sprint close.",
    items: [
      {
        title: "Connect repo",
        desc: "Read-only link to GitHub, GitLab, or Azure DevOps with zero IP retention.",
      },
      {
        title: "Semantic audit",
        desc: "Cross-references acceptance criteria against AST nodes and logic branches.",
      },
      {
        title: "Actionable report",
        desc: "Gaps prioritized as Missing, Incomplete, or Outdated with line references.",
      },
    ],
  },
  live: {
    eyebrow: "Live audit preview",
    title: "How gaps are surfaced & categorized",
    description:
      "High-precision semantic analysis returns clear, categorized gap findings with verified code snippets.",
    cards: [
      {
        source: "US-104 · Missing (0% match)",
        status: "Missing",
        title: "Password Reset Rate Limiting",
        meta: "Story requires max 5 attempts/hour per IP; endpoint lacks Redis token-bucket middleware",
        footer: "routes/auth.ts:42 → No rate-limiter wrapper found",
      },
      {
        source: "US-218 · Incomplete (58% match)",
        status: "Incomplete",
        title: "Webhook Retry Exponential Backoff",
        meta: "Immediate retry loop implemented; jitter and 5-attempt retry cap absent",
        footer: "services/webhook.ts:88 → Jitter backoff formula required",
      },
      {
        source: "US-305 · Outdated (story drift)",
        status: "Outdated",
        title: "OAuth 2.0 PKCE Flow",
        meta: "Code migrated to PKCE; Jira criteria still specify legacy implicit grant",
        footer: "Suggestion ready: update ticket criteria to match PKCE specs",
      },
    ],
  },
  capabilities: {
    eyebrow: "Comprehensive coverage",
    title: "Scope of gap detection",
    items: [
      {
        tag: "Logic",
        title: "Missing requirement branches",
        desc: "Flags logic specified in stories but absent from controllers, services, and queries.",
      },
      {
        tag: "Testing",
        title: "Untested code paths",
        desc: "Detects critical execution paths lacking unit, integration, or BDD test coverage.",
      },
      {
        tag: "Stories",
        title: "Requirement drift & duplicates",
        desc: "Finds duplicate stories above 85% similarity and alerts when code outgrows old specs.",
      },
      {
        tag: "Security",
        title: "OWASP & security blindspots",
        desc: "Surfaces unvalidated inputs, missing authorization guards, and vulnerabilities per story.",
      },
      {
        tag: "Microservices",
        title: "Multi-repo microservices",
        desc: "Correlates one story across frontend, gateway, and backend repos — up to 10GB and 100K+ files.",
      },
      {
        tag: "Reporting",
        title: "Exportable audit reports",
        desc: "One-click PDF/JSON gap matrices ready for sprint retrospectives and compliance.",
      },
    ],
  },
  governance: {
    eyebrow: "Enterprise security",
    title: "Read-only access.\nZero code retention.",
    description:
      "Analysis runs entirely in-memory and source code is discarded immediately after report generation. Your IP is never stored or used to train models.",
    checklist: [
      "Strict read-only repository permissions via OAuth",
      "No code stored or used for model training",
      "SOC2 Type II & ISO 27001 certified infrastructure",
      "Self-hosted options for VPC and air-gapped setups",
    ],
    status: {
      label: "Security verification active",
      title: "In-memory analysis · Zero code retention",
      rows: [
        { key: "Repository access", value: "Strict read-only" },
        { key: "Model training", value: "100% opted-out" },
        { key: "Compliance", value: "SOC 2 Type II / ISO 27001" },
      ],
    },
  },
  faqs: [
    {
      question: "What is AI requirements gap analysis?",
      answer:
        "An automated comparison of user stories against your codebase that catches missing logic, story drift, and untested paths before releases.",
    },
    {
      question: "When should gap analysis run?",
      answer:
        "Continuously per sprint, before QA handoff, or as a CI/CD gate prior to production deployment.",
    },
    {
      question: "What is included in the gap report?",
      answer:
        "Categorized findings (Missing, Incomplete, Outdated), confidence ratings, quality scores, and exact code snippet references.",
    },
    {
      question: "Does it support microservices?",
      answer:
        "Yes. WalnutAI cross-references user stories across frontend, backend, and service repositories simultaneously.",
    },
  ],
  cta: {
    eyebrow: "Shift-left quality",
    title: "Stop shipping gaps to production",
    description:
      "Run your first gap analysis in under 5 minutes. Find out what's missing before your customers do.",
  },
  related: [
    { title: "Code-to-Story", desc: "Reverse engineer code into requirements", href: "/features/code-to-story" },
    { title: "Auto-Fix Defects", desc: "Turn detected gaps into fix PRs", href: "/features/auto-fix-defects" },
    { title: "Requirement Traceability Matrix", desc: "Link stories to code and tests", href: "/features/requirement-traceability-matrix" },
  ],
};

export default function AIGapAnalysisPage() {
  return <FeaturePage data={data} />;
}
