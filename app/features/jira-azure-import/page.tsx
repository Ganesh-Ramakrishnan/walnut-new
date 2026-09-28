"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Database, RefreshCw, Workflow } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const achieveItems = [
  {
    kicker: "Full Field Mapping",
    title: "Import stories with full field mapping, not just titles",
    description:
      "WalnutAI maps Jira and Azure DevOps fields — epics, stories, acceptance criteria, priority, labels, assignees, and custom fields — into WalnutAI’s hierarchy. The imported stories arrive complete, not stripped down to a title and a description.",
    icon: Database,
  },
  {
    kicker: "Bidirectional Sync",
    title: "Bidirectional sync keeps both systems aligned automatically",
    description:
      "When a story is updated in Jira, WalnutAI reflects the change. When test results or coverage data changes in WalnutAI, the linked Jira item stays current. No manual reconciliation, no status drift between your project management tool and your test intelligence platform.",
    icon: RefreshCw,
  },
  {
    kicker: "Zero Disruption",
    title: "Fit into your existing workflow without disrupting it",
    description:
      "Teams don’t need to change how they write stories or how they use Jira. WalnutAI imports what’s already there and adds gap analysis, test generation, and traceability on top — the existing Jira workflow stays exactly as it is.",
    icon: Workflow,
  }
];

const faqs = [
  {
    question: "Does WalnutAI support both Jira and Azure DevOps?",
    answer:
      "Yes. WalnutAI imports work items from both Jira (Cloud and Server) and Azure DevOps with full field mapping. Both platforms support bidirectional sync so updates flow in both directions.",
  },
  {
    question: "Will importing stories into WalnutAI affect my Jira workflow?",
    answer:
      "No, WalnutAI fits into your existing process. Teams continue working in Jira or Azure DevOps exactly as they always have. WalnutAI simply acts as a downstream consumer that pushes relevant updates back automatically.",
  },
  {
    question: "Can I map custom Jira fields to WalnutAI?",
    answer:
      "Yes, during setup you can map your custom Jira fields to ensure all relevant data, no matter how specific to your organization, flows seamlessly into the Intelligence Hub.",
  },
  {
    question: "How does bidirectional sync work?",
    answer:
      "Status updates, test coverage flags, and field changes in either platform are automatically reflected in the other via webhooks and API integrations in real-time.",
  },
  {
    question: "Do I need to re-import stories every time there’s a change?",
    answer:
      "No, the initial import sets up the connection. From then on, the bidirectional sync ensures any new stories or changes are pushed automatically without manual intervention.",
  },
];

export default function JiraAzureImportPage() {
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
                Jira & Azure Import · V1
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Your Stories Are Already in Jira.{" "}
                <span className="text-orange-500">WalnutAI Knows That.</span>
              </h1>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                Import user stories and work items from Jira or Azure DevOps with
                custom field mapping and bidirectional sync. No double-entry, no
                drift between tools.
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
                    0
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    STORIES MANUALLY RE-ENTERED
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Everything imports with full field mapping
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    2-way
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Bidirectional Sync
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    100%
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Workflow Preserved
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
                Stop maintaining the same story in{" "}
                <span className="text-orange-500">two different tools</span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-3xl mx-auto">
                The average engineering team already has requirements in Jira or
                Azure DevOps. Adding a test management or AI platform shouldn't
                mean re-entering everything from scratch or accepting that the
                two systems will drift apart within a week. WalnutAI imports your
                work items with full field mapping and keeps them in sync
                bidirectionally — so your Jira stays the source of truth while
                WalnutAI adds the AI intelligence layer on top.
              </p>
            </div>

            <div className="bg-muted/50 border border-border/50 rounded-2xl px-8 py-6 inline-flex flex-col sm:flex-row items-center gap-3 text-center shadow-sm">
              <span className="text-orange-500 font-bold whitespace-nowrap text-lg">
                The Outcome:
              </span>
              <p className="text-foreground/80 text-base sm:text-lg">
                No manual reconciliation, no status drift between your tools.
              </p>
            </div>
          </div>
        </section>

        {/* --- What Teams Achieve Section (Features Tab) --- */}
        <section className="py-20 sm:py-32 px-4 bg-muted/30 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8">
            <div className="mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                How <span className="text-orange-500">Jira & Azure Sync</span>{" "}
                works
              </h2>
              <h3 className="text-xl font-bold text-foreground/80 mb-4">
                Seamless integration that respects your existing processes.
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
                      {React.createElement(achieveItems[activeAchieveTab].icon, {
                        className: "w-8 h-8 text-orange-500",
                        strokeWidth: 2,
                      })}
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
                Frequently Asked <span className="text-orange-500">Questions</span>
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

