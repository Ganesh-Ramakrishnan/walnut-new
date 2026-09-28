"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  FolderTree,
  Code2,
  Timer,
  RefreshCcw,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const achieveItems = [
  {
    kicker: "Grounded Structure",
    title:
      "The hierarchy comes from your folder structure, not the AI’s imagination",
    description:
      "Epic and Feature names are derived directly from your repository’s actual directory structure — auth/ becomes “Authentication”, payments/checkout/ becomes “Checkout”. The AI generates story titles and descriptions, but the structure is always grounded in reality.",
    icon: FolderTree,
  },
  {
    kicker: "Code-Driven",
    title: "Stories are grounded strictly in what the code implements",
    description:
      "WalnutAI queries the most relevant code snippets for each story and generates descriptions and acceptance criteria based on what the code actually does — not what someone thinks it should do, not gaps, not wishes. If the code doesn’t do it, the story won’t claim it does.",
    icon: Code2,
  },
  {
    kicker: "Legacy Support",
    title: "Solves the cold-start problem for legacy systems",
    description:
      "Every codebase that predates modern requirements practices — years of features with no tickets, no documentation — can now get a complete requirements baseline in hours. Once Code-to-Story runs, gap analysis and test generation have the stories they need to operate.",
    icon: Timer,
  },
  {
    kicker: "Incremental",
    title: "Re-indexes efficiently as your codebase evolves",
    description:
      "Merkle tree change detection means subsequent runs only re-index files that have actually changed. For large repositories already indexed, incremental updates are fast — keeping your requirements baseline current without full re-processing every time.",
    icon: RefreshCcw,
  },
];

const faqs = [
  {
    question: "What is reverse requirements engineering?",
    answer:
      "Reverse requirements engineering is the process of analyzing an existing codebase to generate the requirements it implements. WalnutAI automates this by AST-parsing your repository, mapping folder structures to Epics and Features, and generating User Stories with acceptance criteria grounded in what the code actually does.",
  },
  {
    question: "Does Code-to-Story work with any programming language?",
    answer:
      "Yes, Code-to-Story is designed to be language-agnostic by leveraging AST-parsing and contextual semantic understanding of modern code repositories. It performs exceptionally well across mainstream languages.",
  },
  {
    question: "How accurate are the generated requirements?",
    answer:
      "Extremely accurate. Because the stories are derived directly from your actual code rather than human interpretation, they perfectly reflect what is currently running in production, avoiding wishful thinking or outdated specifications.",
  },
  {
    question: "How long does it take to process a large codebase?",
    answer:
      "The initial indexing for a large enterprise codebase takes just a few hours to establish the baseline. Subsequent incremental updates take minutes, thanks to Merkle tree change detection.",
  },
];

export default function CodeToStoryPage() {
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
                Code-to-Story · V1
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Your Code Already Knows What It Does. We Just Write It Down into{" "}
                <span className="text-orange-500">
                  Structured Requirements.
                </span>
              </h1>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                WalnutAI AST-parses your repository and generates structured
                Epics, Features, and User Stories from what the code actually
                implements. Reverse requirements engineering and AI codebase
                documentation for legacy systems and undocumented codebases.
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
                    70%
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    OF ENTERPRISE CODEBASES
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Have incomplete or missing requirements documentation
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    3 weeks
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Avg QA Onboarding Saved
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    Hours
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    To Generate a Baseline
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
                Stop treating your legacy codebase as a{" "}
                <span className="text-orange-500">
                  documentation black hole
                </span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-3xl mx-auto">
                Gartner research estimates that over 70% of enterprise software
                systems lack adequate requirements documentation — not because
                teams were careless, but because requirements and code drift
                apart the moment a sprint closes. Code-to-Story reverses the
                problem: instead of writing requirements and hoping code follows
                them, it reads the code and generates the requirements it
                already represents.
              </p>
            </div>

            <div className="bg-muted/50 border border-border/50 rounded-2xl px-8 py-6 inline-flex flex-col sm:flex-row items-center gap-3 text-center shadow-sm">
              <span className="text-orange-500 font-bold whitespace-nowrap text-lg">
                The Outcome:
              </span>
              <p className="text-foreground/80 text-base sm:text-lg">
                Every system has a story. WalnutAI just writes it down.
              </p>
            </div>
          </div>
        </section>

        {/* --- What Teams Achieve Section (Features Tab) --- */}
        <section className="py-20 sm:py-32 px-4 bg-muted/30 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8">
            <div className="mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                How <span className="text-orange-500">Code-to-Story</span> works
              </h2>
              <h3 className="text-xl font-bold text-foreground/80 mb-4">
                Reverse engineering that grounds structure in reality.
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

