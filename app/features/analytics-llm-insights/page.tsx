"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Activity,
  ShieldAlert,
  Coins,
  PieChart,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const achieveItems = [
  {
    kicker: "01",
    title: "Track test execution trends across every sprint and project",
    description:
      "Pass rates, failure distributions, execution velocity, blocked test rates, and defect discovery trends are tracked continuously across every project and sprint. Patterns that indicate quality risk become visible weeks before they would surface as production incidents.",
    icon: Activity,
  },
  {
    kicker: "02",
    title: "Spot and eliminate flaky tests before they erode confidence",
    description:
      "Flaky tests - tests that pass and fail intermittently without code changes - silently undermine release confidence and waste QA time. WalnutAI’s analytics identify flaky tests automatically so they can be fixed or quarantined before they distort your execution results.",
    icon: ShieldAlert,
  },
  {
    kicker: "03",
    title: "Monitor AI model cost and token usage per project",
    description:
      "Every AI operation in WalnutAI - story generation, gap analysis, test case creation, code generation - is tracked by model, token count, and estimated cost per project. Engineering managers can see exactly what AI is costing, control spending limits, and compare cost-per-output across different model configurations.",
    icon: Coins,
  },
  {
    kicker: "04",
    title: "Executive-ready reports without manual compilation",
    description:
      "Generate release readiness reports, sprint quality summaries, and AI ROI dashboards in one click - formatted for leadership review, not just QA internal use. No manual data gathering, no spreadsheet assembly, no time spent translating test data into business language.",
    icon: PieChart,
  },
];

const faqs = [
  {
    question: "What does WalnutAI’s QA analytics dashboard track?",
    answer:
      "WalnutAI tracks test execution trends, pass/fail rates, defect discovery patterns, flaky test detection, team productivity, and AI model token usage with cost estimates - across every project and sprint, updated in real time.",
  },
  {
    question: "Can I track AI model costs per project?",
    answer:
      "Yes. WalnutAI breaks down AI usage by project, sprint, and specific feature (e.g., test generation vs. gap analysis). You can see exact token counts and estimated costs across different models, allowing for precise budget control and ROI calculation.",
  },
  {
    question: "How does flaky test detection work?",
    answer:
      "Our analytics engine automatically flags tests that pass and fail intermittently without any underlying code changes. These tests are highlighted in your dashboard so they can be fixed or quarantined, ensuring they don't skew your release confidence metrics.",
  },
  {
    question: "Can I generate executive reports from the dashboard?",
    answer:
      "Yes. With a single click, you can export presentation-ready PDF or Excel reports designed specifically for stakeholders. These reports summarize release readiness, sprint quality, and AI ROI without the raw technical noise.",
  },
];

export default function AnalyticsLLMInsightsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-hidden">
      <main className="flex-1">
        {/* --- Hero Section --- */}
        <section className="relative min-h-[90dvh] pt-20 pb-16 px-4 flex justify-center items-center">
          {/* Background Decorative Blobs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] md:h-[600px] opacity-20 pointer-events-none blur-[100px] bg-gradient-to-tr from-orange-600/40 via-orange-500/20 to-amber-500/40 rounded-full" />

          <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-bold tracking-wider uppercase border border-orange-500/20 mb-6">
                Analytics & LLM Insights
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Actionable Data.{" "}
                <span className="text-orange-500">Trusted Insights.</span>
              </h1>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                Track test execution trends, defect rates, team productivity,
                and AI model token usage across every project and sprint. Turn
                QA data into release confidence and ROI reporting.
              </p>

              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-8 w-full sm:w-auto">
                <Link
                  href="/signup"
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
                    Real-time
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    UPDATED AS TESTS RUN
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Execution trends, defect rates, and coverage metrics
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    360°
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Visibility into quality & AI costs
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    Every sprint
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Trend data surfaces risks early
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- Missing in 5 Minutes / Comparison Section --- */}
        <section className="py-20 sm:py-32 px-4 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8 flex flex-col items-center">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                Most teams only look at quality data{" "}
                <span className="text-orange-500">
                  after something goes wrong.
                </span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-5xl mx-auto">
                A release-day dashboard tells you what already happened.
                WalnutAI's analytics surface trends across sprints - rising
                defect rates, slipping coverage, flaky tests accumulating, AI
                model costs creeping up - early enough to act. QA leads get the
                operational data they need for sprint retrospectives.
                Engineering managers get the executive-ready metrics they need
                for release confidence and ROI conversations.
              </p>
            </div>
          </div>
        </section>

        {/* --- What Teams Achieve Section (Timeline Layout) --- */}
        <section className="py-20 sm:py-32 px-4 border-t border-border/40 relative overflow-hidden">
          {/* Background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[800px] bg-gradient-to-b from-orange-500/5 to-amber-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8">
            <div className="text-center mb-20 sm:mb-32">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                How <span className="text-orange-500">Analytics</span> work
              </h2>
              <h3 className="text-xl font-bold text-foreground/80 max-w-2xl mx-auto">
                Turn raw data into actionable insights instantly.
              </h3>
            </div>

            <div className="relative max-w-5xl mx-auto">
              {/* Central Vertical Line for Desktop */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-orange-500/0 via-orange-500/50 to-orange-500/0 -translate-x-1/2" />
              {/* Left Vertical Line for Mobile */}
              <div className="block md:hidden absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-orange-500/0 via-orange-500/50 to-orange-500/0 -translate-x-1/2" />

              <div className="space-y-12 md:space-y-24">
                {achieveItems.map((item, idx) => {
                  const isEven = idx % 2 === 0;
                  return (
                    <div
                      key={idx}
                      className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-16 ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
                    >
                      {/* Timeline Node */}
                      <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-10 mt-6 md:mt-0 top-0 md:top-auto">
                        <div className="w-10 h-10 rounded-full bg-background border-2 border-orange-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.2)]">
                          <div className="w-3 h-3 rounded-full bg-orange-500" />
                        </div>
                      </div>

                      {/* Content Card */}
                      <div className="w-full md:w-1/2 pl-20 md:pl-0 flex flex-col items-start group">
                        <div
                          className={`p-8 sm:p-10 rounded-3xl bg-background border border-border/50 shadow-lg hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden w-full ${isEven ? "md:mr-8" : "md:ml-8"}`}
                        >
                          {/* Hover gradient background */}
                          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 via-transparent to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                          {/* Large background number */}
                          <div
                            className={`absolute -top-6 ${isEven ? "-right-6" : "-left-6"} text-[120px] font-black text-foreground/[0.03] group-hover:text-orange-500/[0.05] transition-colors duration-500 pointer-events-none select-none`}
                          >
                            {item.kicker}
                          </div>

                          <div className="relative z-10">
                            <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                              {React.createElement(item.icon, {
                                className: "w-7 h-7 text-orange-500",
                                strokeWidth: 2,
                              })}
                            </div>

                            <div className="flex items-center gap-3 mb-4">
                              <span className="text-sm font-bold text-orange-500 tracking-wider">
                                FEATURE {item.kicker}
                              </span>
                              <div className="h-px w-12 bg-gradient-to-r from-orange-500/50 to-transparent" />
                            </div>

                            <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-orange-500 transition-colors duration-300">
                              {item.title}
                            </h3>

                            <p className="text-foreground/70 text-lg leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Empty spacer for opposite side on desktop */}
                      <div className="hidden md:block w-1/2" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* --- Real-Time Dashboard Section --- */}
        <section className="py-20 sm:py-32 px-4 border-t border-border/40 bg-muted/30">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              <div className="order-2 lg:order-1 relative">
                <div className="w-full aspect-square md:aspect-video lg:aspect-square rounded-[2rem] bg-background border border-border/50 shadow-2xl overflow-hidden relative flex flex-col p-6 sm:p-8">
                  <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-orange-500/10 rounded-full blur-[80px]" />
                  <div className="relative z-10 flex items-center gap-4 border-b border-border/50 pb-6 mb-6">
                    <div className="w-12 h-12 rounded-full bg-orange-500/10 flex items-center justify-center shrink-0">
                      <PieChart className="w-6 h-6 text-orange-500" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-lg text-foreground">
                        Executive Summary
                      </div>
                      <div className="text-sm text-foreground/60">
                        Generated dynamically for Sprint 42
                      </div>
                    </div>
                  </div>
                  <div className="relative z-10 space-y-4">
                    <div className="h-4 bg-muted rounded-full w-3/4" />
                    <div className="h-4 bg-muted rounded-full w-1/2" />
                    <div className="h-4 bg-muted rounded-full w-5/6" />
                  </div>
                  <div className="mt-auto relative z-10 flex justify-end gap-3 pt-6 border-t border-border/50">
                    <div className="px-4 py-2 rounded-lg bg-orange-500 text-white text-sm font-semibold">
                      Export Report
                    </div>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2 flex flex-col items-start">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-bold tracking-wider uppercase border border-orange-500/20 mb-6">
                  Actionable Insights
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Stop compiling reports.{" "}
                  <span className="text-orange-500">Start acting on them.</span>
                </h2>
                <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
                  WalnutAI's analytics engine aggregates data from every test
                  execution, gap analysis, and model usage into a single pane of
                  glass. Generate leadership-ready reports in one click without
                  manually pulling data from three different tools.
                </p>
                <ul className="space-y-4">
                  {[
                    "One-click PDF/Excel report generation",
                    "Real-time token cost and ROI tracking",
                    "Automated flaky test quarantining",
                    "Cross-project velocity comparison",
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-left">
                      <PieChart className="w-5 h-5 text-orange-500 shrink-0" />
                      <span className="font-semibold text-foreground/80">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* --- Integrations Section --- */}
        <section className="py-20 sm:py-32 px-4 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Connects with your entire stack
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto mb-16">
              WalnutAI aggregates test data natively from all major CI/CD
              pipelines and testing frameworks.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
              {[
                "GitHub Actions",
                "GitLab CI",
                "Jenkins",
                "Playwright",
                "Cypress",
                "Selenium",
              ].map((integration, idx) => (
                <div
                  key={idx}
                  className="px-6 py-4 sm:px-8 sm:py-6 rounded-2xl border border-border/50 bg-background shadow-sm hover:shadow-md hover:border-orange-500/30 transition-all font-bold text-lg text-foreground/80 flex items-center justify-center min-w-[140px]"
                >
                  {integration}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- FAQ Section --- */}
        <section className="py-20 sm:py-32 px-4 border-t border-border/40 bg-muted/30">
          <div className="container w-full max-w-3xl mx-auto px-4 sm:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                Frequently Asked{" "}
                <span className="text-orange-500">Questions</span>
              </h2>
            </div>
            <div className="flex flex-col gap-6">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300"
                >
                  <h3 className="font-bold text-xl mb-4 text-foreground">
                    {faq.question}
                  </h3>
                  <p className="text-foreground/70 text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
