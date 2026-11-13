"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Search,
  FileCheck,
  BarChart,
  Layers,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const achieveItems = [
  {
    kicker: "01",
    title: "Detect code gaps before QA",
    description:
      "Semantically audits user stories and acceptance criteria against source code-flagging Missing, Incomplete, or Outdated logic with confidence scores and line references.",
    icon: Search,
  },
  {
    kicker: "02",
    title: "Verify story accuracy",
    description:
      "Detects duplicated user stories (>85% similarity), spots requirement drift against actual implementations, and suggests real-time acceptance criteria fixes.",
    icon: FileCheck,
  },
  {
    kicker: "03",
    title: "Score code quality per story",
    description:
      "Rates implementation complexity, anti-patterns, missing unit tests, and OWASP security vulnerabilities per story with prioritized remediation steps.",
    icon: BarChart,
  },
  {
    kicker: "04",
    title: "Multi-repo scale",
    description:
      "Audits repos up to 10GB and 100K+ files across GitHub, GitLab, and Azure DevOps-aggregating microservices into unified reports.",
    icon: Layers,
  },
];

const faqs = [
  {
    question: "What is AI requirements gap analysis?",
    answer:
      "An automated comparison of user stories against your codebase that catches missing logic, story drift, and untested paths before releases.",
  },
  {
    question: "When should gap analysis run?",
    answer:
      "Continuously per sprint, before QA handoff, or as a CI/CD gate prior to production deployment.",
  },
  {
    question: "What is included in the gap report?",
    answer:
      "Categorized findings (Missing, Incomplete, Outdated), confidence ratings, quality scores, and exact code snippet references.",
  },
  {
    question: "Does it support microservices?",
    answer:
      "Yes. WalnutAI cross-references user stories across frontend, backend, and service repositories simultaneously.",
  },
];

