import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "RBAC & Audit Logs",
  hero: {
    eyebrow: "RBAC & Audit Logs",
    titleLine1: "Enterprise access.",
    titleLine2: "Immutable audit trails.",
    description:
      "Granular role-based access control, multi-tenant workspace isolation, and tamper-proof audit trails designed for SOC 2 and ISO compliance.",
    cards: [
      {
        badge: "RB",
        source: "Role definition",
        status: "Enforced",
        title: "Tester · Payments workspace",
        meta: "Run tests · Edit test cases · View reports · No Cloud Agent commits",
        highlight: "Synced from Okta via SAML 2.0 SSO",
      },
      {
        badge: "AL",
        source: "Audit log entry",
        status: "Verified",
        title: "requirement.criteria_update",
        meta: "sarah.pm@acme.corp · US-312: Stripe Webhook Idempotency",
        highlight: "Diff: +1 acceptance criteria · SHA-256 hash verified",
      },
    ],
  },
  stats: [
    { value: "SOC 2", label: "Audit compliance ready", sub: "Immutable event tracking with zero deletion capability" },
    { value: "5 Roles", label: "Default granular permissions", sub: "Admin, Manager, Tester, Developer and Viewer" },
    { value: "Indefinite", label: "Log retention on Enterprise", sub: "Meets long-term regulatory retention policies" },
  ],
  steps: {
    eyebrow: "Enterprise governance",
    title: "Stop failing compliance audits from missing change logs",
    description:
      "Every requirement edit, test run, code generation prompt, and defect resolution is permanently indexed with actor identity and timestamped diffs.",
    items: [
      {
        title: "Assign roles",
        desc: "Configure access levels across project teams with SSO & SAML support.",
      },
      {
        title: "Immutable tracking",
        desc: "Captures all user and AI agent events with cryptographic tamper checks.",
      },
      {
        title: "Audit export",
        desc: "Export compliance reports for SOC 2, ISO 27001, and HIPAA in seconds.",
      },
    ],
  },
  live: {
    eyebrow: "Audit stream telemetry",
    title: "Real-time immutable security audit events",
    description:
      "Tamper-proof event logs capturing human actions and autonomous AI operations alike.",
    cards: [
      {
        source: "Lead QA Engineer · alex.dev@acme.corp",
        status: "Logged & verified",
        title: "test_suite.bulk_approve",
        meta: "Target: Sprint 42 Automated Regression Suite · IP 192.168.1.104",
        footer: "2 mins ago · Cryptographic hash verified",
      },
      {
        source: "Product Manager · sarah.pm@acme.corp",
        status: "Logged & verified",
        title: "requirement.criteria_update",
        meta: "Target: US-312: Stripe Webhook Idempotency · IP 10.0.4.12",
        footer: "14 mins ago · Diff: +1 acceptance criteria",
      },
      {
        source: "Autonomous Service Principal · walnut-ai-agent-v1",
        status: "Logged & verified",
        title: "pr.create_branch",
        meta: "Target: walnut-ai/fix-def-219 · VPC internal gateway",
        footer: "28 mins ago · PR #104 opened on GitHub",
      },
    ],
  },
  capabilities: {
    eyebrow: "Comprehensive coverage",
    title: "Enterprise security dimensions",
    items: [
      {
        tag: "RBAC",
        title: "Granular role scoping",
        desc: "Control who can execute Cloud Agents, view test reports, or edit stories.",
      },
      {
        tag: "SSO",
        title: "SAML 2.0 & Okta SSO",
        desc: "Native integration with enterprise identity providers including Okta, Azure AD, and Google.",
      },
      {
        tag: "Immutable",
        title: "Append-only event ledger",
        desc: "Cryptographic hash verification ensures logs cannot be modified by any credential.",
      },
      {
        tag: "Compliance",
        title: "SOC 2 & ISO compliance export",
        desc: "Generate auditor-ready packages covering all project actions and changes.",
      },
      {
        tag: "Isolation",
        title: "Multi-tenant partitioning",
        desc: "Complete data isolation between business units, subsidiaries, or external clients.",
      },
      {
        tag: "Diff logs",
        title: "Before & after payload diffs",
        desc: "Every edit records the exact JSON state change for instant accountability.",
      },
    ],
  },
  governance: {
    eyebrow: "Enterprise trust",
    title: "Security and transparency\nbuilt for the enterprise.",
    description:
      "Confidently adopt autonomous AI engineering. WalnutAI pairs frontier intelligence with immutable accountability and zero-trust permission boundaries.",
    checklist: [
      "Zero ability for users or admins to alter historical audit trails",
      "Granular permission gates on autonomous Cloud Agent code commits",
      "Complete IP address, timestamp, and payload diff tracing",
      "Multi-tenant data isolation across enterprise business units",
    ],
    status: {
      label: "Tamper-proof audit policy active",
      title: "Enterprise chain of custody",
      rows: [
        { key: "Log integrity", value: "SHA-256 tamper proof" },
        { key: "SAML 2.0 identity sync", value: "Okta / Azure AD connected" },
        { key: "Compliance standard", value: "SOC 2 Type II / HIPAA ready" },
      ],
    },
  },
  faqs: [
    {
      question: "What default roles does WalnutAI include?",
      answer:
        "WalnutAI provides Admin, Manager, Tester, Developer, and Viewer roles with custom permission matrices available on Enterprise plans.",
    },
    {
      question: "How long are audit logs retained?",
      answer:
        "Audit logs are retained indefinitely on Enterprise subscriptions, adhering to regulatory long-term retention policies.",
    },
    {
      question: "Can administrators alter or purge audit logs?",
      answer:
        "No. Audit logs are strictly append-only and cryptographically immutable. Even account owners cannot delete historical entries.",
    },
    {
      question: "Are audit logs exportable for security audits?",
      answer:
        "Yes. You can export filtered logs as signed PDF or CSV packages with actor identities, IPs, and full JSON payload diffs.",
    },
  ],
  cta: {
    eyebrow: "Enterprise security",
    title: "Enforce enterprise access and auditability",
    description:
      "Configure SSO, define project roles, and establish tamper-proof audit trails in minutes.",
  },
  related: [
    { title: "Multi-Model AI Config", desc: "Your models, your keys, zero vendor lock-in", href: "/features/multi-model-ai" },
    { title: "Requirement Traceability Matrix", desc: "Link every requirement to its tests and results", href: "/features/requirement-traceability-matrix" },
    { title: "Cloud Agent", desc: "Assign a story, get a draft PR", href: "/features/cloud-agent" },
  ],
};

export default function RBACAuditLogsPage() {
  return <FeaturePage data={data} />;
}
