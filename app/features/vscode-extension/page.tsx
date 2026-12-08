import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "VS Code Extension",
  hero: {
    eyebrow: "Developer tooling",
    titleLine1: "AI coding assistant.",
    titleLine2: "Right inside VS Code.",
    description:
      "Write, debug, and heal tests in your editor. WalnutAI brings autonomous agent workflows, AST-aware test generation, and real-time failure diagnostics to VS Code.",
    cards: [
      {
        badge: "VS",
        source: "WalnutAI: Editor Sidecar",
        status: "Agent active",
        title: "Generate Playwright spec from source",
        meta: "Parsed: src/components/billing/PaymentModal.tsx",
        highlight: "Plan ready · 3 files to create, 1 to update",
      },
      {
        badge: "WA",
        source: "Auto-heal selector mismatch",
        status: "Diff created",
        title: "PaymentModal.spec.ts · Line 42",
        meta: "#submit-btn → getByRole('button', { name: 'Pay' })",
        highlight: "Review in split-diff · Accept all, reject, or edit",
      },
    ],
  },
  stats: [
    { value: "0ms", label: "Context switch", sub: "Testing intelligence where you already write code" },
    { value: "100%", label: "AST precision", sub: "Typed tests from real interfaces and props" },
    { value: "Local", label: "Zero cloud leak", sub: "Source code and secrets stay on your machine" },
  ],
  steps: {
    eyebrow: "Never leave your editor",
    title: "End-to-end testing intelligence, embedded in VS Code",
    description:
      "Context-switching between web dashboards, logs, and your IDE kills productivity. WalnutAI brings the whole loop into the editor.",
    items: [
      {
        title: "Ask, Plan, Act",
        desc: "Ask architecture questions, create multi-file test plans, and execute autonomous code changes.",
      },
      {
        title: "Instant test scaffolding",
        desc: "Right-click any component or API route to generate Playwright, Cypress, or Jest suites in seconds.",
      },
      {
        title: "Integrated debug bridge",
        desc: "Click failed tests to inspect browser traces and step screenshots, then apply auto-fixes in place.",
      },
    ],
  },
  live: {
    eyebrow: "The IDE loop",
    title: "From new feature to self-healing tests",
    description:
      "Analyze code, generate specs, run from the gutter, and review diffs — all without leaving the editor.",
    cards: [
      {
        source: "Plan mode",
        status: "Plan ready",
        title: "Cover PaymentModal checkout flow",
        meta: "AST indexed: PaymentModal.tsx + 4 dependencies",
        footer: "3 spec files proposed matching your repo's conventions",
      },
      {
        source: "Gutter runner",
        status: "Running",
        title: "PaymentModal.spec.ts · 8 tests",
        meta: "Local runner bridge · integrated terminal port 9222",
        footer: "7 passed · 1 failed — selector mismatch detected",
      },
      {
        source: "Agent mode",
        status: "Diff ready",
        title: "Auto-heal: replace #submit-btn with role-based locator",
        meta: "Native split-diff review · 1 file changed",
        footer: "Rerun green — 8/8 tests passing, ready to commit",
      },
    ],
  },
  capabilities: {
    eyebrow: "Supported capabilities",
    title: "Built for high-velocity developers",
    items: [
      {
        tag: "Scaffolding",
        title: "AST-aware scaffolding",
        desc: "Understands TypeScript interfaces, React props, and routes to generate accurately typed tests.",
      },
      {
        tag: "Agent",
        title: "Autonomous agent loop",
        desc: "Inspects errors, proposes edits, and reruns tests until all assertions pass.",
      },
      {
        tag: "Healing",
        title: "Instant selector repair",
        desc: "Detects broken DOM selectors during local runs and suggests role-based replacements.",
      },
      {
        tag: "Frameworks",
        title: "Multi-framework support",
        desc: "Playwright, Cypress, Jest, Vitest, Mocha, and PyTest with auto-detected configuration.",
      },
      {
        tag: "Traceability",
        title: "Workboard sync",
        desc: "Link generated tests to Jira tickets and WalnutAI workboards without leaving the editor.",
      },
      {
        tag: "Security",
        title: "Local security boundary",
        desc: "Code and secrets stay local. Route LLM calls through your own keys or local models.",
      },
    ],
  },
  governance: {
    eyebrow: "Enterprise privacy",
    title: "Your code.\nYour rules.",
    description:
      "The WalnutAI VS Code extension is engineered to comply with the strictest corporate infosec policies.",
    checklist: [
      "Strict .gitignore and .walnutignore file masking",
      "Configurable private proxy and air-gapped LLM routing",
      "Zero code retention or training on customer data",
      "Bring your own keys — OpenAI, Anthropic, Ollama, or vLLM",
    ],
    status: {
      label: "Compliant",
      title: "Extension security status",
      rows: [
        { key: "Telemetry", value: "Disabled" },
        { key: "Model gateway", value: "Custom endpoint (TLS 1.3)" },
        { key: "File buffers", value: "Never leave the workspace" },
      ],
    },
  },
  faqs: [
    {
      question: "How do I install the extension?",
      answer:
        "Search for \"WalnutAI\" in the VS Code Marketplace or install it from the command line with code --install-extension walnutai.walnut-vscode.",
    },
    {
      question: "Does it support Cursor, Windsurf, or VSCodium?",
      answer:
        "Yes. The extension is packaged as a standard VSIX and is fully compatible with VS Code, Cursor, Windsurf, and OpenVSX-compliant editors.",
    },
    {
      question: "Can I use my own API keys (OpenAI, Anthropic, or Ollama)?",
      answer:
        "Yes. Configure your own API keys or point the extension at local LLM instances such as Ollama or vLLM running on your workstation.",
    },
  ],
  cta: {
    eyebrow: "Developer workflow",
    title: "Supercharge your development workflow",
    description:
      "Install the WalnutAI VS Code extension and start generating, running, and healing tests directly in your editor.",
  },
  related: [
    { title: "Cloud Agent", desc: "Hand whole stories to autonomous agents", href: "/features/cloud-agent" },
    { title: "MCP Integration", desc: "Connect external tools to your agents", href: "/features/mcp-integration" },
    { title: "AI Test Case Generation", desc: "API, UI and integration tests from stories", href: "/features/ai-test-case-generation" },
  ],
};

export default function VSCodeExtensionPage() {
  return <FeaturePage data={data} />;
}
