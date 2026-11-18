"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Activity,
  ShieldAlert,
  Coins,
  PieChart,
  BarChart3,
  TrendingUp,
  AlertTriangle,
  Cpu,
  Layers,
  FileSpreadsheet,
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
    title: "Sprint Execution Trends",
    description:
      "Continuously monitors pass rates, failure distributions, velocity, and defect discovery curves across every active sprint.",
    icon: Activity,
  },
  {
    kicker: "02",
    title: "Automated Flaky Test Detection",
    description:
      "Detects tests with non-deterministic execution without code changes, isolating and quarantining them before release confidence drops.",
    icon: ShieldAlert,
  },
  {
    kicker: "03",
    title: "AI Token & Model Cost Tracking",
    description:
      "Tracks token usage and cost per project across OpenAI, Claude, and Gemini with automated spend thresholds.",
    icon: Coins,
  },
  {
    kicker: "04",
    title: "Executive-Ready Reports",
    description:
      "Instantly generates release readiness summaries and AI ROI audits formatted for leadership without manual spreadsheets.",
    icon: PieChart,
  },
];

const faqs = [
  {
    question: "What metrics does WalnutAI track across testing and AI usage?",
    answer:
      "Real-time pass/fail rates, defect velocity, test flakiness, execution speed, model token burn rates, and projected cloud AI spend.",
  },
  {
    question: "Can we set spending caps on AI models?",
    answer:
      "Yes. You can enforce monthly token limits and cost ceilings per project, user group, or specific capability.",
  },
  {
    question: "How does the platform isolate flaky tests?",
    answer:
      "WalnutAI detects tests that alternate results across identical commit SHAs, flags them with flakiness scores, and quarantines them from blocking CI.",
  },
  {
    question: "Can insights be exported to external BI or leadership tools?",
    answer:
      "Yes. Export PDF executive summaries, raw CSVs, or stream metric webhooks directly into Datadog, Grafana, or Jira.",
  },
];

