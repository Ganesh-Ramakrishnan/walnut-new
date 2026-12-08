import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "Cloud Agent",
  hero: {
    eyebrow: "Cloud Agent · AI Developer",
    titleLine1: "Assign a story.",
    titleLine2: "Wake up to merged PRs.",
    description:
      "Autonomous agents clear your backlog overnight — reading requirements, exploring codebase context, writing tested code, and opening pull requests.",
    cards: [
      {
        badge: "JI",
        source: "Jira Software",
        status: "Assigned to agent",
        title: "US-312 · Redis session rate-limiting",
        meta: "Epic: Auth Hardening · 5 pts · High",
        highlight: "Cloud Agent started on walnut-ai/us-312-redis-cache",
      },
      {
        badge: "GH",
        source: "GitHub",
        status: "PR #84 opened",
        title: "feat(auth): Redis session rate-limiting middleware",
        meta: "+148 / -12 lines in 4 files · Draft PR",
        highlight: "24/24 regression tests green before submission",
      },
    ],
  },
  stats: [
    { value: "0 Min", label: "Developer time for boilerplate", sub: "Hand off repetitive tickets directly to autonomous agents" },
    { value: "10x", label: "Parallel story execution", sub: "Concurrent agents across modules and services" },
    { value: "100%", label: "Branch & PR isolation", sub: "Every change lands on its own branch for review" },
  ],
  steps: {
    eyebrow: "Autonomous velocity",
    title: "Stop burning senior engineering hours on routine boilerplate",
    description:
      "Assign stories to WalnutAI Cloud Agents and let your engineering team focus on high-leverage architectural and customer challenges.",
    items: [
      {
        title: "Assign story",
        desc: "Trigger an agent from Jira, Linear, or WalnutAI workboards with linked acceptance criteria.",
      },
      {
        title: "Agent implementation",
        desc: "Autonomous agents navigate the codebase, write code, run tests, and self-correct.",
      },
      {
        title: "Review PR",
        desc: "Delivers a complete pull request with diff summaries, ready for senior approval.",
      },
    ],
  },
  live: {
    eyebrow: "Agent work output",
    title: "Delivered to your Git host",
    description:
      "Every PR is created on a separate branch, accompanied by test suites and verifiable commit logs.",
    cards: [
      {
        source: "walnut-ai/us-312-redis-cache",
        status: "PR #84 opened",
        title: "feat(auth): Redis session rate-limiting middleware",
        meta: "+148 / -12 lines in 4 files · tests/rate-limit.spec.ts added",
        footer: "Passed local regression suite (24/24 tests green)",
      },
      {
        source: "walnut-ai/us-205-webhook-retry",
        status: "PR #85 opened",
        title: "feat(billing): Exponential backoff with jitter on webhook failure",
        meta: "+86 / -4 lines in 2 files · Read US-205 from Jira sync",
        footer: "Verified zero regression in billing pipeline",
      },
      {
        source: "walnut-ai/us-408-export-csv",
        status: "Review feedback addressed",
        title: "feat(reports): Chunked streaming export for large CSV datasets",
        meta: "+210 / -35 lines in 5 files · Comment from @techlead",
        footer: "Fix commit c8f192 pushed — all CI checks passing",
      },
    ],
  },
  capabilities: {
    eyebrow: "Comprehensive coverage",
    title: "Supported agent capabilities",
    items: [
      {
        tag: "Full-stack",
        title: "Full-stack story implementation",
        desc: "Handles multi-file features across controllers, database queries, and UI components.",
      },
      {
        tag: "Testing",
        title: "Self-healing test execution",
        desc: "Runs test runners in sandbox containers and adjusts code until all tests pass.",
      },
      {
        tag: "Reviews",
        title: "Reviewer feedback loop",
        desc: "Monitors PR comments via webhooks and pushes follow-up commits to resolve change requests.",
      },
      {
        tag: "Scale",
        title: "Multi-agent concurrency",
        desc: "Dispatches up to 20 agents simultaneously to burn down entire sprint modules overnight.",
      },
      {
        tag: "Git hosts",
        title: "GitHub, GitLab & Azure sync",
        desc: "Works with branch protection rules, draft statuses, and CI checks.",
      },
      {
        tag: "Visibility",
        title: "Live WebSocket log streaming",
        desc: "Watch agent thoughts, file reads, and bash tool calls stream in real time.",
      },
    ],
  },
  governance: {
    eyebrow: "Safe autonomy",
    title: "Autonomous speed.\nHuman gatekeeping.",
    description:
      "The Cloud Agent works strictly on isolated branches and delivers transparent pull requests. Your team reviews everything before it merges.",
    checklist: [
      "Zero direct commits to production or release branches",
      "Ephemeral containerized sandbox for build and test runs",
      "Automatic test verification before submitting PRs",
      "Two-way interaction through normal GitHub review comments",
    ],
    status: {
      label: "Agent sandbox active",
      title: "Agent safety & isolation",
      rows: [
        { key: "Direct main branch access", value: "Strictly prohibited" },
        { key: "PR delivery mode", value: "Draft PR only" },
        { key: "Compute isolation", value: "Isolated Docker container" },
      ],
    },
  },
  faqs: [
    {
      question: "What is an autonomous AI Cloud Agent?",
      answer:
        "An autonomous agent that reads requirements, explores your codebase, writes tests and implementation, and delivers a review-ready pull request without developer handholding.",
    },
    {
      question: "Does the Cloud Agent ever push directly to production?",
      answer:
        "Never. The agent isolates all work in dedicated feature branches (walnut-ai/[story-slug]) and opens draft pull requests for human review.",
    },
    {
      question: "How does the agent handle PR review comments?",
      answer:
        "Webhooks notify the agent when reviewers comment on PR lines. The agent ingests feedback, updates code, runs tests, and pushes fix commits automatically.",
    },
    {
      question: "Can multiple agents run simultaneously across a sprint?",
      answer:
        "Yes. You can dispatch concurrent agents across different modules or microservices with independent compute boundaries.",
    },
  ],
  cta: {
    eyebrow: "Clear your backlog",
    title: "Clear your sprint backlog overnight",
    description:
      "Deploy your first Cloud Agent in under 5 minutes and accelerate feature delivery across your engineering organization.",
  },
  related: [
    { title: "Auto-Fix Defects", desc: "Log a bug, get a verified fix PR", href: "/features/auto-fix-defects" },
    { title: "Jira & Azure DevOps Import", desc: "Assign agents straight from your workboard", href: "/features/jira-azure-import" },
    { title: "MCP Integration", desc: "Give agents your databases, Figma and APIs", href: "/features/mcp-integration" },
  ],
};

export default function CloudAgentPage() {
  return <FeaturePage data={data} />;
}
