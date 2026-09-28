"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Network,
  RefreshCw,
  FileSpreadsheet,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const achieveItems = [
  {
    kicker: "01",
    title: "See the full traceability chain in one interactive view",
    description:
      "An interactive D3.js graph maps every Epic → Feature → User Story → Test Case → Defect relationship in your project. Color-coded nodes, drag-and-zoom navigation, and click-to-detail panels give you the full picture — and the ability to drill into any part of it — without switching tools.",
    icon: Network,
  },
  {
    kicker: "02",
    title: "Always current, maintained automatically",
    description:
      "Stories imported from Jira or Azure DevOps, test cases generated or created manually, and defects logged against test runs are all linked automatically as your project evolves. There’s no matrix to maintain, no spreadsheet to update — the RTM reflects the truth of your project at all times.",
    icon: RefreshCw,
  },
  {
    kicker: "03",
    title: "Export to Excel for compliance audits in one click",
    description:
      "When a release or audit requires documented evidence of requirements coverage, export the full matrix to Excel instantly. Filter by any Epic, Feature, or Story root before exporting to produce exactly the scope of traceability documentation you need.",
    icon: FileSpreadsheet,
  },
];

const faqs = [
  {
    question: "What is a requirement traceability matrix?",
    answer:
      "A requirement traceability matrix (RTM) is a document or tool that maps every requirement to its corresponding test cases, code implementations, and defects — ensuring nothing falls through the cracks. WalnutAI automates this with an interactive D3 graph that stays current automatically.",
  },
  {
    question: "How is WalnutAI’s RTM different from a spreadsheet?",
    answer:
      "Unlike manual spreadsheets that instantly go out of date, WalnutAI's RTM is completely automated and visually interactive. It connects live to your work items, test cases, and defects so every relationship is maintained in real time with zero manual effort.",
  },
  {
    question: "Can I export the RTM for compliance audits?",
    answer:
      "Yes. In a single click, you can export the full traceability matrix to Excel, producing an audit-ready document that proves requirements coverage and defect resolution for any release.",
  },
  {
    question: "Does the RTM work with Jira and Azure DevOps?",
    answer:
      "Absolutely. When you import stories and epics from Jira or Azure DevOps, WalnutAI instantly brings those relationships into the matrix. As test cases and defects are created against those stories, the graph updates automatically.",
  },
];

export default function RTMPage() {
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
                Requirement Traceability Matrix
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Total Traceability from Epic to Defect.{" "}
                <span className="text-orange-500">
                  Always Current, Never Manual.
                </span>
              </h1>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                WalnutAI's RTM maps every Epic → Feature → Story → Test Case → Defect in an interactive D3 graph. Auto-maintained, filterable, and exportable to Excel for compliance. The automated RTM tool that eliminates manual traceability.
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
                    8 hrs
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    SAVED PER SPRINT
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    By eliminating manual traceability spreadsheets
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    100%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Automatically maintained links
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    1 click
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    To export compliance reports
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
                The RTM that used to take 8 hours a sprint{" "}
                <span className="text-orange-500">
                  now takes zero.
                </span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-3xl mx-auto">
                Research from the International Software Testing Qualifications
                Board found that teams maintaining manual traceability matrices
                spend an average of 6–10 hours per sprint keeping them up to
                date. WalnutAI eliminates this entirely — every story linked,
                every test case connected, every defect traced, updated
                automatically as the project evolves. Compliance audits that once
                required days of preparation now take one click.
              </p>
            </div>
          </div>
        </section>

        {/* --- What Teams Achieve Section (Features Tab) --- */}
        <section className="py-20 sm:py-32 px-4 bg-muted/30 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8">
            <div className="mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                How the <span className="text-orange-500">RTM</span> works
              </h2>
              <h3 className="text-xl font-bold text-foreground/80 mb-4">
                Eliminate manual traceability tracking.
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

