"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  FolderTree,
  Code2,
  Timer,
  RefreshCcw,
  FileCode,
  FileCheck2,
  GitBranch,
  Layers,
  Sparkles,
  Search,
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
    title: "Grounded in Directory Structure",
    description:
      "Epics and Features map directly to actual directory architecture-`auth/` becomes Authentication and `payments/` becomes Checkout.",
    icon: FolderTree,
  },
  {
    kicker: "02",
    title: "Derived from Implemented Code",
    description:
      "Queries AST nodes and logic branches to generate descriptions and acceptance criteria matching real behavior-zero guesswork.",
    icon: Code2,
  },
  {
    kicker: "03",
    title: "Cold-Start for Legacy Codebases",
    description:
      "Builds a structured requirements baseline across undocumented systems in hours, unlocking downstream QA and test generation.",
    icon: Timer,
  },
  {
    kicker: "04",
    title: "Incremental Merkle Tree Sync",
    description:
      "Uses Merkle tree diffing so subsequent runs only re-index altered files, keeping specifications current in minutes.",
    icon: RefreshCcw,
  },
];

const faqs = [
  {
    question: "What is reverse requirements engineering?",
    answer:
      "An automated process that parses your codebase via AST analysis, structures folders into Epics and Features, and drafts User Stories from real code logic.",
  },
  {
    question: "Does Code-to-Story support multiple languages?",
    answer:
      "Yes. It supports TypeScript, JavaScript, Python, Go, Java, C#, and Ruby with AST-level parsing.",
  },
  {
    question: "How accurate are the generated user stories?",
    answer:
      "100% grounded in your active source code. Stories reflect actual production logic rather than outdated specifications or wishful thinking.",
  },
  {
    question: "How long does initial codebase indexing take?",
    answer:
      "Large repos establish a baseline in 1–3 hours. Subsequent runs take minutes through incremental Merkle change detection.",
  },
];

