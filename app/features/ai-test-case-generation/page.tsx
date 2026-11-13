"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Zap,
  Code,
  Layers,
  UserCheck,
  CheckCircle2,
  PlayCircle,
  FileSpreadsheet,
  Cpu,
  Sparkles,
} from "lucide-react";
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
    title: "Generate in Under 5 Minutes",
    description:
      "Select a user story and instantly generate positive, negative, and edge-case test suites with preconditions, steps, and assertions.",
    icon: Zap,
  },
  {
    kicker: "02",
    title: "Code-Aware Test Logic",
    description:
      "When linked to repository gap analysis, WalnutAI aligns tests with actual code execution and edge conditions-not just written specs.",
    icon: Code,
  },
  {
    kicker: "03",
    title: "Sprint-Level Batch Creation",
    description:
      "Run across entire epics or sprints in one click. Discovers shared workflows and cross-feature dependencies with automated duplicate filtering.",
    icon: Layers,
  },
  {
    kicker: "04",
    title: "Human QA Control & Export",
    description:
      "Review, tweak, or regenerate before saving. Export directly into Jira, TestRail, Zephyr, or convert into Playwright automation scripts.",
    icon: UserCheck,
  },
];

const faqs = [
  {
    question: "Can WalnutAI generate tests from Jira or Linear user stories?",
    answer:
      "Yes. WalnutAI connects directly to Jira, Azure DevOps, and Linear to parse acceptance criteria and generate full suites with zero manual prompting.",
  },
  {
    question: "How accurate are AI-generated test cases?",
    answer:
      "Test cases are grounded in your requirements and codebase context. QA engineers retain full approval control through a side-by-side review interface.",
  },
  {
    question: "How many test scenarios are generated per story?",
    answer:
      "Typically 5 to 15 cases covering happy path flows, boundary inputs, authentication states, validation rules, and error handling.",
  },
  {
    question: "Can we export generated tests to automation frameworks?",
    answer:
      "Yes. Approved manual test cases can be exported directly into Playwright or Cypress automation scaffolds with smart step recording.",
  },
];

