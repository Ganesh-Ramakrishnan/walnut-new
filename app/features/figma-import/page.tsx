"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, PenTool, Eye, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const achieveItems = [
  {
    kicker: "Direct Connection",
    title: "Connects directly to Figma — no export, no file upload required",
    description:
      "Link WalnutAI to your Figma workspace and select specific screens, frames, or user flows to process. WalnutAI pulls the design data directly via the Figma API — no exporting to PDF, no uploading screenshots, no intermediate steps.",
    icon: PenTool,
  },
  {
    kicker: "Vision AI",
    title: "Reads UI behavior, not just layout",
    description:
      "WalnutAI’s vision AI identifies interactive components, navigation flows, form inputs, validation states, error conditions, and conditional UI logic from your designs — generating stories that reflect how the interface actually behaves, not just what it looks like.",
    icon: Eye,
  },
  {
    kicker: "Instant Value",
    title: "Stories are ready for development and testing the moment they’re generated",
    description:
      "Each generated story includes a title, description, and acceptance criteria derived from what the design shows. They arrive in WalnutAI’s standard story format — immediately linkable to gap analysis, test generation, and the Cloud Agent for implementation.",
    icon: Zap,
  }
];

const faqs = [
  {
    question: "How does Figma to user stories AI work?",
    answer:
      "WalnutAI connects to Figma via the Figma API, reads the selected screens or frames, and uses vision AI to interpret the UI components, interactions, and navigation flows. The AI generates structured user stories with acceptance criteria — directly from the design.",
  },
  {
    question: "Do I need to export Figma files first?",
    answer:
      "No, WalnutAI connects directly to your Figma workspace via the Figma API. You don’t need to export PDFs, PNGs, or any intermediate files.",
  },
  {
    question: "Can WalnutAI understand interactive prototypes?",
    answer:
      "Yes, WalnutAI reads both static frames and interactive prototype flows to generate accurate behavior-driven stories based on actual UI logic.",
  },
  {
    question: "Are the generated stories immediately usable?",
    answer:
      "Yes, they are formatted as complete user stories with acceptance criteria, ready to be reviewed, edited, and handed off to developers and QA.",
  },
  {
    question: "Does it work with Figma’s Auto Layout or Variants?",
    answer:
      "Yes, WalnutAI’s vision AI understands modern Figma component structures, variants, and Auto Layout properties to better infer UI behavior and interactions.",
  },
];

export default function FigmaImportPage() {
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
                Figma Import · V1
              </div>

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-foreground leading-[1.1]">
                Your Figma Designs Are Already Full of Requirements.{" "}
                <span className="text-orange-500">WalnutAI Just Reads Them.</span>
              </h1>

              <p className="text-lg text-foreground/60 max-w-2xl mb-8 leading-relaxed">
                Connect WalnutAI to Figma and select screens, frames, or flows. WalnutAI's vision AI reads your designs and generates user stories from the UI behaviors and interactions it sees.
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
                    60–70%
                  </div>
                  <div className="text-xs sm:text-sm uppercase tracking-wider text-white/80 font-semibold mb-1">
                    OF REQUIREMENT MISMATCHES
                  </div>
                  <div className="text-xs sm:text-sm text-white/60">
                    Stem from manual interpretation of UI specs
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    0
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Screens manually transcribed
                  </div>
                </div>

                <div className="flex flex-col items-start text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">
                    Same day
                  </div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Ready for development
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
                Designers hand off in Figma.{" "}
                <span className="text-orange-500">Developers shouldn't have to re-write that as stories manually.</span>
              </h2>
              <p className="text-foreground/60 text-lg max-w-3xl mx-auto">
                The gap between a Figma design and a development-ready user story is typically filled by a business analyst or product manager spending hours manually reading screens and writing stories from what they see. WalnutAI's vision AI connects directly to Figma, selects the frames and flows you specify, reads the UI components, interactions, and behaviors, and generates the user stories automatically — so by the time the design is handed off, the requirements are already written.
              </p>
            </div>

            <div className="bg-muted/50 border border-border/50 rounded-2xl px-8 py-6 inline-flex flex-col sm:flex-row items-center gap-3 text-center shadow-sm">
              <span className="text-orange-500 font-bold whitespace-nowrap text-lg">
                The Outcome:
              </span>
              <p className="text-foreground/80 text-base sm:text-lg">
                By the time the design is handed off, the requirements are already written.
              </p>
            </div>
          </div>
        </section>

        {/* --- What Teams Achieve Section (Features Tab) --- */}
        <section className="py-20 sm:py-32 px-4 bg-muted/30 border-t border-border/40">
          <div className="container w-full max-w-7xl mx-auto px-4 sm:px-8">
            <div className="mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                How <span className="text-orange-500">Figma Import</span> works
              </h2>
              <h3 className="text-xl font-bold text-foreground/80 mb-4">
                Vision AI that understands behavior, not just layouts.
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