export default function CodeToStoryPage() {
  const previewStories = [
    {
      source: "controllers/auth/token.ts",
      epic: "Authentication",
      title: "US-112: JWT Refresh Token Rotation",
      match: "100% AST Grounded",
      criteria: [
        "Given a valid refresh token cookie, issue a new access token pair",
        "Invalidate revoked tokens in Redis token blacklisting cluster",
        "Reject requests missing X-CSRF-Token headers with HTTP 403",
      ],
    },
    {
      source: "services/billing/stripe.ts",
      epic: "Payments & Invoicing",
      title: "US-240: Webhook Retry Idempotency",
      match: "98% AST Grounded",
      criteria: [
        "Store Stripe event IDs in idempotency_keys table with 24h TTL",
        "Acknowledge duplicate webhook receipts with immediate 200 OK",
        "Trigger subscription_updated notifications on customer tier changes",
      ],
    },
    {
      source: "routes/api/v2/export.go",
      epic: "Reporting & Export",
      title: "US-305: Streaming CSV Data Export",
      match: "100% AST Grounded",
      criteria: [
        "Stream large dataset queries directly to client response buffer",
        "Enforce max query timeout of 30 seconds for non-admin roles",
        "Sanitize CSV fields against formula injection vulnerabilities",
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
                Code-to-Story
              </div>

              <AnimatedHeading as="h1" className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Turn Raw Code into{" "}
                <span className="text-orange-500">Living Requirements.</span>
              </AnimatedHeading>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                AST-parse your existing repository into structured Epics,
                Features, and User Stories grounded in what your code actually
                implements.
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
                    70%
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    ENTERPRISE CODEBASES
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Lack up-to-date requirements documentation
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    3 Weeks
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Saved on developer onboarding
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    100%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Code-verified accuracy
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
              Cold-Start Solution
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-white tracking-tight">
              Stop reverse-engineering legacy systems by hand
            </h2>
            <p className="text-white/90 text-base sm:text-lg max-w-3xl mx-auto mb-12 font-medium">
              Years of unwritten tribal knowledge can now be transformed into
              structured user stories with acceptance criteria in minutes.
            </p>

            {/* 3 Step Rapid Scan Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 01
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  AST Indexing
                </h3>
                <p className="text-sm text-zinc-600">
                  Parses directory layouts, route handlers, controllers, and
                  database models.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 02
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Story Synthesis
                </h3>
                <p className="text-sm text-zinc-600">
                  Derives Epics, Features, and User Stories directly from
                  business logic paths.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 03
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Sync to Workboard
                </h3>
                <p className="text-sm text-zinc-600">
                  Exports living specifications directly into Jira, Azure
                  DevOps, or Linear.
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
                Synthesized Story Sample
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                Extracted Stories{" "}
                <span className="text-orange-500">Grounded in Real Code</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Zero hallucinated requirements. Stories reflect actual
                production code paths and parameters.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {previewStories.map((story, idx) => (
                <Card
                  key={idx}
                  className="p-6 bg-background/80 backdrop-blur-sm border-border/60 hover:border-orange-500/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Badge
                        variant="outline"
                        className="text-xs font-mono text-emerald-500 border-emerald-500/30 bg-emerald-500/10"
                      >
                        {story.match}
                      </Badge>
                      <span className="text-xs font-mono text-muted-foreground">
                        {story.epic}
                      </span>
                    </div>
                    <h3 className="font-bold text-base mb-3 text-foreground">
                      {story.title}
                    </h3>
                    <div className="space-y-1.5 mb-4">
                      {story.criteria.map((c, cIdx) => (
                        <div
                          key={cIdx}
                          className="text-xs text-muted-foreground flex items-start gap-2"
                        >
                          <span className="font-mono text-orange-500 shrink-0">
                            •
                          </span>
                          <span>{c}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                    <span className="text-blue-400 font-semibold">
                      // Source Origin:
                    </span>
                    <br />
                    {story.source}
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
                Extraction Workflow
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                How <span className="text-orange-500">Code-to-Story</span> Works
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                From source tree to living specification documents with zero
                manual transcription.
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
                            ● Automated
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

        {/* --- SCOPE OF REVERSE SPECIFICATION (ORANGE BG) --- */}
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
                Extracted Specification Dimensions
              </h2>
              <p className="text-sm sm:text-base text-white/90">
                WalnutAI maps endpoints, databases, workflows, and edge
                exceptions directly from code.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  title: "Hierarchical Architecture Mapping",
                  desc: "Converts repository file structure into structured Epics, Modules, and Feature trees.",
                  badge: "Structure",
                  icon: FolderTree,
                  color:
                    "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
                },
                {
                  title: "Acceptance Criteria Synthesis",
                  desc: "Formulates Given-When-Then rules based on conditional branching and validation guards.",
                  badge: "Criteria",
                  icon: FileCheck2,
                  color:
                    "text-orange-600 bg-orange-500/10 border-orange-500/20",
                },
                {
                  title: "Legacy Monolith Refactoring",
                  desc: "Extracts business rules from decade-old codebases before microservice migrations.",
                  badge: "Modernization",
                  icon: Timer,
                  color:
                    "text-purple-600 bg-purple-500/10 border-purple-500/20",
                },
                {
                  title: "Merkle Tree Incremental Updates",
                  desc: "Re-scans only modified files on each Git commit to maintain documentation without lag.",
                  badge: "Incremental",
                  icon: RefreshCcw,
                  color: "text-blue-600 bg-blue-500/10 border-blue-500/20",
                },
                {
                  title: "Jira, Azure & Linear Export",
                  desc: "Direct push to project tracking workboards with two-way ID linking.",
                  badge: "Sync",
                  icon: Layers,
                  color: "text-amber-600 bg-amber-500/10 border-amber-500/20",
                },
                {
                  title: "Multi-Service Contract Discovery",
                  desc: "Maps inter-service REST, gRPC, and GraphQL calls into integrated requirement suites.",
                  badge: "Microservices",
                  icon: GitBranch,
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

        {/* --- GOVERNANCE & DOCUMENTATION INTEGRITY --- */}
        <section className="py-20 sm:py-28 px-4 border-t border-border/40 bg-gradient-to-b from-muted/30 via-background to-muted/10 relative overflow-hidden">
          <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="relative">
                <div className="p-6 sm:p-8 rounded-3xl bg-background border border-border/60 shadow-xl">
                  <div className="flex items-center gap-3 pb-6 border-b border-border/40 mb-6">
                    <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                      <FileCode className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <div className="font-bold text-base text-foreground">
                        Extracted Requirements Status
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Synchronized with master branch
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3 text-xs text-muted-foreground font-mono">
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Parsed Source Files:</span>
                      <span className="text-emerald-500 font-bold">
                        1,842 files
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Synthesized Epics:</span>
                      <span className="text-blue-500 font-bold">
                        14 Epics / 82 Stories
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Verification:</span>
                      <span className="text-emerald-500 font-bold">
                        100% AST Grounded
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
                  Reverse Engineering
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                  Your codebase is the{" "}
                  <span className="text-orange-500">
                    single source of truth.
                  </span>
                </h2>
                <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                  Forget stale Confluence wikis and lost Jira cards.
                  Code-to-Story extracts live requirement specs directly from
                  production source code, ensuring total alignment.
                </p>
                <ul className="space-y-3 text-sm">
                  {[
                    "Zero hallucination: only active code paths are documented",
                    "Direct push to Jira, Linear, and Azure DevOps",
                    "Continuous synchronization via Merkle tree change detection",
                    "Enables instant downstream AI Gap Analysis and Test Generation",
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
                Everything you need to know about WalnutAI Code-to-Story.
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
              Living Specifications
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Turn Your Code into Clear Requirements
            </h2>
            <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto">
              Scan your repository in under 5 minutes and establish complete
              specifications across your entire stack.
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
