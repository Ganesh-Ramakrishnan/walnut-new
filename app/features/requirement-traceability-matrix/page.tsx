import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "Requirement Traceability Matrix",
  hero: {
    eyebrow: "Requirement Traceability Matrix",
    titleLine1: "Total traceability.",
    titleLine2: "From Epic to Defect.",
    description:
      "Connect every requirement, test case, code commit and bug in an interactive visual matrix that stays current automatically.",
    cards: [
      {
        badge: "JI",
        source: "Epic: Payment Infrastructure",
        status: "Fully covered",
        title: "US-104 · 3D Secure Verification",
        meta: "TC-201: Biometric Challenge Flow · No open defects",
        highlight: "Coverage: 4 unit, 2 E2E Playwright tests",
      },
      {
        badge: "AZ",
        source: "Epic: User Authentication",
        status: "Defect linked",
        title: "US-219 · Refresh Token Rotation",
        meta: "TC-108: Expired Cookie Invalidation · DEF-82",
        highlight: "1 open defect · Patch in-flight",
      },
    ],
  },
  stats: [
    { value: "0 Manual", label: "Spreadsheets to maintain", sub: "Auto-generated from tickets, code commits and test runs" },
    { value: "100%", label: "Bi-directional links", sub: "Stories, tests and defects connected both ways" },
    { value: "1-Click", label: "Excel audit export", sub: "Audit-ready workbooks for every release" },
  ],
  steps: {
    eyebrow: "Audit-ready coverage",
    title: "Stop maintaining manual traceability spreadsheets",
    description:
      "Manual RTM spreadsheets are obsolete the moment they are saved. WalnutAI maintains live, verified links between stories, tests and defects in real time.",
    items: [
      {
        title: "Connect tickets",
        desc: "Pull Epics and User Stories directly from Jira, Azure DevOps or documents.",
      },
      {
        title: "Wire coverage",
        desc: "AI maps test runs, passing criteria, code changes and logged defects.",
      },
      {
        title: "Export evidence",
        desc: "Download audit-ready Excel packages proving complete requirement coverage.",
      },
    ],
  },
  live: {
    eyebrow: "Traceability telemetry",
    title: "Across full lifecycles, always current",
    description:
      "Drill from high-level Epics down to individual assertions and defect pull requests.",
    cards: [
      {
        source: "Epic: Payment Infrastructure",
        status: "Fully covered",
        title: "US-104: 3D Secure Verification",
        meta: "TC-201: Biometric Challenge Flow · 100% passing",
        footer: "Coverage: 4 unit, 2 E2E Playwright tests",
      },
      {
        source: "Epic: User Authentication",
        status: "Defect linked",
        title: "US-219: Refresh Token Rotation",
        meta: "TC-108: Expired Cookie Invalidation · DEF-82: Token Leak in Header",
        footer: "Coverage: 1 open defect · Patch in-flight",
      },
      {
        source: "Epic: Data Export Service",
        status: "Fully covered",
        title: "US-305: Streaming CSV Export",
        meta: "TC-340: Formula Injection Guard · 100% passing",
        footer: "Coverage: 3 integration tests passing",
      },
    ],
  },
  capabilities: {
    eyebrow: "Comprehensive coverage",
    title: "Traceability dimensions",
    items: [
      {
        tag: "Visualization",
        title: "Interactive D3 dependency graph",
        desc: "Zoomable canvas rendering all links between Epics, Stories and Tests.",
      },
      {
        tag: "Gaps",
        title: "Orphaned requirement detection",
        desc: "Instantly flags user stories lacking automated test coverage before releases.",
      },
      {
        tag: "Export",
        title: "Excel compliance workbooks",
        desc: "Generate audit-ready Excel reports formatted for regulatory requirements.",
      },
      {
        tag: "Defects",
        title: "Defect-to-story backlinking",
        desc: "Links failed test runs and defect PRs directly back to the origin story ticket.",
      },
      {
        tag: "Workboards",
        title: "Jira & Azure DevOps sync",
        desc: "Keeps external ticketing systems synchronized with test execution status.",
      },
      {
        tag: "Standards",
        title: "ISO 9001 / IEC 62304 ready",
        desc: "Built for rigid medical, aerospace and financial software audit standards.",
      },
    ],
  },
  governance: {
    eyebrow: "Quality integrity",
    title: "Verified coverage\nat every release gate.",
    description:
      "Eliminate pre-release panic. Every user story is mapped to verified test runs, giving engineering leads total confidence before promoting to production.",
    checklist: [
      "Zero manual maintenance: graph builds itself from tickets",
      "Immediate visual identification of untested requirements",
      "One-click compliance exports for auditors and enterprise clients",
      "Immutable history of coverage across every sprint and release",
    ],
    status: {
      label: "Release compliance sign-off",
      title: "Traceability verified for Sprint 42",
      rows: [
        { key: "Requirement coverage", value: "100% tested" },
        { key: "Unresolved blockers", value: "0 defects" },
        { key: "Audit export format", value: "Excel (.xlsx) / PDF ready" },
      ],
    },
  },
  faqs: [
    {
      question: "What is a Requirement Traceability Matrix (RTM)?",
      answer:
        "An RTM maps every business requirement to its corresponding test cases, code changes and defects, verifying 100% test coverage.",
    },
    {
      question: "How does WalnutAI differ from manual Excel RTMs?",
      answer:
        "Unlike static spreadsheets that instantly go out of date, WalnutAI’s RTM is live and interactive, updating via webhooks as tickets and test runs change.",
    },
    {
      question: "Can I export the matrix for regulatory compliance audits?",
      answer:
        "Yes. Export filtered or full traceability matrices to Excel in one click, ready for submission to medical, financial or aerospace auditors.",
    },
    {
      question: "Does it sync with Jira and Azure DevOps?",
      answer:
        "Yes. Epics, user stories and bugs imported from Jira or Azure DevOps are automatically wired into the traceability graph.",
    },
  ],
  cta: {
    eyebrow: "Audit-ready quality",
    title: "Eliminate manual traceability forever",
    description:
      "Connect your Jira projects and generate your live traceability graph in minutes.",
  },
  related: [
    { title: "Jira & Azure DevOps Import", desc: "Bring stories in with full field mapping", href: "/features/jira-azure-import" },
    { title: "Gap Analysis", desc: "Find missing or outdated implementations", href: "/features/ai-gap-analysis" },
    { title: "RBAC & Audit Logs", desc: "Access control and immutable audit trails", href: "/features/rbac-audit-logs" },
  ],
};

export default function RequirementTraceabilityMatrixPage() {
  return <FeaturePage data={data} />;
}
