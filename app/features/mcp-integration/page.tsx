import { FeaturePage } from "@/components/feature-page/FeaturePage";
import type { FeaturePageData } from "@/components/feature-page/types";

const data: FeaturePageData = {
  name: "MCP Integration",
  hero: {
    eyebrow: "External MCP Integration",
    titleLine1: "Every tool you use.",
    titleLine2: "Connected to your agents.",
    description:
      "Connect external Model Context Protocol (MCP) servers to WalnutAI. Give autonomous agents direct access to databases, Figma, GitHub, and internal APIs.",
    cards: [
      {
        badge: "PG",
        source: "PostgreSQL Database MCP",
        status: "Connected",
        title: "get_schema(\"orders\")",
        meta: "12 tools · Local / private VPC transport",
        highlight: "Returned column types and foreign keys to Cloud Agent",
      },
      {
        badge: "FI",
        source: "Figma REST API MCP",
        status: "Connected",
        title: "get_design_tokens()",
        meta: "6 tools · Read-only scope",
        highlight: "Color, radius and font variables used in UI code-gen",
      },
    ],
  },
  stats: [
    { value: "MCP", label: "Protocol compliant", sub: "Standardized tool calling across community & custom servers" },
    { value: "0", label: "Manual context switching", sub: "Agents fetch context themselves" },
    { value: "100%", label: "Local & VPC boundary security", sub: "Tools run in your own environment" },
  ],
  steps: {
    eyebrow: "Extensible tooling",
    title: "Stop copying information between disconnected tools",
    description:
      "Without access to your databases, design systems, and services, developers become human clipboards. MCP bridges your full stack to your agents.",
    items: [
      {
        title: "Register MCP server",
        desc: "Add server config in mcp_config.json with auth headers or local socket paths.",
      },
      {
        title: "Tool discovery",
        desc: "WalnutAI parses exposed schemas and makes tools available to all agents.",
      },
      {
        title: "Autonomous execution",
        desc: "Agents query external schemas, design tokens, and APIs during code generation.",
      },
    ],
  },
  live: {
    eyebrow: "Connected MCP telemetry",
    title: "Live server actions",
    description:
      "Standardized, callable tool definitions with type-safe schema parameters — active across all code-gen sessions.",
    cards: [
      {
        source: "PostgreSQL Database MCP",
        status: "Connected · 12 tools",
        title: "Schema & migration verification",
        meta: "get_schema · execute_dry_run_migration · explain_query_plan",
        footer: "Agents verify migration scripts against live dev databases",
      },
      {
        source: "Figma REST API MCP",
        status: "Connected · 6 tools",
        title: "Design tokens & frame nodes",
        meta: "get_frame_nodes · get_design_tokens · get_component_variants",
        footer: "Agents read tokens, paddings and states during UI generation",
      },
      {
        source: "Internal Auth Microservice MCP",
        status: "Custom server · 4 tools",
        title: "Role validation & permission audits",
        meta: "verify_scope_matrix · mock_oauth_token · list_internal_endpoints",
        footer: "Company-internal IAM service exposed as first-class agent tools",
      },
    ],
  },
  capabilities: {
    eyebrow: "Comprehensive coverage",
    title: "Supported MCP tool ecosystems",
    items: [
      {
        tag: "Databases",
        title: "Relational & NoSQL databases",
        desc: "Connect Postgres, MySQL, MongoDB, and Redis to verify migrations and query plans.",
      },
      {
        tag: "Figma",
        title: "Design systems & Figma",
        desc: "Fetch tokens, frame JSON trees, and icon assets during component implementation.",
      },
      {
        tag: "Internal APIs",
        title: "Internal microservice APIs",
        desc: "Expose company-internal REST, gRPC, and GraphQL contracts directly to agents.",
      },
      {
        tag: "DevOps",
        title: "Git host telemetry",
        desc: "Query pull requests, issue threads, and CI workflow logs from GitHub and GitLab.",
      },
      {
        tag: "ChatOps",
        title: "Communication & Slack",
        desc: "Post summaries, request engineer clarifications, and notify release channels.",
      },
      {
        tag: "Custom MCP",
        title: "Custom in-house servers",
        desc: "Write lightweight TypeScript or Python servers in under 50 lines of code.",
      },
    ],
  },
  governance: {
    eyebrow: "Protocol security",
    title: "Extensible power.\nStrict safety boundaries.",
    description:
      "MCP tools run in your designated environment. Agents require explicit confirmation before sensitive actions like write queries or deployments.",
    checklist: [
      "Local process or secure HTTPS server transport",
      "Granular read-only or read-write permissions per server",
      "Complete audit logs of every MCP tool call and return payload",
      "Callable across Cloud Agents and IDE extensions",
    ],
    status: {
      label: "MCP security boundary active",
      title: "Granular tool permissions & secret isolation",
      rows: [
        { key: "Execution", value: "Local / private VPC only" },
        { key: "Credentials", value: "Encrypted token vault" },
        { key: "Sensitive actions", value: "User confirmation required" },
      ],
    },
  },
  faqs: [
    {
      question: "What is MCP (Model Context Protocol)?",
      answer:
        "MCP is an open standard that allows AI agents to securely connect with external tools, APIs, databases, and context providers during code generation and planning.",
    },
    {
      question: "What external tools can be connected via MCP?",
      answer:
        "Thousands of MCP servers including GitHub, Figma, Notion, Slack, Postgres, Redis, Jira, and custom in-house services created by your engineering team.",
    },
    {
      question: "Do developers need to reconfigure tools per agent?",
      answer:
        "No. Once an MCP server is configured in your project, agents autonomously select and invoke appropriate tools based on task requirements.",
    },
    {
      question: "Is enterprise data secure when using external MCP servers?",
      answer:
        "Yes. MCP server interactions execute locally or within your private VPC boundary using your existing authentication and access tokens.",
    },
  ],
  cta: {
    eyebrow: "Extensible AI agents",
    title: "Bring your entire tech stack into WalnutAI",
    description:
      "Configure your first MCP server in seconds and unlock custom agent tools across your codebase.",
  },
  related: [
    { title: "Cloud Agent", desc: "Agents that call your tools while they code", href: "/features/cloud-agent" },
    { title: "Figma Import", desc: "Turn designs into stories and tests", href: "/features/figma-import" },
    { title: "VS Code Extension", desc: "MCP tools right inside your editor", href: "/features/vscode-extension" },
  ],
};

export default function MCPIntegrationPage() {
  return <FeaturePage data={data} />;
}
