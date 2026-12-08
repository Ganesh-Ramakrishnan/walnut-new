import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "Smart Test Recording",
  hero: {
    eyebrow: "Smart Test Recording",
    titleLine1: "Drop a URL.",
    titleLine2: "Walk away with tests.",
    description:
      "Interact with your web or mobile app. WalnutAI captures every click, gesture and network call, converting sessions into structured manual tests and automated scripts.",
    cards: [
      {
        badge: "WA",
        source: "Web App E2E Session #412",
        status: "Recorded",
        title: "User Checkout with Discount Voucher",
        meta: "Chrome / Web · 7 steps · 3 assertions",
        highlight: "Converted to Playwright (.spec.ts) in 1 click",
      },
      {
        badge: "IO",
        source: "Native Mobile Session #108",
        status: "Converted",
        title: "Biometric Login & Push Notification Prompt",
        meta: "iOS 18 (iPhone 16 Pro) · 5 steps · Touch ID mock",
        highlight: "Appium script ready for CI",
      },
    ],
  },
  stats: [
    { value: "0 Lines", label: "No manual code scripting", sub: "Just interact with your application as a standard user" },
    { value: "6", label: "Platforms", sub: "Web, iOS, Android, API, DB, Mainframe" },
    { value: "1-Click", label: "Playwright script export", sub: "Production-ready code from every session" },
  ],
  steps: {
    eyebrow: "Zero scripting required",
    title: "Stop writing fragile UI locators by hand",
    description:
      "Writing test scripts line by line takes days. WalnutAI captures live browser or mobile actions and generates resilient tests with self-healing locators.",
    items: [
      {
        title: "Launch app",
        desc: "Open any web URL or start a live Android / iOS mobile recording session.",
      },
      {
        title: "Perform actions",
        desc: "Click, input values and navigate naturally while WalnutAI records in the background.",
      },
      {
        title: "Export tests",
        desc: "Outputs Given-When-Then manual tests and production-ready Playwright code.",
      },
    ],
  },
  live: {
    eyebrow: "Recorded session telemetry",
    title: "Live recorded workflows, converted to automation",
    description:
      "Automatic step structuring, screenshot capture and resilient selector synthesis for every session.",
    cards: [
      {
        source: "Chrome / Web",
        status: "Recorded & converted",
        title: "Session #412: User Checkout with Discount Voucher",
        meta: "7 steps · 3 assertions · Screenshots on every step",
        footer: "Playwright (.spec.ts) ready",
      },
      {
        source: "iOS 18 (iPhone 16 Pro)",
        status: "Recorded & converted",
        title: "Session #108: Biometric Login & Push Prompt",
        meta: "5 steps · Touch ID mock · Live device feed",
        footer: "Appium script ready",
      },
      {
        source: "REST API & Postgres",
        status: "Recorded & converted",
        title: "Session #89: OAuth Token Refresh & Profile Query",
        meta: "4 calls · Request payloads & headers captured",
        footer: "JSON schema assertions passing",
      },
    ],
  },
  capabilities: {
    eyebrow: "Comprehensive coverage",
    title: "Supported recording targets",
    items: [
      {
        tag: "Web",
        title: "Modern web applications",
        desc: "Supports React, Angular, Vue and complex SPAs with dynamic shadow DOM elements.",
      },
      {
        tag: "Mobile",
        title: "Native Android & iOS apps",
        desc: "Streams real and virtual device screens with tap, scroll and pinch detection.",
      },
      {
        tag: "APIs",
        title: "REST & GraphQL APIs",
        desc: "Captures in-flight HTTP request payloads, headers and status code assertions.",
      },
      {
        tag: "Databases",
        title: "Database state verification",
        desc: "Automates SQL assertions to confirm database mutations match UI expectations.",
      },
      {
        tag: "Automation",
        title: "Playwright & Appium export",
        desc: "Produces readable TypeScript and Python scripts ready for CI pipelines.",
      },
      {
        tag: "Resilience",
        title: "AI self-healing locators",
        desc: "Combines data attributes, ARIA roles and visual position to prevent brittle failures.",
      },
    ],
  },
  governance: {
    eyebrow: "Test automation",
    title: "Recorded once.\nTrusted by engineers.",
    description:
      "Bridge the gap between manual testers and automation engineers. WalnutAI turns exploratory sessions into clean, version-controlled scripts.",
    checklist: [
      "No brittle XPath: combines ARIA roles, test IDs and text",
      "Exports directly into Playwright, Cypress and Appium repositories",
      "Screenshot evidence attached automatically to every step",
      "Instant re-execution in your CI/CD regression pipelines",
    ],
    status: {
      label: "Test suite review queue",
      title: "Session #412 ready for approval",
      rows: [
        { key: "Locator resilience", value: "100% multi-strategy" },
        { key: "Assertions extracted", value: "7 steps verified" },
        { key: "Export compatibility", value: "Playwright / Jira ready" },
      ],
    },
  },
  faqs: [
    {
      question: "What is smart test recording?",
      answer:
        "Smart recording captures interactions with web and mobile applications (clicks, inputs, gestures) and converts them into structured, reusable test cases without manual scripting.",
    },
    {
      question: "Which platforms are supported for recording?",
      answer:
        "Web applications (all browsers), native iOS and Android apps, backend APIs, databases and enterprise terminal mainframes.",
    },
    {
      question: "Do testers need programming experience to create tests?",
      answer:
        "No. Testers simply use the application as a normal user. WalnutAI records the session and writes both manual test instructions and automated Playwright scripts.",
    },
    {
      question: "Can recorded tests be edited after the session?",
      answer:
        "Yes. You can edit steps, add assertions, parameterize test data or re-record specific segments in the visual editor.",
    },
  ],
  cta: {
    eyebrow: "Rapid test creation",
    title: "Record your first automated test today",
    description:
      "Launch a live recording session in seconds and export complete Playwright suites.",
  },
  related: [
    { title: "AI Test Case Generation", desc: "API, UI and integration tests from stories", href: "/features/ai-test-case-generation" },
    { title: "Test Execution & Reporting", desc: "Parallel runs with live dashboards", href: "/features/test-execution-reporting" },
    { title: "Auto-Fix Defects", desc: "Turn failures into fix pull requests", href: "/features/auto-fix-defects" },
  ],
};

export default function SmartTestRecordingPage() {
  return <FeaturePage data={data} />;
}