export default function AIGapAnalysisPage() {
  return (
    <div className="min-h-screen flex flex-col bg-transparent text-foreground overflow-hidden">
      <main className="flex-1">
        {/* --- Hero Section --- */}
        <section className="relative min-h-[90dvh] pt-20 pb-16 px-4 flex justify-center items-center">
          {/* Background Decorative Blobs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] md:h-[600px] opacity-20 pointer-events-none blur-[100px] bg-gradient-to-tr from-orange-600/40 via-orange-500/20 to-amber-500/40 rounded-full" />

          <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-bold tracking-wider uppercase border border-orange-500/20 mb-6">
                AI Gap Analysis
              </div>

              <AnimatedHeading as="h1" className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Find What's Built,{" "}
                <span className="text-orange-500">Missing, and Broken.</span>
              </AnimatedHeading>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                WalnutAI semantically audits requirements against
                code-identifying missing logic, outdated stories, and code
                quality issues before QA.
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
              {/* Animated Gradient Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] sm:w-[95%] aspect-square rounded-full bg-[conic-gradient(from_0deg,#c2410c,#f97316,#000000,#c2410c)] animate-[spin_4s_linear_infinite] blur-[60px] pointer-events-none"></div>

              <div className="relative grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-8 w-full p-2 sm:p-8 bg-black/40 backdrop-blur-3xl rounded-[32px] border border-white/10 shadow-2xl">
                <div className="col-span-2 flex flex-col items-start text-left pb-6 sm:pb-8 border-b border-white/10">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2 sm:mb-3">
                    100X
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    MORE EXPENSIVE TO FIX IN PRODUCTION
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Catch defects at the requirements stage instead
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    50%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Fewer production defects
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    3
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Automated phases
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Missing in 5 Minutes / Comparison Section --- */}
        <section className="py-20 sm:py-24 px-4 bg-orange-500 text-white relative overflow-hidden">
          {/* Subtle ambient lighting */}
          <div className="absolute top-0 right-1/4 w-[500px] h-[400px] bg-orange-400/25 rounded-full blur-[120px] pointer-events-none -z-0" />
          <div className="absolute bottom-0 left-1/4 w-[450px] h-[350px] bg-amber-400/20 rounded-full blur-[110px] pointer-events-none -z-0" />

          <div className="container relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 text-center">
            <Badge
              variant="outline"
              className="mb-4 text-xs font-semibold text-white border-white/30 bg-white/10 backdrop-blur-sm"
            >
              ROI & Cost Prevention
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-white tracking-tight">
              Defects caught before QA cost 100X less than those in production
            </h2>
            <p className="text-white/90 text-base sm:text-lg max-w-3xl mx-auto mb-12 font-medium">
              Fixing bugs in production costs 100× more than resolving them
              during development. WalnutAI flags gaps before sprint close.
            </p>

            {/* 3 Step Rapid Scan Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 01
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Connect Repo
                </h3>
                <p className="text-sm text-zinc-600">
                  Read-only link to GitHub, GitLab, or Azure DevOps with zero IP
                  retention.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 02
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Semantic Audit
                </h3>
                <p className="text-sm text-zinc-600">
                  Cross-references acceptance criteria against AST nodes and
                  logic branches.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 03
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Actionable Report
                </h3>
                <p className="text-sm text-zinc-600">
                  Gaps prioritized as Missing, Incomplete, or Outdated with line
                  references.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* --- DUAL INTERACTIVE SHOWCASE (Gap Audit Simulation) --- */}
        <section className="py-20 sm:py-28 px-4 border-t border-border/40 bg-gradient-to-b from-blue-500/[0.03] via-background to-muted/20 relative overflow-hidden">
          <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge
                variant="outline"
                className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
              >
                Live Audit Preview
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                How Gaps Are{" "}
                <span className="text-orange-500">Surfaced & Categorized</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                High-precision semantic analysis returns clear, categorized gap
                findings with verified code snippets.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Missing Code */}
              <Card className="p-6 bg-background/80 backdrop-blur-sm border-border/60 hover:border-rose-500/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Badge
                      variant="outline"
                      className="text-xs font-mono text-rose-500 border-rose-500/30 bg-rose-500/10"
                    >
                      ● MISSING (0% Match)
                    </Badge>
                    <span className="text-xs font-mono text-muted-foreground">
                      US-104
                    </span>
                  </div>
                  <h3 className="font-bold text-base mb-2 text-foreground">
                    Password Reset Rate Limiting
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Story requires max 5 attempts/hour per IP. Repository
                    endpoint lacks Redis token-bucket middleware.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                  <span className="text-rose-400 font-semibold">
                    // Gap Detected:
                  </span>
                  <br />
                  routes/auth.ts:42 &rarr; No rate-limiter wrapper found.
                </div>
              </Card>

              {/* Card 2: Incomplete Logic */}
              <Card className="p-6 bg-background/80 backdrop-blur-sm border-border/60 hover:border-amber-500/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Badge
                      variant="outline"
                      className="text-xs font-mono text-amber-500 border-amber-500/30 bg-amber-500/10"
                    >
                      ▲ INCOMPLETE (58% Match)
                    </Badge>
                    <span className="text-xs font-mono text-muted-foreground">
                      US-218
                    </span>
                  </div>
                  <h3 className="font-bold text-base mb-2 text-foreground">
                    Webhook Retry Exponential Backoff
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Immediate retry loop implemented, but jitter and maximum
                    retry cap (5 attempts) are absent.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                  <span className="text-amber-400 font-semibold">
                    // Missing Logic:
                  </span>
                  <br />
                  services/webhook.ts:88 &rarr; Jitter backoff formula required.
                </div>
              </Card>

              {/* Card 3: Outdated Spec */}
              <Card className="p-6 bg-background/80 backdrop-blur-sm border-border/60 hover:border-blue-500/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Badge
                      variant="outline"
                      className="text-xs font-mono text-blue-500 border-blue-500/30 bg-blue-500/10"
                    >
                      ◆ OUTDATED (Story Drift)
                    </Badge>
                    <span className="text-xs font-mono text-muted-foreground">
                      US-305
                    </span>
                  </div>
                  <h3 className="font-bold text-base mb-2 text-foreground">
                    OAuth 2.0 PKCE Flow
                  </h3>
                  <p className="text-xs text-muted-foreground mb-4">
                    Codebase migrated to PKCE, but Jira ticket acceptance
                    criteria still specifies legacy implicit grant.
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                  <span className="text-blue-400 font-semibold">
                    // Suggestion Ready:
                  </span>
                  <br />
                  Update ticket criteria to match implemented PKCE specs.
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* --- 5-PHASE CONNECTED TIMELINE --- */}
        <section className="py-20 sm:py-28 px-4 border-t border-border/40 bg-gradient-to-b from-muted/30 via-background to-muted/10 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-orange-500/[0.04] rounded-full blur-[140px] pointer-events-none -z-0" />

          <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge
                variant="outline"
                className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
              >
                Shift-Left Pipeline
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                How <span className="text-orange-500">AI Gap Analysis</span>{" "}
                Works
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                An autonomous, 4-stage semantic pipeline protecting your release
                quality.
              </p>
            </div>

            <div className="relative">
              {/* Desktop Horizontal Track */}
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

        {/* --- SCOPE OF GAP ANALYSIS (6 Capabilities Grid) --- */}
        <section className="py-20 sm:py-24 px-4 border-t border-border/40 bg-gradient-to-b from-orange-500/[0.03] via-background to-muted/20 relative overflow-hidden">
          <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge
                variant="outline"
                className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
              >
                Comprehensive Coverage
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                Scope of <span className="text-orange-500">Gap Detection</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Everything WalnutAI inspects across your code, requirements, and
                test suites.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  title: "Missing Requirement Branches",
                  desc: "Flags business logic specified in stories but entirely absent from controllers, services, and queries.",
                  badge: "Logic",
                  icon: Search,
                  color:
                    "text-orange-500 bg-orange-500/10 border-orange-500/20",
                },
                {
                  title: "Untested Code Paths",
                  desc: "Detects critical execution paths lacking unit, integration, or BDD test assertion coverage.",
                  badge: "Testing",
                  icon: FileCheck,
                  color: "text-blue-500 bg-blue-500/10 border-blue-500/20",
                },
                {
                  title: "Requirement Drift & Duplicates",
                  desc: "Identifies duplicate user stories above 85% similarity and alerts when code has outgrown old specs.",
                  badge: "Stories",
                  icon: Layers,
                  color:
                    "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
                },
                {
                  title: "OWASP & Security Blindspots",
                  desc: "Surfaces unvalidated inputs, missing authorization guards, and security vulnerabilities per story.",
                  badge: "Security",
                  icon: FileCheck,
                  color:
                    "text-purple-500 bg-purple-500/10 border-purple-500/20",
                },
                {
                  title: "Multi-Repo Microservices",
                  desc: "Correlates a single user story across frontend, gateway, and microservice backend repositories.",
                  badge: "Microservices",
                  icon: BarChart,
                  color: "text-amber-500 bg-amber-500/10 border-amber-500/20",
                },
                {
                  title: "Exportable Audit Reports",
                  desc: "Generates one-click executive PDF/JSON gap matrices ready for sprint retrospectives and compliance.",
                  badge: "Reporting",
                  icon: Layers,
                  color: "text-rose-500 bg-rose-500/10 border-rose-500/20",
                },
              ].map((cap, idx) => {
                const IconComponent = cap.icon;
                return (
                  <Card
                    key={idx}
                    className="p-6 bg-background/80 backdrop-blur-sm border-border/60 hover:border-orange-500/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
                  >
                    <CardHeader className="p-0 gap-3 mb-3">
                      <div className="flex items-center justify-between">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-110 ${cap.color}`}
                        >
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <Badge
                          variant="secondary"
                          className="text-[11px] font-medium tracking-wide uppercase px-2.5 py-0.5"
                        >
                          {cap.badge}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg font-bold text-foreground group-hover:text-orange-500 transition-colors">
                        {cap.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                        {cap.desc}
                      </CardDescription>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- Security & Privacy Section --- */}
        <section className="py-20 sm:py-28 px-4 border-t border-border/40 bg-muted/20">
          <div className="container w-full max-w-6xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="w-full rounded-2xl bg-background border border-border/60 shadow-xl overflow-hidden p-6 sm:p-8">
                  <div className="flex items-center gap-4 border-b border-border/40 pb-5 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                      <FileCheck className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div>
                      <div className="font-bold text-base text-foreground">
                        Security Verification Active
                      </div>
                      <div className="text-xs text-muted-foreground">
                        In-memory analysis · Zero code retention
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3 text-xs text-muted-foreground font-mono">
                    <div className="flex items-center justify-between p-2 rounded bg-muted/40">
                      <span>Repository Access:</span>
                      <span className="text-emerald-500 font-bold">
                        Strict Read-Only
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-muted/40">
                      <span>Model Training:</span>
                      <span className="text-emerald-500 font-bold">
                        100% Opted-Out
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-muted/40">
                      <span>Compliance:</span>
                      <span className="text-emerald-500 font-bold">
                        SOC 2 Type II / ISO 27001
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
                  Enterprise Security
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                  Read-only access.{" "}
                  <span className="text-orange-500">Zero code retention.</span>
                </h2>
                <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                  Analysis runs entirely in-memory and source code is discarded
                  immediately after report generation. Your IP is never stored
                  or used to train models.
                </p>
                <ul className="space-y-3 text-sm">
                  {[
                    "Strict read-only repository permissions via OAuth",
                    "No code stored or used for model training",
                    "SOC2 Type II & ISO 27001 certified infrastructure",
                    "Self-hosted options for VPC and air-gapped setups",
                  ].map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-foreground/80 font-medium"
                    >
                      <FileCheck className="w-4 h-4 text-emerald-500 shrink-0" />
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
                Everything you need to know about WalnutAI AI Gap Analysis.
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
              Shift-Left Quality
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Stop Shipping Gaps to Production
            </h2>
            <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto">
              Run your first gap analysis in under 5 minutes. Find out what's
              missing before your customers do.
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