export default function AnalyticsLLMInsightsPage() {
  const metricCards = [
    {
      label: "Release Pass Rate",
      value: "99.4%",
      change: "+2.8% vs last sprint",
      badge: "Quality Gate",
      badgeColor: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
      description: "0 blocker defects across 1,420 automated test executions.",
    },
    {
      label: "Flaky Test Reduction",
      value: "14 Quarantined",
      change: "-82% false failures",
      badge: "Stability",
      badgeColor: "text-amber-500 border-amber-500/30 bg-amber-500/10",
      description:
        "Non-deterministic assertions isolated from blocking deployments.",
    },
    {
      label: "AI Cost & Token Burn",
      value: "$42.10 / sprint",
      change: "4.2M tokens used",
      badge: "Budget Control",
      badgeColor: "text-blue-500 border-blue-500/30 bg-blue-500/10",
      description:
        "Blended Claude 3.5 & GPT-4o usage under monthly budget cap.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-foreground overflow-hidden">
      <main className="flex-1">
        {/* --- Hero Section --- */}
        <section className="relative min-h-[90dvh] pt-20 pb-16 px-4 flex justify-center items-center">
          {/* Background Decorative Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] md:h-[600px] opacity-20 pointer-events-none blur-[100px] bg-gradient-to-tr from-orange-600/40 via-orange-500/20 to-amber-500/40 rounded-full" />

          <div className="container relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-bold tracking-wider uppercase border border-orange-500/20 mb-6">
                Analytics & LLM Insights
              </div>

              <AnimatedHeading as="h1" className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Quality Trends &{" "}
                <span className="text-orange-500">AI Cost Insights.</span>
              </AnimatedHeading>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                Track test execution trends, isolate flaky tests, and monitor AI
                model token spend across every sprint in real time.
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
                    Real-time
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    EXECUTION & SPEND METRICS
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Continuous monitoring across test suites and AI models
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    360°
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Quality & Cost Visibility
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    1-Click
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Executive Stakeholder Reports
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
              Proactive Quality
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-white tracking-tight">
              Spot quality risks and cost spikes before release day
            </h2>
            <p className="text-white/90 text-base sm:text-lg max-w-3xl mx-auto mb-12 font-medium">
              Release-day dashboards only reveal what already broke. WalnutAI
              surfaces trend signals across sprints-so you can remediate
              bottlenecks weeks before production.
            </p>

            {/* 3 Step Rapid Scan Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 01
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Aggregate Data
                </h3>
                <p className="text-sm text-zinc-600">
                  Streams CI/CD execution results, defect logs, and AI API
                  consumption automatically.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 02
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Detect Anomalies
                </h3>
                <p className="text-sm text-zinc-600">
                  AI correlates flaky test patterns, coverage gaps, and
                  unexpected token spikes.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white text-zinc-900 shadow-xl">
                <span className="text-orange-500 font-mono text-xs font-bold uppercase block mb-1">
                  Step 03
                </span>
                <h3 className="font-bold text-lg mb-2 text-zinc-900">
                  Export Insights
                </h3>
                <p className="text-sm text-zinc-600">
                  Generates executive PDF summaries and sends webhook alerts to
                  Slack and Jira.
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
                Telemetry Dashboard Preview
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                Live Metrics{" "}
                <span className="text-orange-500">
                  Across Quality & AI Costs
                </span>
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Unified visibility into automated test health, flaky assertions,
                and LLM budget telemetry.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {metricCards.map((card, idx) => (
                <Card
                  key={idx}
                  className="p-6 bg-background/80 backdrop-blur-sm border-border/60 hover:border-orange-500/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <Badge
                        variant="outline"
                        className={`text-xs font-mono ${card.badgeColor}`}
                      >
                        {card.badge}
                      </Badge>
                      <span className="text-xs font-mono text-emerald-500 font-semibold">
                        {card.change}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider block mb-1">
                      {card.label}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black mb-3 text-foreground">
                      {card.value}
                    </h3>
                  </div>
                  <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                    <span className="text-orange-400 font-semibold">
                      // Health Status:
                    </span>
                    <br />
                    {card.description}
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
                Intelligence Engine
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
                How{" "}
                <span className="text-orange-500">Analytics & Insights</span>{" "}
                Work
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Continuous data ingestion translates raw executions into
                high-level business intelligence.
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

        {/* --- SCOPE OF ANALYTICS COVERAGE (ORANGE BG) --- */}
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
                Supported Analytics Dimensions
              </h2>
              <p className="text-sm sm:text-base text-white/90">
                Real-time observability across software quality, test health,
                and AI operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  title: "Defect Velocity & Escape Rates",
                  desc: "Correlates bugs caught before QA vs. those discovered during staging and production.",
                  badge: "Defects",
                  icon: AlertTriangle,
                  color: "text-rose-600 bg-rose-500/10 border-rose-500/20",
                },
                {
                  title: "Flaky Test Elimination",
                  desc: "Flags non-deterministic assertions and tracks test stability across PR iterations.",
                  badge: "Stability",
                  icon: ShieldAlert,
                  color: "text-amber-600 bg-amber-500/10 border-amber-500/20",
                },
                {
                  title: "Model Cost & Token Auditing",
                  desc: "Detailed cost attribution across GPT-4o, Claude 3.5 Sonnet, and Gemini models.",
                  badge: "FinOps",
                  icon: Coins,
                  color:
                    "text-emerald-600 bg-emerald-500/10 border-emerald-500/20",
                },
                {
                  title: "Sprint Quality Velocity",
                  desc: "Measures cycle time from story definition to automated test verification.",
                  badge: "Velocity",
                  icon: TrendingUp,
                  color: "text-blue-600 bg-blue-500/10 border-blue-500/20",
                },
                {
                  title: "Executive PDF & CSV Reports",
                  desc: "Produces leadership-ready summaries for release sign-off and stakeholder meetings.",
                  badge: "Reporting",
                  icon: FileSpreadsheet,
                  color:
                    "text-purple-600 bg-purple-500/10 border-purple-500/20",
                },
                {
                  title: "Multi-Model Benchmarks",
                  desc: "Compares accuracy, latency, and cost efficiency across different AI model providers.",
                  badge: "Models",
                  icon: Cpu,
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

        {/* --- EXECUTIVE GOVERNANCE & REPORTING --- */}
        <section className="py-20 sm:py-28 px-4 border-t border-border/40 bg-gradient-to-b from-muted/30 via-background to-muted/10 relative overflow-hidden">
          <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="relative">
                <div className="p-6 sm:p-8 rounded-3xl bg-background border border-border/60 shadow-xl">
                  <div className="flex items-center gap-3 pb-6 border-b border-border/40 mb-6">
                    <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                      <PieChart className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <div className="font-bold text-base text-foreground">
                        Executive Quality Summary
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Sprint 42 Release Readiness Assessment
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3 text-xs text-muted-foreground font-mono">
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Regression Pass Rate:</span>
                      <span className="text-emerald-500 font-bold">
                        99.4% (Passed)
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>AI Model Budget Used:</span>
                      <span className="text-blue-500 font-bold">
                        42% of monthly cap
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded bg-muted/40">
                      <span>Release Status:</span>
                      <span className="text-emerald-500 font-bold">
                        Approved for Production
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
                  Executive Telemetry
                </Badge>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">
                  Stop compiling reports.{" "}
                  <span className="text-orange-500">Start acting on them.</span>
                </h2>
                <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                  WalnutAI's analytics engine aggregates data from every test
                  execution, gap analysis, and model query into a single pane of
                  glass. Generate leadership-ready reports in one click without
                  manually pulling numbers across disparate systems.
                </p>
                <ul className="space-y-3 text-sm">
                  {[
                    "One-click PDF and CSV stakeholder report generation",
                    "Real-time token cost and model ROI accounting",
                    "Automated flaky test quarantining and alerts",
                    "Cross-project velocity and escape defect comparisons",
                  ].map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2.5 text-foreground/80 font-medium"
                    >
                      <Activity className="w-4 h-4 text-emerald-500 shrink-0" />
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
                Everything you need to know about WalnutAI analytics & LLM
                insights.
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
              Real-Time Visibility
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
              Take Control of Your Quality & AI Spend
            </h2>
            <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto">
              Monitor test execution, eradicate flaky assertions, and control
              model spend in one unified platform.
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
