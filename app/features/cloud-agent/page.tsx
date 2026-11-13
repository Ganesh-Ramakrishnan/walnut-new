"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Network,
  Terminal,
  Search,
  Code,
  GitPullRequest,
  MessageSquare,
  GitBranch,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  Bot,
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
    title: "Parallel Agent Orchestration",
    description:
      "Assign multiple user stories simultaneously to autonomous agents working across dedicated feature branches in parallel.",
    icon: Network,
  },
  {
    kicker: "02",
    title: "Real-Time Terminal Streaming",
    description:
      "Watch the agent inspect AST trees, edit files, and run tests via a live WebSocket terminal feed.",
    icon: Terminal,
  },
  {
    kicker: "03",
    title: "Codebase Context Mapping",
    description:
      "Maps module boundaries, folder layouts, and framework standards before generating a single line of code.",
    icon: Search,
  },
  {
    kicker: "04",
    title: "Automated PR Delivery & Fixes",
    description:
      "Opens a complete draft PR with acceptance checks, test verification, and automatically responds to reviewer comments.",
    icon: GitPullRequest,
  },
];

const faqs = [
  {
    question: "What is an autonomous AI Cloud Agent?",
    answer:
      "An autonomous agent that reads requirements, explores your codebase, writes tests and implementation, and delivers a review-ready pull request without developer handholding.",
  },
  {
    question: "Does the Cloud Agent ever push directly to production?",
    answer:
      "Never. The agent isolates all work in dedicated feature branches (`walnut-ai/[story-slug]`) and opens draft pull requests for human review.",
  },
  {
    question: "How does the agent handle PR review comments?",
    answer:
      "Webhooks notify the agent when reviewers comment on PR lines. The agent ingests feedback, updates code, runs tests, and pushes fix commits automatically.",
  },
  {
    question: "Can multiple agents run simultaneously across a sprint?",
    answer:
      "Yes. You can dispatch concurrent agents across different modules or microservices with independent compute boundaries.",
  },
];

