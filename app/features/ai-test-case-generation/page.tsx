import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "AI Test Case Generation",
  hero: {
    eyebrow: "AI Test Case Generation",
    titleLine1: "Complete test suites.",
    titleLine2: "Generated in minutes.",
    description:
      "Generate exhaustive test cases, steps, edge cases and Playwright scripts directly from user stories, with complete human QA control.",
    cards: [
      {
        badge: "JI",
        source: "Jira Software",
        status: "Imported",
        title: "US-402 · Password Reset Flow",
        meta: "4 acceptance criteria · Auth & Identity · High",
        highlight: "14 test cases generated in under 5 minutes",
      },
      {
        badge: "PW",
        source: "Playwright export",
        status: "Ready",
        title: "password-reset.spec.ts",
        meta: "5 happy path · 6 negative · 3 security",
        highlight: "5 approved by QA · 9 ready for review",
      },
    ],
  },
  stats: [
    { value: "40%", label: "Faster test authoring", sub: "Cut manual test drafting time across every sprint" },
    { value: "< 5m", label: "Per story suite", sub: "Down from 30–45 minutes of manual writing" },
    { value: "100%", label: "Human review verified", sub: "Nothing is committed without QA approval" },
  ],
  steps: {
    eyebrow: "Generation pipeline",
    title: "Stop skipping test coverage when deadlines get tight",
    description:
      "Writing comprehensive test cases manually takes 30–45 minutes per story. WalnutAI creates full positive, negative and edge-case suites in under 5 minutes.",
    items: [
      {
        title: "Select stories",
        desc: "Pull requirements from Jira, Linear or GitHub issues with acceptance criteria.",
      },
      {
        title: "AI synthesis",
        desc: "Generates preconditions, steps, edge cases and Playwright automation scripts.",
      },
      {
        title: "Review & export",
        desc: "QA approves, edits inline and pushes directly to your test management tools.",
      },
    ],
  },
  live: {
    eyebrow: "Generated output sample",
    title: "Structured tests, ready for execution",
    description:
      "Every generated suite contains verified assertions, step-by-step logic and data fixtures.",
    cards: [
      {
        source: "Happy path",
        status: "Approved",
        title: "TC-101: Password Reset with Valid Token",
        meta: "3 steps · New compliant password · Redirect to /login",
        footer: "Expected: HTTP 200, session invalidated across all devices",
      },
      {
        source: "Edge case",
        status: "Ready for review",
        title: "TC-102: Expired Reset Token Handling",
        meta: "3 steps · Reset link opened after 60+ minutes",
        footer: "Expected: form disabled, 'Reset token has expired' shown",
      },
      {
        source: "Security / abuse",
        status: "Ready for review",
        title: "TC-103: Rate Limit on Consecutive Attempts",
        meta: "2 steps · 6 rapid POSTs to /api/auth/reset within 60s",
        footer: "Expected: HTTP 429 with Retry-After header present",
      },
    ],
  },
  capabilities: {
    eyebrow: "Comprehensive coverage",
    title: "Supported testing dimensions",
    items: [
      {
        tag: "Functional",
        title: "Happy path & user journeys",
        desc: "Validates standard business workflows and expected user outcomes.",
      },
      {
        tag: "Validation",
        title: "Negative & boundary testing",
        desc: "Generates tests for illegal characters, max payload limits and null states.",
      },
      {
        tag: "Security",
        title: "Auth & permission matrices",
        desc: "Tests role-based access control across admin, member and guest scopes.",
      },
      {
        tag: "Automation",
        title: "Playwright & Cypress export",
        desc: "Converts approved test cases into production-ready test automation scripts.",
      },
      {
        tag: "Integrations",
        title: "CSV, TestRail & Zephyr sync",
        desc: "One-click export directly into existing test management databases.",
      },
      {
        tag: "Microservices",
        title: "Cross-service API scenarios",
        desc: "Creates multi-endpoint contract tests matching Swagger / OpenAPI schemas.",
      },
    ],
  },
  governance: {
    eyebrow: "Quality governance",
    title: "AI-generated tests.\nComplete control.",
    description:
      "No generated test case is committed without QA approval. Review, tweak or regenerate tests with tailored parameters before exporting to your suite.",
    checklist: [
      "Intuitive side-by-side verification interface",
      "One-click bulk approve or reject",
      "Inline step editing and test parameter tuning",
      "Direct push to Jira, Zephyr, TestRail and Git",
    ],
    status: {
      label: "Review & approval queue",
      title: "WalnutAI generated 14 test cases for US-402",
      rows: [
        { key: "Happy path (positive)", value: "5 approved" },
        { key: "Negative scenarios", value: "6 ready for review" },
        { key: "Automation export", value: "Playwright (.spec.ts)" },
      ],
    },
  },
  faqs: [
    {
      question: "Can WalnutAI generate tests from Jira or Linear user stories?",
      answer:
        "Yes. WalnutAI connects directly to Jira, Azure DevOps and Linear to parse acceptance criteria and generate full suites with zero manual prompting.",
    },
    {
      question: "How accurate are AI-generated test cases?",
      answer:
        "Test cases are grounded in your requirements and codebase context. QA engineers retain full approval control through a side-by-side review interface.",
    },
    {
      question: "How many test scenarios are generated per story?",
      answer:
        "Typically 5 to 15 cases covering happy path flows, boundary inputs, authentication states, validation rules and error handling.",
    },
    {
      question: "Can we export generated tests to automation frameworks?",
      answer:
        "Yes. Approved manual test cases can be exported directly into Playwright or Cypress automation scaffolds with smart step recording.",
    },
  ],
  cta: {
    eyebrow: "Accelerate QA",
    title: "Full test coverage for every sprint",
    description:
      "Draft comprehensive test suites in minutes. Free your QA engineers to focus on high-impact exploratory testing.",
  },
  related: [
    { title: "Jira & Azure DevOps Import", desc: "Bring stories in with full field mapping", href: "/features/jira-azure-import" },
    { title: "Smart Test Recording", desc: "Turn live sessions into automated tests", href: "/features/smart-test-recording" },
    { title: "Requirement Traceability Matrix", desc: "Link every story to tests and defects", href: "/features/requirement-traceability-matrix" },
  ],
};

export default function AiTestCaseGenerationPage() {
  return <FeaturePage data={data} />;
}
