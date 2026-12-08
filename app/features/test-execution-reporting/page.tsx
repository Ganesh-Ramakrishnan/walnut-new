import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "Test Execution & Reporting",
  hero: {
    eyebrow: "Execution & Live Reporting",
    titleLine1: "Execute. Capture.",
    titleLine2: "Report instantly.",
    description:
      "Trigger parallel headless test runs across web, API and mobile. Logs, screenshots and video traces roll up into stakeholder-ready reports automatically.",
    cards: [
      {
        badge: "PW",
        source: "Live parallel runner",
        status: "12 threads",
        title: "Checkout E2E Suite (Playwright)",
        meta: "1,420 tests run · 3m 12s execution time",
        highlight: "98.4% pass · 0 flakes after self-healing",
      },
      {
        badge: "WA",
        source: "WalnutAI auto-triage",
        status: "Triaged",
        title: "Failed: expect(#checkout-btn) to be visible",
        meta: "Element covered by .cookie-banner-modal overlay",
        highlight: "Suggested fix: dismiss the cookie banner before checkout",
      },
    ],
  },
  stats: [
    { value: "10x", label: "Parallel scale", sub: "Hundreds of suites run concurrently on cloud runners" },
    { value: "3m 12s", label: "Execution time", sub: "1,420 tests across a 12-thread parallel run" },
    { value: "0 Flakes", label: "Self-healed", sub: "Timing jitter retried and quarantined automatically" },
  ],
  steps: {
    eyebrow: "Unified lifecycle",
    title: "Eliminate slow feedback loops and broken CI",
    description:
      "Flaky tests, buried stack traces and static PDF reports delay releases. WalnutAI streamlines parallel execution and auto-triages every failure.",
    items: [
      {
        title: "Matrix dispatch",
        desc: "Trigger runs via GitHub Actions, GitLab, Jenkins or CLI with smart sharding.",
      },
      {
        title: "Parallel execution & flake triage",
        desc: "Run cross-browser headless suites on auto-scaling runners; AI separates flakes from regressions.",
      },
      {
        title: "Interactive report",
        desc: "Publish rich HTML/JSON reports with videos, logs and Jira sync.",
      },
    ],
  },
  live: {
    eyebrow: "Actionable telemetry",
    title: "From failure to root cause in seconds",
    description:
      "Every failed assertion comes with full visual telemetry, correlated network payloads and AI-suggested code fixes.",
    cards: [
      {
        source: "Checkout E2E Suite (Playwright)",
        status: "98.4% pass",
        title: "Nightly regression · 12 threads",
        meta: "1,420 tests run · 3m 12s · DOM & console video replay",
        footer: "Recorded 24 frames @ 60fps · 12 XHR requests captured",
      },
      {
        source: "Payment Gateway Integration APIs",
        status: "100% pass",
        title: "Automated defect triage",
        meta: "Stack traces linked to recent git commits",
        footer: "Root cause: #409 HTTP Conflict in billing-service:L142",
      },
      {
        source: "Mobile Responsive Navigation",
        status: "Flaky auto-healed",
        title: "Cross-release trend analytics",
        meta: "Pass rate velocity and flaky hotspots per milestone",
        footer: "Sprint 38 velocity: +14% faster CI turnaround",
      },
    ],
  },
  capabilities: {
    eyebrow: "Comprehensive coverage",
    title: "Supported execution dimensions",
    items: [
      {
        tag: "Web",
        title: "E2E web runners",
        desc: "Native hooks for Playwright, Cypress, Selenium and Puppeteer with video and console capture.",
      },
      {
        tag: "APIs",
        title: "REST & GraphQL APIs",
        desc: "High-throughput contract testing, mock verification and latency benchmarks with curl replay.",
      },
      {
        tag: "Mobile",
        title: "Mobile Appium & Maestro",
        desc: "Run iOS simulator and Android emulator suites with full UI hierarchy dumps.",
      },
      {
        tag: "Resilience",
        title: "Auto-retry & healing",
        desc: "Dynamic wait tuning and fallback selectors keep brittle failures from delaying deploys.",
      },
      {
        tag: "Compliance",
        title: "Compliance export packs",
        desc: "Signed PDF and cryptographic audit logs for SOC 2, ISO 27001 and FDA validation.",
      },
      {
        tag: "CI/CD",
        title: "CI/CD gate integration",
        desc: "Webhook and CLI check-runs post PR summaries and enforce test pass thresholds.",
      },
    ],
  },
  governance: {
    eyebrow: "Intelligent diagnostics",
    title: "Stop hunting logs.\nStart fixing bugs.",
    description:
      "WalnutAI correlates the exact code diff, network request and DOM element state into an actionable bug card.",
    checklist: [
      "Interactive DOM inspector at the exact moment of failure",
      "HAR / network waterfall with status codes and payloads",
      "One-click Jira / GitHub issue pre-filled with logs",
      "AI-suggested remediation for every failed assertion",
    ],
    status: {
      label: "Auto-triage active",
      title: "Diagnostic inspection · Checkout E2E",
      rows: [
        { key: "Failed assertion", value: "#checkout-btn not visible" },
        { key: "Root cause", value: ".cookie-banner-modal overlay" },
        { key: "Remediation", value: "Accept banner before click" },
      ],
    },
  },
  faqs: [
    {
      question: "Which test automation frameworks are supported?",
      answer:
        "WalnutAI supports Playwright, Cypress, Selenium, Puppeteer, Jest, Vitest, PyTest and Appium with plug-and-play reporters and CI/CD actions.",
    },
    {
      question: "Can we run tests inside our private VPC or on-premise grid?",
      answer:
        "Yes. You can deploy our lightweight hybrid runner agent inside your Kubernetes cluster or private VPC, keeping all application traffic strictly on your network.",
    },
    {
      question: "How does AI detect flaky tests vs true regressions?",
      answer:
        "Our model analyzes execution histories, network timing anomalies, selector stability and retry consistency to distinguish genuine bugs from environment flakes.",
    },
  ],
  cta: {
    eyebrow: "Faster feedback",
    title: "Supercharge your test execution today",
    description:
      "Lightning-fast parallel execution, automated flake triage and crystal-clear reporting for your QA team.",
  },
  related: [
    { title: "Analytics & LLM Insights", desc: "Quality trends explained in plain language", href: "/features/analytics-llm-insights" },
    { title: "Auto-Fix Defects", desc: "Turn failures into fix pull requests", href: "/features/auto-fix-defects" },
    { title: "Smart Test Recording", desc: "Turn live sessions into automated tests", href: "/features/smart-test-recording" },
  ],
};

export default function TestExecutionReportingPage() {
  return <FeaturePage data={data} />;
}