export default function CloudAgentPage() {
  const prMockups = [
    {
      branch: "walnut-ai/us-312-redis-cache",
      title: "feat(auth): Redis session rate-limiting middleware",
      status: "PR #84 Opened",
      statusColor: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      stats: "+148 / -12 lines in 4 files",
      checks: [
        "Read US-312 requirements & Acceptance Criteria",
        "Configured Redis token-bucket middleware in routes/auth.ts",
        "Created unit & integration tests in tests/rate-limit.spec.ts",
        "Passed local regression suite (24/24 tests green)",
      ],
    },
    {
      branch: "walnut-ai/us-205-webhook-retry",
      title:
        "feat(billing): Exponential backoff with jitter on webhook failure",
      status: "PR #85 Opened",
      statusColor: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      stats: "+86 / -4 lines in 2 files",
      checks: [
        "Read US-205 acceptance criteria from Jira sync",
        "Implemented decorrelated jitter algorithm in services/webhook.ts",
        "Added mock HTTP retry assertions with failure injections",
        "Verified zero regression in billing pipeline",
      ],
    },
    {
      branch: "walnut-ai/us-408-export-csv",
      title: "feat(reports): Chunked streaming export for large CSV datasets",
      status: "Review Feedback Addressed",
      statusColor: "text-blue-500 border-blue-500/30 bg-blue-500/10",
      stats: "+210 / -35 lines in 5 files",
      checks: [
        "Ingested PR comment from @techlead on memory overhead",
        "Swapped in-memory array for Go stream pipe buffer",
        "Pushed fix commit c8f192 to existing branch",
        "All CI verification checks passing",
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-foreground overflow-hidden">
      <main className="flex-1">
        {/* --- Hero Section --- */}
        <section className="relative min-h-[90dvh] pt-20 pb-16 px-4 flex justify-center items-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] md:h-[600px] opacity-20 pointer-events-none blur-[100px] bg-gradient-to-tr from-orange-600/40 via-orange-500/20 to-amber-500/40 rounded-full" />

          <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-bold tracking-wider uppercase border border-orange-500/20 mb-6">
                Cloud Agent · AI Developer
              </div>

              <AnimatedHeading as="h1" className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Assign a Story.{" "}
                <span className="text-orange-500">Wake Up to Merged PRs.</span>
              </AnimatedHeading>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                Autonomous agents clear your backlog overnight-reading
                requirements, exploring codebase context, writing tested code,
                and opening pull requests.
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
                    0 Min
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    DEVELOPER TIME FOR BOILERPLATE
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Hand off repetitive tickets directly to autonomous agents
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    10x
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Parallel story execution
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    100%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Branch & PR Isolation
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
              Autonomous Velocity
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-white tracking-tight">
              Stop burning senior engineering hours on routine boilerplate
            </h2>
            <p className="text-white/90 text-base sm:text-lg max-w-3xl mx-auto mb-12 font-medium">
              Assign stories to WalnutAI Cloud Agents and let your engineering
              team focus entirely on high-leverage architectural and customer
              challenges.
            </p>

            {/* 3 Step Rapid Scan Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 01
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Assign Story
                </h3>
                <p className="text-sm text-zinc-600">
                  Trigger an agent from Jira, Linear, or WalnutAI workboards
                  with linked criteria.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 02
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Agent Implementation
                </h3>
                <p className="text-sm text-zinc-600">
                  Autonomous agents navigate the codebase, write code, run
                  tests, and self-correct.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 03
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Review PR
                </h3>
                <p className="text-sm text-zinc-600">
                  Delivers a complete pull request with diff summaries ready for
                  senior approval.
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
                Agent Work Output
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                Autonomous Pull Requests{" "}
                <span className="text-orange-500">
                  Delivered to Your Git Host
                </span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Every PR is created in a separate branch, accompanied by test
                suites and verifiable commit logs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {prMockups.map((pr, idx) => (
                <Card
                  key={idx}
                  className="p-6 bg-background/80 backdrop-blur-sm border-border/60 hover:border-orange-500/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Badge
                        variant="outline"
                        className={`text-xs font-mono ${pr.statusColor}`}
                      >
                        {pr.status}
                      </Badge>
                      <span className="text-xs font-mono text-muted-foreground">
                        {pr.stats}
                      </span>
                    </div>
                    <h3 className="font-bold text-base mb-3 text-foreground">
                      {pr.title}
                    </h3>
                    <div className="space-y-1.5 mb-4">
                      {pr.checks.map((check, cIdx) => (
                        <div
                          key={cIdx}
                          className="text-xs text-muted-foreground flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{check}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                    <span className="text-orange-400 font-semibold">
                      // Target Branch:
                    </span>
                    <br />
                    {pr.branch}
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
                Autonomous Execution
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                How the <span className="text-orange-500">Cloud Agent</span>{" "}
                Works
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                An end-to-end autonomous pipeline from ticket parsing to PR
                approval.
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
                            ● Autonomous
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

        {/* --- SCOPE OF AGENT CAPABILITIES (ORANGE BG) --- */}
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
                Supported Agent Capabilities
              </h2>
              <p className="text-sm sm:text-base text-white/90">
                End-to-end autonomous engineering across frontend, backend, test
                suites, and review comments.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  title: "Full-Stack Story Implementation",
                  desc: "Handles multi-file feature additions across controllers, database queries, and UI components.",
                  badge: "Full-Stack",
                  icon: Code,
                  color:
                    "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
                },
                {
                  title: "Self-Healing Test Execution",
                  desc: "Executes test runners in sandbox containers and adjusts code until all tests pass.",
                  badge: "Testing",
                  icon: CheckCircle2,
                  color:
                    "text-orange-600 bg-orange-500/10 border-orange-500/20",
                },
                {
                  title: "Reviewer Feedback Loop",
                  desc: "Monitors PR comments via webhooks and pushes follow-up commits to resolve change requests.",
                  badge: "Review",
                  icon: MessageSquare,
                  color:
                    "text-purple-600 bg-purple-500/10 border-purple-500/20",
                },
                {
                  title: "Multi-Agent Concurrency",
                  desc: "Dispatches up to 20 agents simultaneously to burn down entire sprint modules overnight.",
                  badge: "Scale",
                  icon: Network,
                  color: "text-blue-600 bg-blue-500/10 border-blue-500/20",
                },
                {
                  title: "GitHub, GitLab & Azure Sync",
                  desc: "Seamless integration with branch protection rules, draft statuses, and CI checks.",
                  badge: "DevOps",
                  icon: GitBranch,
                  color: "text-amber-600 bg-amber-500/10 border-amber-500/20",
                },
                {
                  title: "Live WebSocket Log Streaming",
                  desc: "Watch agent thoughts, file reads, and bash tool calls stream in real time.",
                  badge: "Telemetry",
                  icon: Terminal,
                  color: "text-rose-600 bg-rose-500/10 border-rose-500/20",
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

        {/* --- GOVERNANCE & SAFETY SECTION --- */}
        <section className="py-20 sm:py-28 px-4 border-t border-border/40 bg-gradient-to-b from-muted/30 via-background to-muted/10 relative overflow-hidden">
          <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="relative">
                <div className="p-6 sm:p-8 rounded-3xl bg-background border border-border/60 shadow-xl">
                  <div className="flex items-center gap-3 pb-6 border-b border-border/40 mb-6">
                    <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <div className="font-bold text-base text-foreground">
                        Agent Safety & Isolation
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Ephemeral sandbox compute environment
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3 text-xs text-muted-foreground font-mono">
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Direct Main Branch Access:</span>
                      <span className="text-rose-500 font-bold">
                        Strictly Prohibited
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>PR Delivery Mode:</span>
                      <span className="text-emerald-500 font-bold">
                        Draft PR Only
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Compute Isolation:</span>
                      <span className="text-blue-500 font-bold">
                        Isolated Docker Container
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
                  Safe Autonomy
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                  Autonomous speed with{" "}
                  <span className="text-orange-500">human gatekeeping.</span>
                </h2>
                <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                  The Cloud Agent works strictly on isolated branches and
                  delivers transparent pull requests. Your team conducts
                  standard code reviews before anything merges to production.
                </p>
                <ul className="space-y-3 text-sm">
                  {[
                    "Zero direct commits to production or release branches",
                    "Ephemeral containerized sandbox for build and test executions",
                    "Automatic test verification before submitting PRs",
                    "Seamless two-way interaction through normal GitHub review comments",
                  ].map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-foreground/80 font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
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
                Everything you need to know about WalnutAI autonomous Cloud
                Agents.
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
              Autonomous Velocity
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Clear Your Sprint Backlog Overnight
            </h2>
            <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto">
              Deploy your first Cloud Agent in under 5 minutes and accelerate
              feature delivery across your engineering organization.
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
