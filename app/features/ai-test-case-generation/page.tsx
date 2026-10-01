"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Zap,
  Code,
  Layers,
  UserCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const achieveItems = [
  {
    kicker: "01",
    title: "Get a complete, reviewable test case in under 5 minutes",
    description:
      "Select a user story, choose your test types, and WalnutAI returns a fully structured test case - prerequisites, step-by-step instructions, expected results per step, overall expected outcome, and test data suggestions - for both positive and negative scenarios, in minutes.",
    icon: Zap,
  },
  {
    kicker: "02",
    title: "Test cases grounded in how the feature was actually built",
    description:
      "If gap analysis has been run on the project, WalnutAI incorporates the actual code context into test generation - so the cases reflect how the feature behaves in the implementation, not just what the story spec says it should do.",
    icon: Code,
  },
  {
    kicker: "03",
    title: "Generate across an entire sprint, not just one story at a time",
    description:
      "Single-story generation misses the bigger picture. Batch mode runs across an entire sprint or module so WalnutAI understands how stories connect - shared data flows, integration boundaries, and cross-feature dependencies all feed into more contextually accurate test cases. Select your scope, generate the full suite, and duplicate detection handles the cleanup.",
    icon: Layers,
  },
  {
    kicker: "04",
    title: "Every case goes through human review before it’s saved",
    description:
      "No AI-generated test case is committed to your project without QA approval. Review, edit, or regenerate any case in the structured review interface - and convert approved cases directly into executable Playwright scripts with smart recording.",
    icon: UserCheck,
  },
];

const faqs = [
  {
    question: "Can WalnutAI generate test cases from Jira user stories?",
    answer:
      "Yes. WalnutAI connects directly to your Jira project and reads user stories, acceptance criteria, and epic descriptions. Test cases are generated for every story automatically - with no manual prompting required.",
  },
  {
    question: "How accurate are AI-generated test cases?",
    answer:
      "They are highly accurate because they are grounded not just in the raw user story, but also in the actual codebase (if gap analysis is run). Plus, since every generated case goes through an intuitive human review interface, QA engineers always maintain the final say on quality.",
  },
  {
    question: "How many test cases does WalnutAI generate per user story?",
    answer:
      "It varies based on the story's complexity. WalnutAI typically generates a comprehensive suite covering the happy path, negative edge cases, validation errors, and integration scenarios - ensuring deep coverage that manual creation often misses.",
  },
  {
    question: "Can I import existing test cases into WalnutAI?",
    answer:
      "Yes. You can import your existing test suites via CSV or API. WalnutAI can then analyze your existing cases against your stories to find missing coverage and generate only the missing pieces.",
  },
  {
    question: "Does WalnutAI generate test cases for mobile applications?",
    answer:
      "Yes. Because manual test cases are fundamentally logical steps and expected outcomes, WalnutAI can generate comprehensive tests for mobile apps, web platforms, backend APIs, and desktop applications based on the user story.",
  },
];

export default function AITestCaseGenerationPage() {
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
                AI Test Case Generation
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Every User Story Deserves a Complete Test Suite.{" "}
                <span className="text-orange-500">AI Makes That Possible.</span>
              </h1>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                Generate complete test cases - steps, expected results, positive
                and negative scenarios - from any user story in under 5 minutes.
                Automated test case creation that cuts test creation time by up
                to 40%.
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
                    40%
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    REDUCTION IN CREATION TIME
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Reported by WalnutAI customers
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    5 min
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    To generate a complete case
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    60X
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Faster than writing manually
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
                Stop choosing which stories get tested{" "}
                <span className="text-orange-500">
                  because you don't have time for all of them.
                </span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-3xl mx-auto">
                The average QA engineer spends 30 to 45 minutes writing a single
                complete test case from a user story - and most sprints have
                more stories than available QA time. The result: complex,
                edge-case-heavy stories get shallow test coverage, and some get
                none at all. WalnutAI generates a complete, reviewable test case
                in under 5 minutes, making full coverage achievable for every
                story in every sprint.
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
                How <span className="text-orange-500">AI Generation</span> works
              </h2>
              <h3 className="text-xl font-bold text-foreground/80 max-w-2xl mx-auto">
                From user story to structured test cases instantly.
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
                                STEP {item.kicker}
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

        {/* --- Human in the Loop Section --- */}
        <section className="py-20 sm:py-32 px-4 border-t border-border/40 bg-muted/30">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              <div className="order-2 lg:order-1 relative">
                <div className="w-full aspect-square md:aspect-video lg:aspect-square rounded-[2rem] bg-background border border-border/50 shadow-2xl overflow-hidden relative flex flex-col p-6 sm:p-8">
                  <div className="absolute top-0 right-0 w-3/4 h-3/4 bg-orange-500/10 rounded-full blur-[80px]" />
                  <div className="relative z-10 flex items-center gap-4 border-b border-border/50 pb-6 mb-6">
                    <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                      <UserCheck className="w-6 h-6 text-green-500" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-lg text-foreground">
                        Ready for Review
                      </div>
                      <div className="text-sm text-foreground/60">
                        walnut-ai generated 12 test cases
                      </div>
                    </div>
                  </div>
                  <div className="relative z-10 space-y-4">
                    <div className="h-4 bg-muted rounded-full w-3/4" />
                    <div className="h-4 bg-muted rounded-full w-1/2" />
                    <div className="h-4 bg-muted rounded-full w-5/6" />
                  </div>
                  <div className="mt-auto relative z-10 flex justify-end gap-3 pt-6 border-t border-border/50">
                    <div className="px-4 py-2 rounded-lg bg-muted text-sm font-semibold">
                      Edit Cases
                    </div>
                    <div className="px-4 py-2 rounded-lg bg-orange-500 text-white text-sm font-semibold">
                      Approve Suite
                    </div>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2 flex flex-col items-start">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-bold tracking-wider uppercase border border-orange-500/20 mb-6">
                  QA-Driven Process
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  You stay in{" "}
                  <span className="text-orange-500">complete control.</span>
                </h2>
                <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
                  WalnutAI drafts the test cases, but your QA team decides what
                  makes the cut. Every generated test case is placed in a review
                  queue. You can accept, reject, edit, or ask the AI to
                  regenerate cases with new parameters before they are saved to
                  your test management system.
                </p>
                <ul className="space-y-4">
                  {[
                    "Intuitive side-by-side review interface",
                    "Bulk approve or reject functionality",
                    "Inline editing for minor tweaks",
                    "Direct export to standard test management tools",
                  ].map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-left">
                      <UserCheck className="w-5 h-5 text-orange-500 shrink-0" />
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
              Works where you work
            </h2>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto mb-16">
              Connect WalnutAI to your existing workboards and repositories in
              minutes. No new tools to learn.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
              {["Jira", "Linear", "GitHub", "GitLab", "Bitbucket", "Slack"].map(
                (integration, idx) => (
                  <div
                    key={idx}
                    className="px-6 py-4 sm:px-8 sm:py-6 rounded-2xl border border-border/50 bg-background shadow-sm hover:shadow-md hover:border-orange-500/30 transition-all font-bold text-lg text-foreground/80 flex items-center justify-center min-w-[140px]"
                  >
                    {integration}
                  </div>
                ),
              )}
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
