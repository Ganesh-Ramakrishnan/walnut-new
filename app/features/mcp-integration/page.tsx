"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Plug,
  Bot,
  Wrench,
  Layers,
  Database,
  Terminal,
  Cpu,
  CheckCircle2,
  FileCheck2,
  Share2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const achieveItems = [
  {
    kicker: "01",
    title: "Universal Protocol Standard",
    description:
      "Connect any external MCP server-Figma, GitHub, Slack, Postgres, internal microservice APIs, or custom servers-directly into WalnutAI.",
    icon: Plug,
  },
  {
    kicker: "02",
    title: "Autonomous Tool Invocations",
    description:
      "Agents call connected MCP tools dynamically to fetch schemas, check tickets, and query databases while writing code.",
    icon: Bot,
  },
  {
    kicker: "03",
    title: "Internal Tool Extensibility",
    description:
      "Expose proprietary internal APIs, internal SDKs, and enterprise data models as first-class tools for AI agents.",
    icon: Wrench,
  },
  {
    kicker: "04",
    title: "Zero Agent Configuration",
    description:
      "Tools register once at the workspace level and are instantly available to all agents and prompt modes without custom setup.",
    icon: Layers,
  },
];

const faqs = [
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
];

export default function MCPIntegrationPage() {
  const mcpServerMockups = [
    {
      server: "PostgreSQL Database MCP",
      status: "Connected · 12 Tools",
      statusColor: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      description:
        "Agents inspect table schemas and verify migration scripts against live dev database instances.",
      capabilities: [
        "get_schema(table_name) &rarr; Returns column types and foreign keys",
        "execute_dry_run_migration() &rarr; Validates syntax before saving",
        "explain_query_plan() &rarr; Checks index performance on new queries",
      ],
    },
    {
      server: "Figma REST API MCP",
      status: "Connected · 6 Tools",
      statusColor: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      description:
        "Agents read component tokens, layout paddings, and interaction nodes during UI code generation.",
      capabilities: [
        "get_frame_nodes(node_id) &rarr; Fetches JSON vector tree",
        "get_design_tokens() &rarr; Extracts color, radius, and font variables",
        "get_component_variants() &rarr; Maps state props (hover, active)",
      ],
    },
    {
      server: "Internal Auth Microservice MCP",
      status: "Custom Server · 4 Tools",
      statusColor: "text-blue-500 border-blue-500/30 bg-blue-500/10",
      description:
        "Connects company-internal IAM service for role validation logic and permission scope audits.",
      capabilities: [
        "verify_scope_matrix() &rarr; Validates role permissions",
        "mock_oauth_token() &rarr; Emits test fixtures for sandbox runs",
        "list_internal_endpoints() &rarr; Ensures contract compatibility",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-foreground overflow-hidden">
      <main className="flex-1">
        {/* --- Hero Section --- */}
        <section className="relative min-h-[90dvh] pt-20 pb-16 px-4 flex justify-center items-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] md:h-[600px] opacity-20 pointer-events-none blur-[100px] bg-gradient-to-tr from-orange-600/40 via-orange-500/20 to-amber-500/40 rounded-full" />

          <div className="container relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-bold tracking-wider uppercase border border-orange-500/20 mb-6">
                External MCP Integration
              </div>

              <AnimatedHeading as="h1" className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Every Tool You Use,{" "}
                <span className="text-orange-500">
                  Connected to Your Agents.
                </span>
              </AnimatedHeading>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                Connect external Model Context Protocol (MCP) servers directly
                to WalnutAI. Give autonomous agents direct access to databases,
                Figma, GitHub, and internal APIs.
              </p>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-8 w-full sm:w-auto">
                <Link
                  href="https://app.walnutai.ai/signup"
                  className="inline-flex w-full sm:w-auto items-center justify-center px-8 py-4 rounded-full bg-orange-500 text-white font-semibold text-lg hover:bg-orange-600 hover:-translate-y-0.5 transition-all shadow-lg shadow-orange-500/25"
                >
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex w-full sm:w-auto items-center justify-center px-8 py-4 rounded-full bg-background border border-border text-foreground font-semibold text-lg hover:bg-muted transition-colors"
                >
                  View Pricing
                </Link>
              </div>
            </div>

            {/* Right Column: Stats Section */}
            <div className="relative flex flex-col w-full h-full justify-center lg:pl-10 group mt-8 lg:mt-0">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] sm:w-[95%] aspect-square rounded-full bg-[conic-gradient(from_0deg,#c2410c,#f97316,#000000,#c2410c)] animate-[spin_4s_linear_infinite] blur-[60px] pointer-events-none"></div>

              <div className="relative grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-8 w-full p-2 sm:p-8 bg-black/40 backdrop-blur-3xl rounded-[32px] border border-white/10 shadow-2xl">
                <div className="col-span-2 flex flex-col items-start text-left pb-6 sm:pb-8 border-b border-white/10">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2 sm:mb-3">
                    Open MCP
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    MODEL CONTEXT PROTOCOL COMPLIANT
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Standardized tool calling across community & custom servers
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    0
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Manual context switching
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    100%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Local & VPC boundary security
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Rapid ROI / Problem vs Solution Section --- */}
        <section className="py-20 sm:py-24 px-4 bg-orange-500 text-white relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-[500px] h-[400px] bg-orange-400/25 rounded-full blur-[120px] pointer-events-none -z-0" />
          <div className="absolute bottom-0 left-1/4 w-[450px] h-[350px] bg-amber-400/20 rounded-full blur-[110px] pointer-events-none -z-0" />

          <div className="container relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 text-center">
            <Badge
              variant="outline"
              className="mb-4 text-xs font-semibold text-white border-white/30 bg-white/10 backdrop-blur-sm"
            >
              Extensible Tooling
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-white tracking-tight">
              Stop copying information between disconnected tools
            </h2>
            <p className="text-white/90 text-base sm:text-lg max-w-3xl mx-auto mb-12 font-medium">
              When AI agents lack access to your databases, design systems, and
              internal services, developers end up serving as human clipboards.
              MCP bridges your full stack directly into the code editor.
            </p>

            {/* 3 Step Rapid Scan Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 01
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Register MCP Server
                </h3>
                <p className="text-sm text-zinc-600">
                  Add server config in mcp_config.json with auth headers or
                  local socket paths.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 02
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Tool Discovery
                </h3>
                <p className="text-sm text-zinc-600">
                  WalnutAI parses exposed schemas and makes tools available to
                  all agents.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 03
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Autonomous Execution
                </h3>
                <p className="text-sm text-zinc-600">
                  Agents query external schemas, design tokens, and APIs during
                  code generation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* --- LIVE PREVIEW SHOWCASE --- */}
        <section className="py-20 sm:py-28 px-4 border-t border-border/40 bg-gradient-to-b from-blue-500/[0.03] via-background to-muted/20 relative overflow-hidden">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge
                variant="outline"
                className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
              >
                Connected MCP Telemetry
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                Live Server Actions{" "}
                <span className="text-orange-500">Exposed to Agents</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Standardized callable tool definitions with type-safe schema
                parameters.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mcpServerMockups.map((mockup, idx) => (
                <Card
                  key={idx}
                  className="p-6 bg-background/80 backdrop-blur-sm border-border/60 hover:border-orange-500/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Badge
                        variant="outline"
                        className={`text-xs font-mono ${mockup.statusColor}`}
                      >
                        {mockup.status}
                      </Badge>
                      <span className="text-xs font-mono text-muted-foreground">
                        MCP Server
                      </span>
                    </div>
                    <h3 className="font-bold text-base mb-2 text-foreground">
                      {mockup.server}
                    </h3>
                    <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                      {mockup.description}
                    </p>
                    <div className="space-y-1.5 mb-4">
                      {mockup.capabilities.map((cap, cIdx) => (
                        <div
                          key={cIdx}
                          className="text-xs text-muted-foreground flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span dangerouslySetInnerHTML={{ __html: cap }} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                    <span className="text-emerald-400 font-semibold">
                      // Integration Status:
                    </span>
                    <br />
                    Active and callable across all code-gen sessions.
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* --- 4-PHASE TIMELINE --- */}
        <section className="py-20 sm:py-28 px-4 border-t border-border/40 bg-gradient-to-b from-muted/30 via-background to-muted/10 relative overflow-hidden">
          <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge
                variant="outline"
                className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
              >
                Protocol Flow
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                How <span className="text-orange-500">MCP Integration</span>{" "}
                Works
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                From server connection to autonomous in-flight tool execution.
              </p>
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute top-[45px] left-[5%] right-[5%] h-[2px] bg-gradient-to-r from-orange-500/20 via-orange-500/50 to-orange-500/20 -z-0" />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {achieveItems.map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="flex flex-col items-center text-center group"
                    >
                      <div className="relative mb-5 flex items-center justify-center">
                        <div className="w-[52px] h-[52px] rounded-2xl bg-background border-2 border-orange-500/30 group-hover:border-orange-500 shadow-md group-hover:shadow-orange-500/20 transition-all duration-300 flex items-center justify-center text-orange-500 group-hover:scale-110">
                          <ItemIcon className="w-6 h-6" />
                        </div>
                        <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-orange-500 text-white font-mono text-[11px] font-bold flex items-center justify-center shadow-sm">
                          {item.kicker}
                        </span>
                      </div>

                      <Card className="w-full h-full p-5 bg-background/80 backdrop-blur-sm border-border/60 group-hover:border-orange-500/30 transition-all duration-300 group-hover:shadow-lg flex flex-col justify-between text-left">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-wider text-orange-500 font-bold block mb-1">
                            Phase {item.kicker}
                          </span>
                          <CardTitle className="text-base font-bold mb-2 text-foreground group-hover:text-orange-500 transition-colors">
                            {item.title}
                          </CardTitle>
                          <CardDescription className="text-xs leading-relaxed text-muted-foreground">
                            {item.description}
                          </CardDescription>
                        </div>

                        <div className="pt-3 mt-4 border-t border-border/40 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                          <span>Stage 0{item.kicker}/04</span>
                          <span className="text-emerald-500 font-semibold flex items-center gap-1">
                            ● Standardized
                          </span>
                        </div>
                      </Card>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* --- SCOPE OF MCP TOOLS (ORANGE BG) --- */}
        <section className="py-20 sm:py-24 px-4 bg-orange-500 text-white relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-[500px] h-[400px] bg-orange-400/25 rounded-full blur-[120px] pointer-events-none -z-0" />
          <div className="absolute bottom-0 left-1/4 w-[450px] h-[350px] bg-amber-400/20 rounded-full blur-[110px] pointer-events-none -z-0" />

          <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge
                variant="outline"
                className="mb-3 text-xs uppercase tracking-wider text-white border-white/30 bg-white/10 backdrop-blur-sm"
              >
                Comprehensive Coverage
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-3 text-white">
                Supported MCP Tool Ecosystems
              </h2>
              <p className="text-sm sm:text-base text-white/90">
                Connect databases, APIs, design systems, and internal services
                without vendor lock-in.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  title: "Relational & NoSQL Databases",
                  desc: "Connect Postgres, MySQL, MongoDB, and Redis to verify migrations and query plans.",
                  badge: "Databases",
                  icon: Database,
                  color: "text-blue-600 bg-blue-500/10 border-blue-500/20",
                },
                {
                  title: "Design Systems & Figma",
                  desc: "Fetch tokens, frame JSON trees, and icon assets during component implementation.",
                  badge: "Figma",
                  icon: Layers,
                  color: "text-rose-600 bg-rose-500/10 border-rose-500/20",
                },
                {
                  title: "Internal Microservice APIs",
                  desc: "Expose company-internal REST, gRPC, and GraphQL contracts directly to agents.",
                  badge: "Internal APIs",
                  icon: Cpu,
                  color:
                    "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
                },
                {
                  title: "Git Host Telemetry",
                  desc: "Query pull requests, issue threads, and CI workflow logs from GitHub and GitLab.",
                  badge: "DevOps",
                  icon: Terminal,
                  color: "text-amber-600 bg-amber-500/10 border-amber-500/20",
                },
                {
                  title: "Communication & Slack",
                  desc: "Post summaries, request engineer clarifications, and notify release channels.",
                  badge: "ChatOps",
                  icon: Share2,
                  color:
                    "text-purple-600 bg-purple-500/10 border-purple-500/20",
                },
                {
                  title: "Custom In-House Servers",
                  desc: "Write lightweight TypeScript or Python servers in under 50 lines of code.",
                  badge: "Custom MCP",
                  icon: Plug,
                  color:
                    "text-orange-600 bg-orange-500/10 border-orange-500/20",
                },
              ].map((cap, idx) => {
                const IconComponent = cap.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center border ${cap.color}`}
                        >
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-semibold tracking-wide uppercase px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-700">
                          {cap.badge}
                        </span>
                      </div>
                      <h3 className="font-bold text-base mb-2 text-zinc-900">
                        {cap.title}
                      </h3>
                      <p className="text-xs text-zinc-600 leading-relaxed">
                        {cap.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- GOVERNANCE SECTION --- */}
        <section className="py-20 sm:py-28 px-4 border-t border-border/40 bg-gradient-to-b from-muted/30 via-background to-muted/10 relative overflow-hidden">
          <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="relative">
                <div className="p-6 sm:p-8 rounded-3xl bg-background border border-border/60 shadow-xl">
                  <div className="flex items-center gap-3 pb-6 border-b border-border/40 mb-6">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                      <Plug className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div>
                      <div className="font-bold text-base text-foreground">
                        MCP Security Boundary
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Granular tool permissions & secret isolation
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3 text-xs text-muted-foreground font-mono">
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Server Execution Boundary:</span>
                      <span className="text-emerald-500 font-bold">
                        Local / Private VPC Only
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Tool Authentication:</span>
                      <span className="text-blue-500 font-bold">
                        Encrypted Token Vault
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Destructive Action Gate:</span>
                      <span className="text-amber-500 font-bold">
                        User Confirmation Required
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start">
                <Badge
                  variant="outline"
                  className="mb-4 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
                >
                  Protocol Security
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                  Extensible power with{" "}
                  <span className="text-orange-500">
                    strict safety boundaries.
                  </span>
                </h2>
                <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                  MCP tools run strictly in your designated execution
                  environment. WalnutAI agents require explicit confirmation
                  before performing sensitive actions like write queries or
                  external deployments.
                </p>
                <ul className="space-y-3 text-sm">
                  {[
                    "Local process or secure HTTPS server transport protocols",
                    "Granular read-only or read-write permissions per server",
                    "Complete audit logs of every MCP tool call and return payload",
                    "Seamlessly callable across Cloud Agents and IDE extensions",
                  ].map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-foreground/80 font-medium"
                    >
                      <FileCheck2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* --- FAQ Section --- */}
        <section className="py-20 sm:py-28 px-4 border-t border-border/40">
          <div className="container w-full max-w-3xl mx-auto px-4 sm:px-8">
            <div className="text-center mb-12">
              <Badge
                variant="outline"
                className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
              >
                FAQ
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2">
                Frequently Asked{" "}
                <span className="text-orange-500">Questions</span>
              </h2>
              <p className="text-sm text-muted-foreground">
                Everything you need to know about WalnutAI Model Context
                Protocol integration.
              </p>
            </div>
            <Accordion className="w-full space-y-3">
              {faqs.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`item-${idx}`}
                  className="border border-border/60 rounded-xl px-5 bg-card/40"
                >
                  <AccordionTrigger className="text-left font-semibold text-base py-4 hover:no-underline hover:text-orange-500">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* --- CTA SECTION --- */}
        <section className="py-20 px-4 border-t border-border/40 text-center bg-muted/20">
          <div className="container mx-auto max-w-3xl px-4">
            <Badge
              variant="outline"
              className="mb-4 text-xs font-semibold border-orange-500/20 text-orange-500"
            >
              Extensible AI Agents
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Bring Your Entire Tech Stack into WalnutAI
            </h2>
            <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto">
              Configure your first MCP server in seconds and unlock custom agent
              tools across your codebase.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="https://app.walnutai.ai/signup" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600 text-white w-full sm:w-auto h-12 px-8 font-semibold"
                >
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/pricing" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-12 px-8 font-semibold"
                >
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
