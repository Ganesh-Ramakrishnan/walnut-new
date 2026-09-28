"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  FileText,
  Search,
  Wrench,
  CheckCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const achieveItems = [
  {
    kicker: "01",
    title: "The workboard is already the brief — the agent reads it directly",
    description:
      "Every defect logged in WalnutAI’s workboard carries the full context the agent needs: the failing test case, step-by-step reproduction steps, expected vs actual results, screenshots of the failure, and the linked user story. The agent reads all of it automatically — nothing needs to be re-entered or re-explained in a separate tool.",
    icon: FileText,
  },
  {
    kicker: "02",
    title: "Finds the broken code without being told where to look",
    description:
      "The agent cross-references the defect’s linked story and test case against the indexed codebase to identify which files, functions, and logic paths are responsible for the failure. Developers don’t need to point it at the right file — the agent navigates to the source of the issue on its own.",
    icon: Search,
  },
  {
    kicker: "03",
    title: "Implements the fix and raises a PR in the same workflow",
    description:
      "Once the agent has understood the defect and located the root cause, it implements the fix, creates a dedicated branch, and opens a pull request with a description that references the original defect, the failing test case, and what was changed. The fix is reviewable and traceable before anything is merged.",
    icon: Wrench,
  },
  {
    kicker: "04",
    title: "Closes the loop between test execution and code delivery",
    description:
      "When a defect is fixed and the PR is merged, the linked test case and workboard item are updated automatically. QA sees the fix status without chasing the developer for an update — the defect-to-fix lifecycle is fully tracked inside WalnutAI from log to close.",
    icon: CheckCircle,
  },
];

const faqs = [
  {
    question: "What is AI defect auto fix?",
    answer:
      "AI defect auto fix is an automated workflow where an AI agent reads a logged defect, understands the failure context, locates the broken code, implements a fix, and raises a pull request — without developer intervention. WalnutAI does this directly from the workboard, using the defect’s existing test case, steps, and screenshots as context.",
  },
  {
    question: "Does the agent modify production code directly?",
    answer:
      "No. The agent creates a new feature branch and opens a pull request on your Git platform. The development team maintains full control over reviewing, editing, and merging the fix.",
  },
  {
    question: "How does the agent find the broken code?",
    answer:
      "The agent cross-references the defect's steps, expected results, and the failing test case against the indexed codebase. By understanding your folder structures, modules, and data flow, it traces the failure back to the specific functions responsible, much like a human developer would.",
  },
  {
    question: "What happens after the fix PR is merged?",
    answer:
      "WalnutAI's workboard automatically detects the merge, updates the defect's status, and syncs this information with the associated test case. The QA team can instantly see that the fix is delivered, eliminating the need for manual status updates from developers.",
  },
  {
    question: "Can I still edit or override the AI’s fix?",
    answer:
      "Yes. Because the fix is delivered as a standard pull request, you can pull the branch locally, push your own adjustments, or leave review comments directly on the PR. The AI will even respond to your review comments to iterate on the fix.",
  },
];

export default function AutoFixDefectsPage() {
  const [activeAchieveTab, setActiveAchieveTab] = useState(0);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-hidden">
      <main className="flex-1">
        {/* --- Hero Section --- */}
        <section className="relative min-h-[90dvh] pt-20 pb-16 px-4 flex justify-center items-center">
          {/* Background Decorative Blobs */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] md:h-[600px] opacity-20 pointer-events-none blur-[100px] bg-gradient-to-tr from-orange-500/40 via-orange-500/20 to-orange-500/40 rounded-full" />

          <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="flex flex-col items-start text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-bold tracking-wider uppercase border border-orange-500/20 mb-6">
                Auto-Fix Defects
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Log the Defect.{" "}
                <span className="text-orange-500">
                  The AI Fixes the Code.
                </span>
              </h1>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                Log a defect in WalnutAI's workboard and the AI agent reads the
                failure context, finds the broken code, implements the fix, and
                raises a PR — no copy-pasting into your editor required.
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
                    4–8 hrs
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    AVERAGE CONTEXT-SWITCH TIME
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Spent understanding and reproducing a defect
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    0
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Lines manually explained
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    1 click
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    To assign a defect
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
                Stop re-explaining defects to your code editor.{" "}
                <span className="text-orange-500">
                  QA already documented it.
                </span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-3xl mx-auto">
                The traditional defect workflow is a relay race with unnecessary
                handoffs: QA logs a defect with steps, screenshots, expected vs
                actual results, and a linked test case — then a developer reads
                it, switches to their editor, opens an AI assistant, and
                re-explains the entire thing from scratch. WalnutAI eliminates
                the relay. The workboard defect already contains everything the
                AI needs. Assign it to the Cloud Agent and get a fix PR — no
                copy-paste, no re-explanation, no context loss.
              </p>
            </div>
          </div>
        </section>

        {/* --- What Teams Achieve Section (Features Tab) --- */}
        <section className="py-20 sm:py-32 px-4 bg-muted/30 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8">
            <div className="mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                How <span className="text-orange-500">Auto-Fix</span> works
              </h2>
              <h3 className="text-xl font-bold text-foreground/80 mb-4">
                AI that fixes bugs straight from the workboard.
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

