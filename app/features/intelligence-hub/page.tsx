import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "Intelligence Hub",
  hero: {
    eyebrow: "Intelligence Hub",
    titleLine1: "Any document in.",
    titleLine2: "Structured stories out.",
    description:
      "Upload Word documents, PDFs, Excel sheets, or slide decks. WalnutAI extracts structured Epics, User Stories, and Given-When-Then criteria in minutes.",
    cards: [
      {
        badge: "PD",
        source: "PRD_Payments_Gateway_v3.2.pdf",
        status: "Extracted",
        title: "Epic · Enterprise Multi-Currency Settlement",
        meta: "PDF extraction · 12 user stories",
        highlight: "Compliance requirements linked to audit logging specs",
      },
      {
        badge: "XL",
        source: "Sprint_Q4_Requirements.xlsx",
        status: "In review",
        title: "Epic · Role-Based User Access Matrix",
        meta: "Spreadsheet extraction · 8 user stories",
        highlight: "Contradictory permissions in row 42 flagged for review",
      },
    ],
  },
  stats: [
    { value: "Any Format", label: "Universal document ingestion", sub: "PDF, Word, Excel, CSV, PowerPoint, and scans" },
    { value: "9-Phase", label: "Context-aware RAG pipeline", sub: "Hierarchy and cross-references preserved" },
    { value: "100%", label: "Human review verified", sub: "Nothing commits without your approval" },
  ],
  steps: {
    eyebrow: "Document intelligence",
    title: "Stop manually converting specification documents into Jira cards",
    description:
      "Product and engineering teams waste dozens of hours copying requirements between legacy documents and trackers. WalnutAI extracts structured stories instantly.",
    items: [
      {
        title: "Upload docs",
        desc: "Drop PDFs, Word files, Excel sheets, or PRDs into the ingestion queue.",
      },
      {
        title: "RAG extraction",
        desc: "Vectorizes content and constructs the hierarchy with acceptance criteria.",
      },
      {
        title: "Approve & export",
        desc: "Review extracted stories and push directly to Jira, Azure DevOps, or Linear.",
      },
    ],
  },
  live: {
    eyebrow: "Ingestion telemetry",
    title: "Extracted requirements across diverse formats",
    description:
      "Preserves context, cross-references, and edge scenarios from complex documentation.",
    cards: [
      {
        source: "PRD_Payments_Gateway_v3.2.pdf",
        status: "12 stories extracted",
        title: "Epic: Enterprise Multi-Currency Settlement",
        meta: "4 currency conversion endpoints · rate-locking constraints identified",
        footer: "3 positive and 2 negative validation criteria per story",
      },
      {
        source: "Sprint_Q4_Requirements.xlsx",
        status: "8 stories extracted",
        title: "Epic: Role-Based User Access Matrix",
        meta: "Role matrix parsed into discrete permission checks",
        footer: "Given-When-Then criteria for Admin, Member, and Guest",
      },
      {
        source: "Architecture_Overview.docx",
        status: "6 stories extracted",
        title: "Epic: Event-Driven Kafka Notification Service",
        meta: "Topic partitioning schema · retry consumer policies",
        footer: "SLA latency thresholds structured into test assertions",
      },
    ],
  },
  capabilities: {
    eyebrow: "Comprehensive coverage",
    title: "Supported ingestion formats",
    items: [
      {
        tag: "DOCX",
        title: "PRD & spec Word documents",
        desc: "Parses headings, callouts, and inline tables into hierarchical user stories.",
      },
      {
        tag: "PDF",
        title: "Digital & scanned PDF manuals",
        desc: "Employs high-fidelity OCR to extract requirements from scanned customer specs.",
      },
      {
        tag: "Sheets",
        title: "Excel & CSV acceptance sheets",
        desc: "Converts tabular spreadsheets and test matrices into discrete Given-When-Then rules.",
      },
      {
        tag: "Workboards",
        title: "Jira & Azure DevOps exports",
        desc: "Bulk ingests historical backup exports to establish requirements baselines.",
      },
      {
        tag: "Resilience",
        title: "Stateful fault recovery",
        desc: "Checkpointing guarantees zero lost progress on 500+ page documents.",
      },
      {
        tag: "Copilot",
        title: "Interactive AI chat refinement",
        desc: "Query and groom extracted stories using an integrated copilot before committing.",
      },
    ],
  },
  governance: {
    eyebrow: "Document governance",
    title: "Total human control over\nextracted criteria.",
    description:
      "Never commit unverified AI output to your project. Use the built-in review queue and chat panel to refine, groom, and edit stories before pushing to developers.",
    checklist: [
      "Interactive AI chat interface for grooming extracted requirements",
      "Bulk approve, edit, or reject with a side-by-side doc viewer",
      "Citations back to exact source document page numbers",
      "Instant downstream AI Gap Analysis and Test Generation",
    ],
    status: {
      label: "Human-in-the-loop review",
      title: "Grooming queue for extracted stories",
      rows: [
        { key: "RAG grounding score", value: "99.2% relevance" },
        { key: "Review state", value: "14 stories pending review" },
        { key: "Sync destination", value: "Jira / WalnutAI Workboard" },
      ],
    },
  },
  faqs: [
    {
      question: "What is AI requirement extraction?",
      answer:
        "An automated process that parses business documents (PDFs, Word, Excel) and structures them into Epics, Features, and User Stories with acceptance criteria.",
    },
    {
      question: "How does WalnutAI handle large or scanned documents?",
      answer:
        "WalnutAI utilizes OCR and section-aware chunking combined with RAG to process documents of several hundred pages without context degradation.",
    },
    {
      question: "Can multiple documents be processed at once?",
      answer:
        "Yes. You can upload batches of documents. The Intelligence Hub processes them concurrently and merges them into a cohesive hierarchy.",
    },
    {
      question: "Where can extracted stories be exported?",
      answer:
        "Extracted stories push directly into Jira, Azure DevOps, and Linear, or feed straight into WalnutAI test case generation.",
    },
  ],
  cta: {
    eyebrow: "Requirements intelligence",
    title: "Unlock the requirements trapped in your docs",
    description:
      "Upload your first specification document in seconds and generate clear, structured user stories.",
  },
  related: [
    { title: "Figma Import", desc: "Turn design frames into user stories", href: "/features/figma-import" },
    { title: "Code-to-Story", desc: "Reverse engineer code into requirements", href: "/features/code-to-story" },
    { title: "AI Test Case Generation", desc: "API, UI and integration tests from stories", href: "/features/ai-test-case-generation" },
  ],
};

export default function IntelligenceHubPage() {
  return <FeaturePage data={data} />;
}
