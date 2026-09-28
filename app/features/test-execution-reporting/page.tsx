"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  TrendingUp,
  Camera,
  Database,
  FileDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const achieveItems = [
  {
    kicker: "01",
    title: "Get a quick overview with run results and execution trends",
    description:
      "Get an instant summary of every test run — total cases executed, passed, failed, blocked, and skipped. Track execution trends and pass/fail distribution over time so quality patterns become visible before they become problems.",
    icon: TrendingUp,
  },
  {
    kicker: "02",
    title: "Step-by-step guided execution with evidence capture built in",
    description:
      "Walk through each test step, mark pass, fail, blocked, or skip, and capture screenshots directly inline for any failure. Evidence is attached to the step automatically — no external screenshot tool, no copy-pasting into a separate report.",
    icon: Camera,
  },
  {
    kicker: "03",
    title: "Run data-driven tests across entire datasets automatically",
    description:
      "Link a test dataset to any test case and WalnutAI iterates through every row automatically — one execution run, full dataset coverage. No manual repetition, no missed data combinations.",
    icon: Database,
  },
  {
    kicker: "04",
    title: "Generate and share comprehensive reports at every level",
    description:
      "PDF reports are generated per test case, per suite, and per release — covering full step results, screenshots, summary statistics, and pass/fail charts. Filter by status, date range, environment, assignee, or test case before exporting so every stakeholder gets exactly the view they need.",
    icon: FileDown,
  },
];

const faqs = [
  {
    question: "What is a test execution management tool?",
    answer:
      "A test execution management tool guides QA engineers through test case execution step by step, captures evidence like screenshots, tracks pass/fail results, and generates reports — all in one place. WalnutAI does this with built-in data-driven testing and PDF report generation.",
  },
  {
    question: "Can I capture screenshots during test execution?",
    answer:
      "Yes. You can capture and attach screenshots directly to individual test steps during execution. These images are stored securely and automatically included in your final generated reports as visual evidence of failures or validations.",
  },
  {
    question: "What report formats does WalnutAI support?",
    answer:
      "WalnutAI generates comprehensive, presentation-ready PDF reports. These reports contain summary statistics, pass/fail charts, detailed step-by-step results, and all captured screenshot evidence — perfectly formatted for stakeholders.",
  },
  {
    question: "Does WalnutAI support data-driven testing?",
    answer:
      "Yes. You can link data sets to your test cases, and WalnutAI will automatically manage the execution iterations for each row of data. This ensures complete parameter coverage without the need to duplicate your test case definitions.",
  },
];

export default function TestExecutionReportingPage() {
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
                Test Execution & Reporting
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Execute. Capture. Report.{" "}
                <span className="text-orange-500">
                  Done.
                </span>
              </h1>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                Step-by-step guided execution, screenshot capture for failures, data-driven iterations, and comprehensive PDF reports — complete test execution management and QA test lifecycle management in one place.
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
                    3X
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    FASTER RELEASE SIGN-OFF
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    With automated evidence and reporting
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    2–3 hrs
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Saved per release cycle
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    360°
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Coverage of execution lifecycle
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
                Release sign-off used to mean two days of report writing —{" "}
                <span className="text-orange-500">
                  not anymore.
                </span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-3xl mx-auto">
                The final stage before a release — gathering test results,
                compiling execution evidence, producing stakeholder reports,
                confirming environment coverage — routinely adds two to three
                days to release cycles. Not because the testing isn't done, but
                because the documentation of it takes nearly as long as the
                testing itself. WalnutAI generates comprehensive,
                evidence-backed reports at the moment execution ends, so release
                sign-off happens the same day.
              </p>
            </div>
          </div>
        </section>

        {/* --- What Teams Achieve Section (Features Tab) --- */}
        <section className="py-20 sm:py-32 px-4 bg-muted/30 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8">
            <div className="mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                How <span className="text-orange-500">Execution</span> works
              </h2>
              <h3 className="text-xl font-bold text-foreground/80 mb-4">
                Everything you need from step one to final report.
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

