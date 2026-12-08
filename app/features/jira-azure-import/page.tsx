import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "Jira & Azure DevOps Import",
  hero: {
    eyebrow: "Jira & Azure DevOps Import",
    titleLine1: "Your stories in Jira.",
    titleLine2: "Supercharged by AI.",
    description:
      "Import user stories with full custom field mapping and bidirectional sync. No double-entry, no status drift, and zero workflow disruption.",
    cards: [
      {
        badge: "JI",
        source: "Jira Software",
        status: "Synced",
        title: "PROJ-1048 · User Authentication MFA",
        meta: "Epic: Identity & Access · 5 pts · High",
        highlight: "Linked to 6 Playwright tests & 1 Cloud Agent branch",
      },
      {
        badge: "AZ",
        source: "Azure DevOps",
        status: "Synced",
        title: "WI-412 · Payment Gateway Retry",
        meta: "Backend/Billing · Sprint 42 · In Progress",
        highlight: "Test coverage verified at 100%",
      },
    ],
  },
  stats: [
    { value: "2-Way", label: "Bidirectional sync", sub: "Changes reflect across both platforms in real time" },
    { value: "0", label: "Duplicate entries", sub: "No double-entry between tools" },
    { value: "100%", label: "Custom field compatibility", sub: "Every field mapped, nothing stripped" },
  ],
  steps: {
    eyebrow: "Zero re-platforming",
    title: "Keep your team in Jira while gaining AI super-powers",
    description:
      "WalnutAI connects directly to Jira and Azure DevOps to supercharge existing workflows with gap analysis, test generation and auto-fixes.",
    items: [
      {
        title: "Authenticate with OAuth",
        desc: "Connect your Jira or Azure DevOps workspace with secure, granular permissions.",
      },
      {
        title: "Map custom fields",
        desc: "Align epics, acceptance criteria, story points and custom team tags.",
      },
      {
        title: "Live 2-way sync",
        desc: "Updates, test results and bug status changes propagate automatically both ways.",
      },
    ],
  },
  live: {
    eyebrow: "Live workboard sync",
    title: "Backlog, tests and pull requests — always aligned",
    description:
      "Continuous alignment between your backlog, automated tests, and Cloud Agent pull requests.",
    cards: [
      {
        source: "Jira Software (Cloud & Server)",
        status: "Synced & active",
        title: "PROJ-1048: User Authentication MFA",
        meta: "4 Given-When-Then rules mapped · 5 pts · High priority",
        footer: "Linked to 6 Playwright tests & 1 active Cloud Agent branch",
      },
      {
        source: "Azure DevOps Work Items",
        status: "Synced & active",
        title: "WI-412: Payment Gateway Retry",
        meta: "Sprint 42 · In Progress · Compliance: SOC2 Type II",
        footer: "Test coverage verified at 100% via automated runs",
      },
      {
        source: "Bidirectional defect sync",
        status: "Auto-updated",
        title: "BUG-88: Token Expired Error Handling",
        meta: "From nightly regression #312 · Fix PR #104 merged",
        footer: "Moved to Done — zero manual ticket updates",
      },
    ],
  },
  capabilities: {
    eyebrow: "Comprehensive coverage",
    title: "Supported workboard capabilities",
    items: [
      {
        tag: "Metadata",
        title: "Custom field inheritance",
        desc: "Preserves story points, risk matrices, team owners and organizational tags.",
      },
      {
        tag: "Webhooks",
        title: "Bidirectional webhook events",
        desc: "Instant propagation when tickets or test cases move across columns.",
      },
      {
        tag: "Hierarchy",
        title: "Sprint & backlog hierarchy",
        desc: "Keeps parent-child links across Epics, Features, Stories and Tasks.",
      },
      {
        tag: "Automation",
        title: "Automated ticket closure",
        desc: "Closes Jira bug cards when Cloud Agent fix PRs merge to master.",
      },
      {
        tag: "Azure",
        title: "Azure DevOps work item types",
        desc: "Native support for User Stories, PBIs, Requirements and Defects.",
      },
      {
        tag: "Traceability",
        title: "Requirements traceability",
        desc: "Real-time compliance matrices linking Jira cards to executed tests.",
      },
    ],
  },
  governance: {
    eyebrow: "Workboard governance",
    title: "No double entry.\nZero status drift.",
    description:
      "Eliminate manual reconciliation between engineering trackers and QA platforms.",
    checklist: [
      "Status changes propagate automatically, both ways",
      "Custom field and schema inheritance with zero data loss",
      "Test cases generated automatically on ticket creation",
      "PR merges linked directly to issue closures",
    ],
    status: {
      label: "Workboard sync active",
      title: "Jira Cloud & Azure DevOps connected",
      rows: [
        { key: "Sync latency", value: "< 500ms (webhook)" },
        { key: "Mapped stories", value: "240 active tickets" },
        { key: "OAuth security", value: "Scoped read / write" },
      ],
    },
  },
  faqs: [
    {
      question: "Does WalnutAI support both Jira Cloud and Data Center / Server?",
      answer:
        "Yes. WalnutAI supports Jira Cloud, Jira Server / Data Center, and Azure DevOps (both cloud and self-hosted instances).",
    },
    {
      question: "Will importing stories alter our existing Jira workflow?",
      answer:
        "No. WalnutAI reads and enriches your tickets without changing your workflow, statuses, or board configuration. Write-back is limited to the fields you explicitly map.",
    },
    {
      question: "Can we map custom Jira and Azure DevOps fields?",
      answer:
        "Yes. Any custom field — story points, risk scores, team tags, compliance flags — can be mapped during setup and is preserved in both directions.",
    },
    {
      question: "How does bidirectional synchronization operate?",
      answer:
        "Webhooks push changes in real time. When a ticket moves, tests update; when tests fail or a fix PR merges, the linked ticket is updated automatically.",
    },
  ],
  cta: {
    eyebrow: "Unified workboards",
    title: "Connect Jira & Azure DevOps in under 5 minutes",
    description:
      "Supercharge your current workboard with AI gap analysis, test generation, and automated pull requests.",
  },
  related: [
    { title: "Gap Analysis", desc: "Find missing or outdated implementations", href: "/features/ai-gap-analysis" },
    { title: "Cloud Agent", desc: "Assign a story, get a draft PR", href: "/features/cloud-agent" },
    { title: "AI Test Case Generation", desc: "API, UI and integration tests from stories", href: "/features/ai-test-case-generation" },
  ],
};

export default function JiraAzureImportPage() {
  return <FeaturePage data={data} />;
}
