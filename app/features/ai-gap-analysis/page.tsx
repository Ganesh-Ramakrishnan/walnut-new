"use client";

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

const achieveItems = [
  {
    kicker: "01",
    title: "Find the code gaps before QA finds them",
    description:
      "Phase 1 semantically compares every user story and acceptance criterion against your actual source code — returning a gap category (Missing, Incomplete, or Outdated), a confidence score from 0–100%, and the exact code snippets that are relevant. No more guessing what got built and what didn’t.",
    icon: Search,
  },
  {
    kicker: "02",
    title: "Validate whether your stories are still accurate",
    description:
      "Phase 2 checks the stories themselves — not just the code. It detects duplicates above 85% semantic similarity, compares story descriptions against what the code actually implements, and suggests corrections to titles and acceptance criteria. You review and accept or reject each suggestion individually.",
    icon: FileCheck,
  },
  {
    kicker: "03",
    title: "Score code quality per story and get a report you can act on",
    description:
      "Phase 3 scores every user story’s code from 0–100 across complexity, pattern adherence, and anti-patterns — then goes further. Architectural gaps, security vulnerabilities (OWASP-class), missing unit tests, and undocumented code are all surfaced per story. A PDF report with annotated snippets and prioritized fixes lands ready for your next sprint or leadership review.",
    icon: BarChart,
  },
  {
    kicker: "04",
    title: "Works across any scale of codebase and repository setup",
    description:
      "Repositories up to 10GB and 100,000+ files are supported across GitHub, GitLab, Bitbucket, and Azure DevOps (cloud and self-hosted). Multi-repository projects are analyzed together with results aggregated into a single view.",
    icon: Layers,
  },
];

const faqs = [
  {
    question: "What is AI requirements gap analysis?",
    answer:
      "AI requirements gap analysis is an automated comparison of your user stories against your codebase to identify what’s missing, incomplete, or outdated. WalnutAI runs this in three phases: missing code detection, story validation, and code quality scoring — producing actionable results before every release.",
  },
  {
    question: "How often should gap analysis run?",
    answer:
      "It is best to run gap analysis continuously at the end of a sprint, before code goes to QA, or prior to a major release. Catching discrepancies early ensures they are addressed when they are cheapest and fastest to fix.",
  },
  {
    question: "What does the gap analysis report include?",
    answer:
      "The generated report includes a breakdown of missing, incomplete, and outdated requirements, a list of duplicated or inaccurate stories, and a code quality score that surfaces security vulnerabilities, missing tests, and architectural gaps — along with the exact relevant code snippets.",
  },
  {
    question: "Does it work with multiple repositories?",
    answer:
      "Yes. WalnutAI can analyze across multiple repositories simultaneously. This is especially useful for microservices architectures, where a single user story often requires changes across several interconnected services and repositories.",
  },
];

export default function AIGapAnalysisPage() {
  const [activeAchieveTab, setActiveAchieveTab] = useState(0);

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
                AI Gap Analysis
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Know Exactly What's Implemented,{" "}
                <span className="text-orange-500">
                  What's Missing, and What's Gone Wrong.
                </span>
              </h1>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                WalnutAI's 3-phase AI requirements gap analysis finds missing,
                incomplete, and outdated code against user stories, validates
                story accuracy, and scores code quality — a shift-left testing
                tool that catches gaps before every release.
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
        <section className="py-20 sm:py-32 px-4 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8 flex flex-col items-center">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                The bugs you catch before QA{" "}
                <span className="text-orange-500">
                  cost 100X less than the ones you don't.
                </span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-3xl mx-auto">
                IBM's System Sciences Institute study found that fixing a defect
                in production costs 100 times more than fixing it during the
                requirements phase. WalnutAI's gap analysis is the mechanism
                that closes that window — running a semantic comparison of every
                story against your actual code before the sprint ends, not after
                the release ships. Teams using WalnutAI's gap analysis pipeline
                have reported up to 50% fewer production defects escaping to
                release.
              </p>
            </div>
          </div>
        </section>

        {/* --- What Teams Achieve Section (Features Tab) --- */}
        <section className="py-20 sm:py-32 px-4 bg-muted/30 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8">
            <div className="mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                How <span className="text-orange-500">AI Gap Analysis</span>{" "}
                works
              </h2>
              <h3 className="text-xl font-bold text-foreground/80 mb-4">
                A 3-phase automated shift-left pipeline.
              </h3>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start min-h-[500px]">
              {/* Left Side: Interactive Tab List */}
              <div className="w-full lg:w-[35%] flex flex-col gap-3">
                {achieveItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveAchieveTab(idx)}
                    className={`text-left p-4 sm:p-5 rounded-2xl transition-all duration-300 border-2 ${
                      activeAchieveTab === idx
                        ? "bg-background border-orange-500 shadow-lg shadow-orange-500/10 scale-[1.02] z-10"
                        : "bg-transparent border-transparent hover:bg-background/50 hover:border-border/50 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <div className="text-orange-500 font-extrabold text-[10px] sm:text-xs uppercase tracking-tight mb-2">
                      {item.kicker}
                    </div>
                    <h4 className="font-bold text-sm sm:text-base text-foreground transition-colors">
                      {item.title}
                    </h4>
                  </button>
                ))}
              </div>

              {/* Right Side: Active Content Display */}
              <div className="w-full lg:w-[65%] bg-background border border-border/50 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden h-full flex flex-col justify-center min-h-[400px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAchieveTab}
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="flex flex-col h-full"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-6">
                      {React.createElement(
                        achieveItems[activeAchieveTab].icon,
                        {
                          className: "w-8 h-8 text-orange-500",
                          strokeWidth: 2,
                        },
                      )}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-foreground leading-tight">
                      {achieveItems[activeAchieveTab].title}
                    </h3>
                    <p className="text-foreground/70 text-lg sm:text-xl leading-relaxed max-w-2xl">
                      {achieveItems[activeAchieveTab].description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* --- FAQ Section --- */}
        <section className="py-20 sm:py-32 px-4 border-t border-border/40">
          <div className="container w-full max-w-3xl mx-auto px-4 sm:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                Frequently Asked{" "}
                <span className="text-orange-500">Questions</span>
              </h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-muted/30 border border-border/50 rounded-2xl overflow-hidden open:bg-muted/50 transition-colors"
                >
                  <summary className="flex cursor-pointer items-center justify-between font-bold text-lg p-6 list-none hover:text-orange-500 transition-colors">
                    {faq.question}
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-background group-hover:bg-orange-500/10 transition-colors shadow-sm">
                      <ChevronDown className="h-5 w-5 transition-transform duration-300 group-open:rotate-180 text-muted-foreground group-hover:text-orange-500" />
                    </div>
                  </summary>
                  <p className="text-foreground/70 text-base leading-relaxed p-6 pt-0 animate-in slide-in-from-top-2 fade-in duration-300">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
