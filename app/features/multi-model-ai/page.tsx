import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "Multi-Model AI Config",
  hero: {
    eyebrow: "Multi-Model AI Config",
    titleLine1: "Your models. Your keys.",
    titleLine2: "Zero vendor lock-in.",
    description:
      "Connect OpenAI, Anthropic Claude, Google Gemini, Azure, Bedrock, or local Ollama. Configure routing and spend controls per project.",
    cards: [
      {
        badge: "CL",
        source: "Routing rule · Code generation",
        status: "Active route",
        title: "Cloud Agent PRs → Claude 3.5 Sonnet",
        meta: "Anthropic / AWS Bedrock · 200k context · Flagship reasoning",
        highlight: "Spend cap: $100 / project / mo · alert at 80%",
      },
      {
        badge: "OL",
        source: "Routing rule · Air-gapped",
        status: "Self-hosted",
        title: "Regulated repos → Llama 3.3 70B via Ollama",
        meta: "Local / Private VPC · 0 external calls",
        highlight: "Fallback from GPT-4o when data must stay on-prem",
      },
    ],
  },
  stats: [
    { value: "BYOK", label: "Bring your own provider keys", sub: "AES-256 encrypted with zero markup on model API rates" },
    { value: "6+", label: "Major AI providers supported", sub: "OpenAI, Anthropic, Gemini, Azure, Bedrock, Ollama" },
    { value: "100%", label: "Air-gapped on-premise capable", sub: "Local inference with zero external traffic" },
  ],
  steps: {
    eyebrow: "Cost & provider freedom",
    title: "Stop being trapped in a single closed-ecosystem model pool",
    description:
      "Swap models as prices drop and capabilities advance. Route tasks dynamically to the fastest, cheapest, or most powerful model available.",
    items: [
      {
        title: "Select provider",
        desc: "Add Anthropic, OpenAI, Azure, Gemini, or point to local Ollama endpoints.",
      },
      {
        title: "Set routing rules",
        desc: "Assign specific models to code generation, planning, or test synthesis.",
      },
      {
        title: "Budget controls",
        desc: "Define monthly token spend caps with automated notification triggers.",
      },
    ],
  },
  live: {
    eyebrow: "Model routing telemetry",
    title: "Live multi-model deployment telemetry",
    description:
      "Optimized per-task allocation across cloud providers and on-premise hardware.",
    cards: [
      {
        source: "Anthropic / AWS Bedrock",
        status: "Active route",
        title: "Claude 3.5 Sonnet",
        meta: "Complex code generation & agentic planning",
        footer: "200k context · Flagship reasoning",
      },
      {
        source: "OpenAI / Azure OpenAI",
        status: "Active route",
        title: "GPT-4o & o-series",
        meta: "Fast test generation & AST synthesizing",
        footer: "128k context · High throughput",
      },
      {
        source: "Local / Private VPC",
        status: "Self-hosted",
        title: "Llama 3.3 70B via Ollama",
        meta: "Air-gapped compliance & zero data leakage",
        footer: "0 external calls · 100% on-prem",
      },
    ],
  },
  capabilities: {
    eyebrow: "Comprehensive coverage",
    title: "Supported model configurations",
    items: [
      {
        tag: "Direct API",
        title: "Direct Anthropic & OpenAI",
        desc: "Connect your production API keys with zero platform markup or subscription locks.",
      },
      {
        tag: "Enterprise cloud",
        title: "AWS Bedrock & Azure OpenAI",
        desc: "Use your existing enterprise cloud commitments and data residency compliance zones.",
      },
      {
        tag: "Air-gapped",
        title: "Ollama & vLLM on-premise",
        desc: "Run inference on private GPU clusters with zero external network connectivity.",
      },
      {
        tag: "FinOps",
        title: "Granular monthly budgets",
        desc: "Enforce hard token ceilings per team or repository to avoid unexpected billing spikes.",
      },
      {
        tag: "Routing",
        title: "Task-specific route overrides",
        desc: "Use high-speed models for test cases while reserving reasoning models for gap analysis.",
      },
      {
        tag: "Security",
        title: "Encrypted credential vault",
        desc: "AES-256 encrypted at rest, decrypted only in memory during model execution.",
      },
    ],
  },
  governance: {
    eyebrow: "Model governance",
    title: "Total autonomy over\nmodel spend & security.",
    description:
      "Your data is never pooled or used to train third-party foundation models. With BYOK and local Ollama, you keep full sovereignty over inference spend and IP.",
    checklist: [
      "Zero model training on your codebase, user stories, or test suites",
      "Direct provider billing without intermediary percentage fees",
      "Hard project-level monthly spending limits and threshold alerts",
      "Seamless fallback routing between frontier models and local nodes",
    ],
    status: {
      label: "AES-256 key encryption active",
      title: "Model security & key vault",
      rows: [
        { key: "Credential storage", value: "Encrypted at rest (AES-256)" },
        { key: "Data retention policy", value: "Zero model training" },
        { key: "Active cost ceiling", value: "$100 / project / mo" },
      ],
    },
  },
  faqs: [
    {
      question: "Which AI model providers are supported?",
      answer:
        "OpenAI (GPT-4o, o1, o3-mini), Anthropic Claude 3.5, Google Gemini 2.0, AWS Bedrock, Azure OpenAI, and local Ollama.",
    },
    {
      question: "How are API credentials secured?",
      answer:
        "Keys are encrypted at rest with AES-256 and decrypted only in ephemeral memory during execution. We never log secret keys.",
    },
    {
      question: "Can we run WalnutAI entirely air-gapped?",
      answer:
        "Yes. By connecting WalnutAI to local Ollama or vLLM instances, all inference runs inside your firewall with zero external traffic.",
    },
    {
      question: "What happens when a project reaches its spend cap?",
      answer:
        "WalnutAI sends an alert and safely pauses further automated LLM operations for that project until limits are adjusted by an admin.",
    },
  ],
  cta: {
    eyebrow: "Custom intelligence",
    title: "Bring your preferred AI models to WalnutAI",
    description:
      "Configure your API keys or connect local Ollama inference in under 5 minutes.",
  },
  related: [
    { title: "Analytics & LLM Insights", desc: "Track token spend and quality trends per sprint", href: "/features/analytics-llm-insights" },
    { title: "RBAC & Audit Logs", desc: "Role-based access and tamper-proof audit trails", href: "/features/rbac-audit-logs" },
    { title: "Cloud Agent", desc: "Assign a story, get a draft PR", href: "/features/cloud-agent" },
  ],
};

export default function MultiModelAIPage() {
  return <FeaturePage data={data} />;
}
