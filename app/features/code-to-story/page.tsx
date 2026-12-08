import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "Code-to-Story",
  hero: {
    eyebrow: "Code-to-Story",
    titleLine1: "Your code already knows.",
    titleLine2: "Now your backlog does too.",
    description:
      "AST-parse your existing repository into structured Epics, Features, and User Stories grounded in what your code actually implements.",
    cards: [
      {
        badge: "GH",
        source: "controllers/auth/token.ts",
        status: "100% grounded",
        title: "US-112 · JWT Refresh Token Rotation",
        meta: "Epic: Authentication · 3 acceptance criteria",
        highlight: "Revoked tokens invalidated in Redis blacklist cluster",
      },
      {
        badge: "GH",
        source: "services/billing/stripe.ts",
        status: "98% grounded",
        title: "US-240 · Webhook Retry Idempotency",
        meta: "Epic: Payments & Invoicing · 3 acceptance criteria",
        highlight: "Stripe event IDs stored with 24h TTL idempotency keys",
      },
    ],
  },
  stats: [
    { value: "70%", label: "Enterprise codebases", sub: "Lack up-to-date requirements documentation" },
    { value: "3 Weeks", label: "Saved on onboarding", sub: "New developers ramp up from living specs" },
    { value: "100%", label: "Code-verified accuracy", sub: "Only active code paths are documented" },
  ],
  steps: {
    eyebrow: "Cold-start solution",
    title: "Stop reverse-engineering legacy systems by hand",
    description:
      "Years of unwritten tribal knowledge can now be transformed into structured user stories with acceptance criteria in minutes.",
    items: [
      {
        title: "AST indexing",
        desc: "Parses directory layouts, route handlers, controllers, and database models.",
      },
      {
        title: "Story synthesis",
        desc: "Derives Epics, Features, and User Stories directly from business logic paths.",
      },
      {
        title: "Sync to workboard",
        desc: "Exports living specifications directly into Jira, Azure DevOps, or Linear.",
      },
    ],
  },
  live: {
    eyebrow: "Synthesized story sample",
    title: "Extracted stories grounded in real code",
    description:
      "Zero hallucinated requirements. Stories reflect actual production code paths and parameters.",
    cards: [
      {
        source: "controllers/auth/token.ts",
        status: "100% AST grounded",
        title: "US-112: JWT Refresh Token Rotation",
        meta: "Epic: Authentication · Rejects missing X-CSRF-Token with HTTP 403",
        footer: "Valid refresh cookie issues a new access token pair",
      },
      {
        source: "services/billing/stripe.ts",
        status: "98% AST grounded",
        title: "US-240: Webhook Retry Idempotency",
        meta: "Epic: Payments & Invoicing · Duplicate receipts acknowledged with 200 OK",
        footer: "subscription_updated fires on customer tier changes",
      },
      {
        source: "routes/api/v2/export.go",
        status: "100% AST grounded",
        title: "US-305: Streaming CSV Data Export",
        meta: "Epic: Reporting & Export · 30s query timeout for non-admin roles",
        footer: "CSV fields sanitized against formula injection",
      },
    ],
  },
  capabilities: {
    eyebrow: "Comprehensive coverage",
    title: "Extracted specification dimensions",
    items: [
      {
        tag: "Structure",
        title: "Hierarchical architecture mapping",
        desc: "Converts repository file structure into structured Epics, Modules, and Feature trees.",
      },
      {
        tag: "Criteria",
        title: "Acceptance criteria synthesis",
        desc: "Formulates Given-When-Then rules based on conditional branching and validation guards.",
      },
      {
        tag: "Modernization",
        title: "Legacy monolith refactoring",
        desc: "Extracts business rules from decade-old codebases before microservice migrations.",
      },
      {
        tag: "Incremental",
        title: "Merkle tree incremental updates",
        desc: "Re-scans only modified files on each Git commit to keep documentation current.",
      },
      {
        tag: "Sync",
        title: "Jira, Azure & Linear export",
        desc: "Direct push to project tracking workboards with two-way ID linking.",
      },
      {
        tag: "Microservices",
        title: "Multi-service contract discovery",
        desc: "Maps inter-service REST, gRPC, and GraphQL calls into integrated requirement suites.",
      },
    ],
  },
  governance: {
    eyebrow: "Reverse engineering",
    title: "Your codebase is the\nsingle source of truth.",
    description:
      "Forget stale Confluence wikis and lost Jira cards. Code-to-Story extracts live requirement specs directly from production source code.",
    checklist: [
      "Zero hallucination: only active code paths are documented",
      "Direct push to Jira, Linear, and Azure DevOps",
      "Continuous synchronization via Merkle tree change detection",
      "Instant downstream AI Gap Analysis and Test Generation",
    ],
    status: {
      label: "Synchronized with master branch",
      title: "Extracted requirements status",
      rows: [
        { key: "Parsed source files", value: "1,842 files" },
        { key: "Synthesized epics", value: "14 Epics / 82 Stories" },
        { key: "Verification", value: "100% AST grounded" },
      ],
    },
  },
  faqs: [
    {
      question: "What is reverse requirements engineering?",
      answer:
        "An automated process that parses your codebase via AST analysis, structures folders into Epics and Features, and drafts User Stories from real code logic.",
    },
    {
      question: "Does Code-to-Story support multiple languages?",
      answer:
        "Yes. It supports TypeScript, JavaScript, Python, Go, Java, C#, and Ruby with AST-level parsing.",
    },
    {
      question: "How accurate are the generated user stories?",
      answer:
        "100% grounded in your active source code. Stories reflect actual production logic rather than outdated specifications or wishful thinking.",
    },
    {
      question: "How long does initial codebase indexing take?",
      answer:
        "Large repos establish a baseline in 1–3 hours. Subsequent runs take minutes through incremental Merkle change detection.",
    },
  ],
  cta: {
    eyebrow: "Living specifications",
    title: "Turn your code into clear requirements",
    description:
      "Scan your repository in under 5 minutes and establish complete specifications across your entire stack.",
  },
  related: [
    { title: "Gap Analysis", desc: "Find missing or outdated implementations", href: "/features/ai-gap-analysis" },
    { title: "Intelligence Hub", desc: "Turn any document into structured stories", href: "/features/intelligence-hub" },
    { title: "Jira & Azure DevOps Import", desc: "Two-way sync with your workboards", href: "/features/jira-azure-import" },
  ],
};

export default function CodeToStoryPage() {
  return <FeaturePage data={data} />;
}
