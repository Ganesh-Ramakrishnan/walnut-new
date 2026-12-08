import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "Auto-Fix Defects",
  hero: {
    eyebrow: "Auto-Fix Defects",
    titleLine1: "Log the defect.",
    titleLine2: "The AI fixes the code.",
    description:
      "Log a bug from your test run or workboard. The AI agent inspects the failure, locates the broken line, implements the fix, and raises a PR.",
    cards: [
      {
        badge: "JI",
        source: "Jira Software",
        status: "High severity",
        title: "DEF-219 · NullPointerException on checkout",
        meta: "Coupon code empty · From regression run · Auto-Fix dispatched",
        highlight: "Root cause traced to services/checkout.ts:84",
      },
      {
        badge: "GH",
        source: "GitHub",
        status: "PR #104 ready",
        title: "walnut-ai/fix-def-219 · Nullable guard patch",
        meta: "Boundary unit test added · Review required",
        highlight: "Regression suite 100% passing before submission",
      },
    ],
  },
  stats: [
    { value: "0 Min", label: "Context switch for reproduction", sub: "Fixes start directly from failing test runs and tickets" },
    { value: "4-8 Hrs", label: "Saved per defect", sub: "No manual investigation or reproduction" },
    { value: "1-Click", label: "Auto-fix dispatch", sub: "Trigger a fix from any workboard bug" },
  ],
  steps: {
    eyebrow: "Rapid remediation",
    title: "Stop losing sprint momentum to endless bug triage",
    description:
      "Defects logged in testing carry reproduction steps and logs. WalnutAI dispatches an agent to find the root cause and deliver a PR in minutes.",
    items: [
      {
        title: "Select defect",
        desc: "Click Auto-Fix on any failed test case or logged workboard bug report.",
      },
      {
        title: "Trace & patch",
        desc: "AI isolates the root cause in code, applies the patch, and runs tests.",
      },
      {
        title: "Merge PR",
        desc: "Delivers a review-ready pull request that automatically closes the defect on merge.",
      },
    ],
  },
  live: {
    eyebrow: "Auto-fix dispatch telemetry",
    title: "From defect to merged PR",
    description:
      "Automatic branch creation, regression assertions, and workboard ticket closure.",
    cards: [
      {
        source: "DEF-219 · High severity",
        status: "PR #104 ready for review",
        title: "NullPointerException on checkout when coupon code is empty",
        meta: "Branch walnut-ai/fix-def-219",
        footer: "Patched nullable guard in services/checkout.ts:84 + boundary unit test",
      },
      {
        source: "DEF-304 · Medium severity",
        status: "PR #105 ready for review",
        title: "Password reset form accepts whitespace-only input",
        meta: "Branch walnut-ai/fix-def-304",
        footer: "Added .trim() check and updated validation regex in routes/auth.ts:112",
      },
      {
        source: "DEF-412 · Resolved",
        status: "Merged & defect closed",
        title: "Pagination offset off by one on page 2 table renders",
        meta: "Branch walnut-ai/fix-def-412 · 12/12 tests green",
        footer: "Corrected 0-indexed offset arithmetic in queries/table.go:42",
      },
    ],
  },
  capabilities: {
    eyebrow: "Comprehensive coverage",
    title: "Supported remediation scenarios",
    items: [
      {
        tag: "Exceptions",
        title: "Null pointer & type mismatches",
        desc: "Resolves missing optional chaining, unhandled exceptions, and runtime crashes.",
      },
      {
        tag: "Validation",
        title: "Boundary & payload validation",
        desc: "Patches missing regex sanitizers, string trimmers, and empty payload guards.",
      },
      {
        tag: "Test suite",
        title: "Regression test auto-generation",
        desc: "Writes a new test asserting the bug never re-occurs before delivering the PR.",
      },
      {
        tag: "Microservices",
        title: "Cross-service REST contracts",
        desc: "Resolves payload schema drift between microservice gateways and backend models.",
      },
      {
        tag: "Workboards",
        title: "Jira & Linear auto-close",
        desc: "Transitions workboard cards to Done on PR merge with zero manual ticket updates.",
      },
      {
        tag: "DevOps",
        title: "GitLab, GitHub & Bitbucket PRs",
        desc: "Uses native Git providers with diff descriptions linking the original QA defect.",
      },
    ],
  },
  governance: {
    eyebrow: "Quality governance",
    title: "Fix defects without\nintroducing regressions.",
    description:
      "Every fix runs through your test suite in an isolated sandbox. Only patches with green test runs are submitted as pull requests.",
    checklist: [
      "Isolated feature branch created for each defect",
      "Automated regression test runs before PR submission",
      "Full diff annotations linking failing steps and screenshots",
      "Automatic two-way status sync on merge",
    ],
    status: {
      label: "CI sanity testing active",
      title: "Patch safety & verification",
      rows: [
        { key: "Regression suite", value: "100% passing" },
        { key: "Direct branch commit", value: "Blocked" },
        { key: "Pull request state", value: "Review required" },
      ],
    },
  },
  faqs: [
    {
      question: "How does AI defect auto-fix work?",
      answer:
        "The agent ingests the failing test run, logs, and screenshots, searches the codebase for the broken function, writes a patch, and opens a pull request with verified tests.",
    },
    {
      question: "Does the auto-fix agent ever push directly to master?",
      answer:
        "No. All automated fixes are delivered as isolated pull requests on a dedicated branch (walnut-ai/fix-[id]) for human review and CI verification.",
    },
    {
      question: "Can developers edit or iterate on the generated fix?",
      answer:
        "Yes. You can review the PR, check out the branch locally, or leave review comments. The agent listens to comments and iterates on the fix automatically.",
    },
    {
      question: "What Git and workboard platforms are supported?",
      answer:
        "GitHub, GitLab, Bitbucket, and Azure DevOps are supported, along with Jira and Linear workboard synchronization.",
    },
  ],
  cta: {
    eyebrow: "Zero-friction remediation",
    title: "Fix defects at machine speed",
    description:
      "Connect your repositories and workboards in minutes. Auto-fix your first defect before sprint close.",
  },
  related: [
    { title: "Cloud Agent", desc: "Assign a story, get a draft PR", href: "/features/cloud-agent" },
    { title: "Test Execution & Reporting", desc: "Catch failures that trigger auto-fixes", href: "/features/test-execution-reporting" },
    { title: "Jira & Azure DevOps Import", desc: "Close linked tickets automatically on merge", href: "/features/jira-azure-import" },
  ],
};

export default function AutoFixDefectsPage() {
  return <FeaturePage data={data} />;
}
