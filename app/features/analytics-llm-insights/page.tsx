import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "Analytics & LLM Insights",
  hero: {
    eyebrow: "Analytics & LLM Insights",
    titleLine1: "Quality trends & AI costs.",
    titleLine2: "One live dashboard.",
    description:
      "Track test execution trends, isolate flaky tests, and monitor AI model token spend across every sprint in real time.",
    cards: [
      {
        badge: "WA",
        source: "Sprint 42 Dashboard",
        status: "Live",
        title: "Release Pass Rate · 99.4%",
        meta: "+2.8% vs last sprint · 1,420 executions · 0 blockers",
        highlight: "14 flaky tests quarantined — 82% fewer false failures",
      },
      {
        badge: "AI",
        source: "AI Cost & Token Burn",
        status: "Under cap",
        title: "$42.10 / sprint · 4.2M tokens",
        meta: "Claude 3.5 & GPT-4o blended · 42% of monthly cap",
        highlight: "Spend threshold alerts routed to Slack",
      },
    ],
  },
  stats: [
    { value: "Real-time", label: "Execution & spend metrics", sub: "Continuous monitoring across test suites and AI models" },
    { value: "360°", label: "Quality & cost visibility", sub: "Tests, defects and model usage in one view" },
    { value: "1-Click", label: "Executive stakeholder reports", sub: "No manual spreadsheets or log pulls" },
  ],
  steps: {
    eyebrow: "Proactive quality",
    title: "Spot quality risks and cost spikes before release day",
    description:
      "Release-day dashboards only reveal what already broke. WalnutAI surfaces trend signals across sprints so you can remediate bottlenecks weeks before production.",
    items: [
      {
        title: "Aggregate data",
        desc: "Streams CI/CD execution results, defect logs, and AI API consumption automatically.",
      },
      {
        title: "Detect anomalies",
        desc: "AI correlates flaky test patterns, coverage gaps, and unexpected token spikes.",
      },
      {
        title: "Export insights",
        desc: "Generates executive PDF summaries and sends webhook alerts to Slack and Jira.",
      },
    ],
  },
  live: {
    eyebrow: "Telemetry dashboard",
    title: "Live metrics across quality & AI costs",
    description:
      "Unified visibility into automated test health, flaky assertions, and LLM budget telemetry.",
    cards: [
      {
        source: "Quality gate",
        status: "Passing",
        title: "Release Pass Rate: 99.4%",
        meta: "+2.8% vs last sprint · 1,420 automated executions",
        footer: "0 blocker defects across the regression suite",
      },
      {
        source: "Test stability",
        status: "Quarantined",
        title: "Flaky Test Reduction: 14 isolated",
        meta: "Alternating results on identical commit SHAs",
        footer: "-82% false failures — no longer blocking CI",
      },
      {
        source: "Budget control",
        status: "Under cap",
        title: "AI Cost & Token Burn: $42.10 / sprint",
        meta: "4.2M tokens · Claude 3.5 & GPT-4o blended",
        footer: "42% of monthly budget cap used",
      },
    ],
  },
  capabilities: {
    eyebrow: "Comprehensive coverage",
    title: "Supported analytics dimensions",
    items: [
      {
        tag: "Defects",
        title: "Defect velocity & escape rates",
        desc: "Correlates bugs caught before QA vs. those discovered during staging and production.",
      },
      {
        tag: "Stability",
        title: "Flaky test elimination",
        desc: "Flags non-deterministic assertions and tracks test stability across PR iterations.",
      },
      {
        tag: "FinOps",
        title: "Model cost & token auditing",
        desc: "Detailed cost attribution across GPT-4o, Claude 3.5 Sonnet, and Gemini models.",
      },
      {
        tag: "Velocity",
        title: "Sprint quality velocity",
        desc: "Measures cycle time from story definition to automated test verification.",
      },
      {
        tag: "Reporting",
        title: "Executive PDF & CSV reports",
        desc: "Leadership-ready summaries for release sign-off and stakeholder meetings.",
      },
      {
        tag: "Models",
        title: "Multi-model benchmarks",
        desc: "Compares accuracy, latency, and cost efficiency across AI model providers.",
      },
    ],
  },
  governance: {
    eyebrow: "Executive telemetry",
    title: "Stop compiling reports.\nStart acting on them.",
    description:
      "WalnutAI aggregates every test execution, gap analysis, and model query into a single pane of glass, so leadership reports take one click.",
    checklist: [
      "One-click PDF and CSV stakeholder report generation",
      "Real-time token cost and model ROI accounting",
      "Automated flaky test quarantining and alerts",
      "Cross-project velocity and escape defect comparisons",
    ],
    status: {
      label: "Executive quality summary",
      title: "Sprint 42 release readiness assessment",
      rows: [
        { key: "Regression pass rate", value: "99.4% (Passed)" },
        { key: "AI model budget used", value: "42% of monthly cap" },
        { key: "Release status", value: "Approved for production" },
      ],
    },
  },
  faqs: [
    {
      question: "What metrics does WalnutAI track across testing and AI usage?",
      answer:
        "Real-time pass/fail rates, defect velocity, test flakiness, execution speed, model token burn rates, and projected cloud AI spend.",
    },
    {
      question: "Can we set spending caps on AI models?",
      answer:
        "Yes. You can enforce monthly token limits and cost ceilings per project, user group, or specific capability.",
    },
    {
      question: "How does the platform isolate flaky tests?",
      answer:
        "WalnutAI detects tests that alternate results across identical commit SHAs, flags them with flakiness scores, and quarantines them from blocking CI.",
    },
    {
      question: "Can insights be exported to external BI or leadership tools?",
      answer:
        "Yes. Export PDF executive summaries, raw CSVs, or stream metric webhooks directly into Datadog, Grafana, or Jira.",
    },
  ],
  cta: {
    eyebrow: "Real-time visibility",
    title: "Take control of your quality & AI spend",
    description:
      "Monitor test execution, eradicate flaky assertions, and control model spend in one unified platform.",
  },
  related: [
    { title: "Multi-Model AI Config", desc: "Route tasks to the right model with spend caps", href: "/features/multi-model-ai" },
    { title: "Test Execution Reporting", desc: "Run results, evidence and trends per cycle", href: "/features/test-execution-reporting" },
    { title: "Gap Analysis", desc: "Find missing or outdated implementations", href: "/features/ai-gap-analysis" },
  ],
};

export default function AnalyticsLLMInsightsPage() {
  return <FeaturePage data={data} />;
}
