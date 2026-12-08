import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "Figma Import",
  hero: {
    eyebrow: "Figma Import",
    titleLine1: "Your designs in Figma.",
    titleLine2: "Stories ready to build.",
    description:
      "Connect directly to your Figma workspace. Vision AI translates UI screens, interactive flows, and design variants into structured user stories.",
    cards: [
      {
        badge: "FG",
        source: "Figma · Checkout / Payment Modal (v2.4)",
        status: "3 stories",
        title: "US-301 · Stripe Payment Processing & 3D Secure",
        meta: "Tokens: #f97316 primary · 16px radius · Inter 600",
        highlight: "Declined cards show an error toast without clearing inputs",
      },
      {
        badge: "WA",
        source: "WalnutAI Workboard",
        status: "Generated",
        title: "US-108 · Multi-Role Team Member Invitation",
        meta: "Onboarding / Role Selection · 2 stories",
        highlight: "Continue disabled until one valid email is entered",
      },
    ],
  },
  stats: [
    { value: "0 Uploads", label: "Direct Figma API integration", sub: "No PDF exporting or manual screenshot pasting" },
    { value: "5 Min", label: "To extract entire design flows", sub: "From frame selection to workboard-ready stories" },
    { value: "100%", label: "Behavior-aware criteria", sub: "States, validations and flows — not just layouts" },
  ],
  steps: {
    eyebrow: "Design-to-code alignment",
    title: "Stop guessing requirements from static Figma mockups",
    description:
      "Product managers and developers spend hours translating screens into Jira cards. WalnutAI parses UI behavior and outputs ready-to-build acceptance criteria in seconds.",
    items: [
      {
        title: "Select Figma frame",
        desc: "Paste any Figma URL or select frames directly inside the WalnutAI workspace.",
      },
      {
        title: "Vision synthesis",
        desc: "Multimodal vision models analyze interactive inputs, states, and error handling.",
      },
      {
        title: "Sync to workboard",
        desc: "Push structured user stories directly to Jira, Linear, or test generation pipelines.",
      },
    ],
  },
  live: {
    eyebrow: "Synthesized story telemetry",
    title: "Design-derived stories, ready for engineering",
    description:
      "Automatically extracts UI state machines, input validations, and design system tokens.",
    cards: [
      {
        source: "Figma frame · Checkout / Payment Modal (v2.4)",
        status: "3 stories generated",
        title: "US-301: Stripe Payment Processing & 3D Secure",
        meta: "3D Secure challenge launches biometric iframe overlay",
        footer: "Tokens: #f97316 (Primary), 16px border-radius, Inter 600",
      },
      {
        source: "Figma frame · Onboarding / Role Selection",
        status: "2 stories generated",
        title: "US-108: Multi-Role Team Member Invitation",
        meta: "Admin, Developer and Guest roles · 72-hour invite expiry",
        footer: "Components: SegmentedControl, InviteTagInput, PrimaryButton",
      },
      {
        source: "Figma frame · Settings / API Key Management",
        status: "4 stories generated",
        title: "US-420: Scoped API Key Creation & Revocation",
        meta: "Masked one-time secret display · confirm before revocation",
        footer: "State variants: Default, KeyCreatedSuccess, RevokeAlert",
      },
    ],
  },
  capabilities: {
    eyebrow: "Comprehensive coverage",
    title: "Supported Figma extraction dimensions",
    items: [
      {
        tag: "Interactions",
        title: "Interactive prototype noodles",
        desc: "Traces on-click and hover triggers to map multi-step onboarding and modal flows.",
      },
      {
        tag: "States",
        title: "Component state variants",
        desc: "Discovers hover, active, disabled, and error states across component sets.",
      },
      {
        tag: "Tokens",
        title: "Design system tokens",
        desc: "Exports color variables, typography styles, and spacing rules alongside stories.",
      },
      {
        tag: "Forms",
        title: "Form & validation rules",
        desc: "Extracts regex constraints, required field markers, and inline error states.",
      },
      {
        tag: "Workboards",
        title: "Jira & Linear sync",
        desc: "Direct push to project workboards with attached frame thumbnail references.",
      },
      {
        tag: "Automation",
        title: "Downstream test generation",
        desc: "Feeds extracted UI criteria straight into Playwright automation script generators.",
      },
    ],
  },
  governance: {
    eyebrow: "Design alignment",
    title: "Bridge the gap between\ndesigners and developers.",
    description:
      "Eliminate misunderstandings during implementation. User stories precisely reflect design state machines, typography tokens, and interaction flows.",
    checklist: [
      "Direct API sync without manual file exports or screenshots",
      "Automatic Given-When-Then criteria generation for QA",
      "Component variant and Auto Layout state extraction",
      "Linkable to Cloud Agents for autonomous UI code creation",
    ],
    status: {
      label: "Design file sync active",
      title: "Figma integration health",
      rows: [
        { key: "Figma workspace link", value: "Connected (REST API)" },
        { key: "Vision model accuracy", value: "100% fidelity" },
        { key: "Downstream readiness", value: "Jira / Playwright ready" },
      ],
    },
  },
  faqs: [
    {
      question: "How does Figma-to-story extraction work?",
      answer:
        "WalnutAI connects via the Figma REST API, analyzes selected frames with vision AI models, and translates visual layouts into structured user stories with acceptance criteria.",
    },
    {
      question: "Do I need to export design files first?",
      answer:
        "No. WalnutAI connects directly to Figma links. There is zero manual exporting of PDFs or PNG images required.",
    },
    {
      question: "Can WalnutAI understand interactive prototypes?",
      answer:
        "Yes. The vision model inspects prototype noodles and click triggers to deduce conditional user navigation and multi-step modal workflows.",
    },
    {
      question: "Does it support Auto Layout and design system variants?",
      answer:
        "Yes. WalnutAI parses variant properties (e.g. disabled, hover, active, error states) to generate comprehensive positive and negative test cases.",
    },
  ],
  cta: {
    eyebrow: "Accelerate delivery",
    title: "Turn Figma screens into code-ready stories",
    description:
      "Link your Figma project in seconds and generate complete user stories and acceptance criteria.",
  },
  related: [
    { title: "Intelligence Hub", desc: "Turn any document into structured stories", href: "/features/intelligence-hub" },
    { title: "Cloud Agent", desc: "Assign a story, get a draft PR", href: "/features/cloud-agent" },
    { title: "AI Test Case Generation", desc: "API, UI and integration tests from stories", href: "/features/ai-test-case-generation" },
  ],
};

export default function FigmaImportPage() {
  return <FeaturePage data={data} />;
}