export default function AITestCaseGenerationPage() {
  const [activeTab, setActiveTab] = useState(0);

  const previewCases = [
    {
      id: "TC-101",
      title: "Positive: Password Reset with Valid Token",
      type: "Happy Path",
      typeColor: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      steps: [
        "Navigate to /reset-password with valid query token",
        "Enter new compliant password (12+ chars, special char)",
        "Submit form and observe redirect to /login with success toast",
      ],
      expected:
        "HTTP 200 returned, session invalidated across all active devices.",
    },
    {
      id: "TC-102",
      title: "Negative: Expired Reset Token Handling",
      type: "Edge Case",
      typeColor: "text-amber-500 border-amber-500/30 bg-amber-500/10",
      steps: [
        "Request reset password link and wait 60+ minutes",
        "Click reset link from email inbox",
        "Attempt form submission with valid password",
      ],
      expected: "Form disabled, error displayed: 'Reset token has expired'.",
    },
    {
      id: "TC-103",
      title: "Security: Rate Limit on Consecutive Attempts",
      type: "Security / Abuse",
      typeColor: "text-rose-500 border-rose-500/30 bg-rose-500/10",
      steps: [
        "Trigger 6 rapid POST requests to /api/auth/reset within 60s",
        "Inspect response status code and retry header",
      ],
      expected: "HTTP 429 Too Many Requests with Retry-After header present.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-foreground overflow-hidden">
      <main className="flex-1">
        {/* --- Hero Section --- */}
        <section className="relative min-h-[90dvh] pt-20 pb-16 px-4 flex justify-center items-center">
          {/* Background Decorative Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] md:h-[600px] opacity-20 pointer-events-none blur-[100px] bg-gradient-to-tr from-orange-600/40 via-orange-500/20 to-amber-500/40 rounded-full" />

          <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-bold tracking-wider uppercase border border-orange-500/20 mb-6">
                AI Test Case Generation
              </div>

              <AnimatedHeading as="h1" className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Complete Test Suites,{" "}
                <span className="text-orange-500">Generated in Minutes.</span>
              </AnimatedHeading>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                Generate exhaustive test cases-steps, edge cases, and Playwright
                scripts-directly from user stories with complete human QA
                control.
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
                    40%
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    FASTER TEST AUTHORING
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Cut manual test drafting time across every sprint
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    &lt; 5m
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Per story suite
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    100%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Human review verified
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
              Sprint Efficiency
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-white tracking-tight">
              Stop skipping test coverage when deadlines get tight
            </h2>
            <p className="text-white/90 text-base sm:text-lg max-w-3xl mx-auto mb-12 font-medium">
              Writing comprehensive test cases manually takes 30–45 minutes per
              story. WalnutAI creates full positive, negative, and edge-case
              suites in under 5 minutes.
            </p>

            {/* 3 Step Rapid Scan Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 01
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Select Stories
                </h3>
                <p className="text-sm text-zinc-600">
                  Pull requirements from Jira, Linear, or GitHub issues with
                  acceptance criteria.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 02
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  AI Synthesis
                </h3>
                <p className="text-sm text-zinc-600">
                  Generates preconditions, steps, edge cases, and Playwright
                  automation scripts.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 03
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Review & Export
                </h3>
                <p className="text-sm text-zinc-600">
                  QA approves, edits inline, and pushes directly to your test
                  management tools.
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
                Generated Output Sample
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                Structured Tests{" "}
                <span className="text-orange-500">Ready for Execution</span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Every generated suite contains verified assertions, step-by-step
                logic, and data fixtures.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {previewCases.map((tc, idx) => (
                <Card
                  key={idx}
                  className="p-6 bg-background/80 backdrop-blur-sm border-border/60 hover:border-orange-500/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Badge
                        variant="outline"
                        className={`text-xs font-mono ${tc.typeColor}`}
                      >
                        {tc.type}
                      </Badge>
                      <span className="text-xs font-mono text-muted-foreground">
                        {tc.id}
                      </span>
                    </div>
                    <h3 className="font-bold text-base mb-3 text-foreground">
                      {tc.title}
                    </h3>
                    <div className="space-y-1.5 mb-4">
                      {tc.steps.map((s, sIdx) => (
                        <div
                          key={sIdx}
                          className="text-xs text-muted-foreground flex items-start gap-2"
                        >
                          <span className="font-mono text-orange-500 shrink-0">
                            {sIdx + 1}.
                          </span>
                          <span>{s}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                    <span className="text-emerald-400 font-semibold">
                      // Expected Outcome:
                    </span>
                    <br />
                    {tc.expected}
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
                Generation Pipeline
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                How <span className="text-orange-500">AI Test Generation</span>{" "}
                Works
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                An intelligent end-to-end workflow from requirement extraction
                to test automation.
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

        {/* --- SCOPE OF TEST COVERAGE GRID --- */}
        <section className="py-20 sm:py-24 px-4 bg-orange-500 text-white relative overflow-hidden">
          {/* Subtle ambient lighting */}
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
                Supported Testing Dimensions
              </h2>
              <p className="text-sm sm:text-base text-white/90">
                WalnutAI covers every dimension of functional, integration, and
                security verification.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  title: "Happy Path & User Journeys",
                  desc: "Validates standard business workflows and expected user outcomes.",
                  badge: "Functional",
                  icon: CheckCircle2,
                  color:
                    "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
                },
                {
                  title: "Negative & Boundary Testing",
                  desc: "Generates tests for illegal characters, max payload limits, and null states.",
                  badge: "Validation",
                  icon: Zap,
                  color:
                    "text-orange-600 bg-orange-500/10 border-orange-500/20",
                },
                {
                  title: "Auth & Permission Matrices",
                  desc: "Tests role-based access control (RBAC) across admin, member, and guest scopes.",
                  badge: "Security",
                  icon: UserCheck,
                  color:
                    "text-purple-600 bg-purple-500/10 border-purple-500/20",
                },
                {
                  title: "Playwright & Cypress Export",
                  desc: "Converts approved test cases into production-ready test automation scripts.",
                  badge: "Automation",
                  icon: PlayCircle,
                  color: "text-blue-600 bg-blue-500/10 border-blue-500/20",
                },
                {
                  title: "CSV, TestRail & Zephyr Sync",
                  desc: "One-click export directly into existing test management databases.",
                  badge: "Integrations",
                  icon: FileSpreadsheet,
                  color: "text-amber-600 bg-amber-500/10 border-amber-500/20",
                },
                {
                  title: "Cross-Service API Scenarios",
                  desc: "Creates multi-endpoint contract tests matching Swagger / OpenAPI schemas.",
                  badge: "Microservices",
                  icon: Cpu,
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

        {/* --- HUMAN IN THE LOOP & CONTROL --- */}
        <section className="py-20 sm:py-28 px-4 border-t border-border/40 bg-gradient-to-b from-muted/30 via-background to-muted/10 relative overflow-hidden">
          <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="relative">
                <div className="p-6 sm:p-8 rounded-3xl bg-background border border-border/60 shadow-xl">
                  <div className="flex items-center gap-3 pb-6 border-b border-border/40 mb-6">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div>
                      <div className="font-bold text-base text-foreground">
                        Review & Approval Queue
                      </div>
                      <div className="text-xs text-muted-foreground">
                        WalnutAI generated 14 test cases for US-402
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3 text-xs text-muted-foreground font-mono">
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Happy Path (Positive):</span>
                      <span className="text-emerald-500 font-bold">
                        5 Approved
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Negative Scenarios:</span>
                      <span className="text-amber-500 font-bold">
                        6 Ready for Review
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Automation Export:</span>
                      <span className="text-blue-500 font-bold">
                        Playwright (.spec.ts)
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
                  Quality Governance
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                  You stay in{" "}
                  <span className="text-orange-500">complete control.</span>
                </h2>
                <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                  No generated test case is committed without QA approval.
                  Review, tweak, or regenerate tests with tailored parameters
                  before exporting to your test suite.
                </p>
                <ul className="space-y-3 text-sm">
                  {[
                    "Intuitive side-by-side verification interface",
                    "One-click bulk approve or reject functionality",
                    "Inline step editing and test parameter tuning",
                    "Direct push to Jira, Zephyr, TestRail, and Git",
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
                Everything you need to know about WalnutAI test case generation.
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
              Accelerate QA
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Full Test Coverage for Every Sprint
            </h2>
            <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto">
              Draft comprehensive test suites in minutes. Free your QA engineers
              to focus on high-impact exploratory testing.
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
