"use client";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Bot,
  BrainCircuit,
  Kanban,
  Code2,
  ArrowRight,
  Command,
  ChevronRight,
  Sparkles,
  Zap,
  CheckCircle2,
  Layers,
  Terminal,
  GitBranch,
  ShieldCheck,
  Check,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";

const coverageItems = [
  "Requirements",
  "Documentation",
  "Transcripts",
  "Stories",
  "Code",
  "Testing",
  "Debugging",
  "Traceability",
  "Defects",
  "Auditing",
  "Compliance",
  "Quality",
  "Architecture",
  "Complexity",
  "Technical-Debt",
  "Gap-Analysis",
  "Code-Review",
  "Onboarding",
  "Monitoring",
  "Releases",
  "Automation",
  "Collaboration",
  "Risk-Detection",
  "Coverage",
];

export default function ProductsPage() {
  const [coveragePage, setCoveragePage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const totalPages = Math.ceil(coverageItems.length / 8);
      setCoveragePage((prev) => (prev + 1) % totalPages);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-[100dvh] flex flex-col overflow-hidden bg-background">
      {/* Background Decorative Lines */}
      <div className="absolute top-0 right-0 -z-10 w-full h-[600px] overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[80%] h-[80%] rounded-full bg-gradient-to-bl from-orange-500/30 to-transparent blur-3xl"></div>
      </div>

      <main className="flex-1 container mx-auto px-4 sm:px-8 pt-12 pb-16 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 mt-8">
          {/* Left Column: Text Content */}
          <div className="flex flex-col items-start text-left relative z-10 lg:pr-8 self-start pt-8 lg:pt-16">
            <Badge
              variant="outline"
              className="px-3.5 py-1.5 rounded-full border-orange-500/30 bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-semibold mb-6 flex items-center gap-1.5 backdrop-blur-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              AI-Powered Development Platform
            </Badge>

            <AnimatedHeading
              as="h1"
              className="text-5xl lg:text-[4rem] font-extrabold tracking-tight text-orange-500 leading-[1.05] mb-6"
            >
              The AI operating system for engineering teams
            </AnimatedHeading>

            <p className="text-xl text-muted-foreground mb-10 max-w-[480px]">
              Autonomous agents for{" "}
              <span className="text-foreground font-medium">coding</span>,{" "}
              <span className="text-foreground font-medium">
                project management
              </span>
              , and{" "}
              <span className="text-foreground font-medium">
                intelligent retrieval
              </span>
              .
            </p>
          </div>

          {/* Right Column: Dashboard Mockup */}
          <div className="relative z-10 h-[600px] lg:h-[850px] w-full mt-12 lg:mt-0 self-center">
            <div className="absolute top-0 lg:top-12 left-0 w-[900px] lg:w-[1100px] h-[600px] lg:h-[800px] rounded-2xl border border-border/50 bg-card shadow-[0_0_80px_-20px_rgba(0,0,0,0.15)] dark:shadow-[0_0_80px_-20px_rgba(255,255,255,0.05)] overflow-hidden flex">
              {/* Sidebar */}
              <div className="hidden sm:flex flex-col w-[240px] bg-muted/20 border-r border-border/50 p-4 shrink-0">
                <div className="flex items-center gap-2 mb-8 px-2 mt-2">
                  <div className="w-8 h-8 rounded-md bg-orange-500/20 text-orange-500 flex items-center justify-center">
                    <Command className="w-5 h-5" />
                  </div>
                  <span className="font-semibold text-lg">WalnutAI</span>
                </div>

                <div className="space-y-1 mb-8">
                  <div className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Core Platform
                  </div>
                  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg bg-orange-500/10 text-orange-500 font-medium text-sm text-left">
                    <Bot className="w-4 h-4" /> Autopilot
                  </button>
                  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 font-medium text-sm text-left transition-colors">
                    <BrainCircuit className="w-4 h-4" /> Intelligence Hub
                  </button>
                  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 font-medium text-sm text-left transition-colors">
                    <Kanban className="w-4 h-4" /> Jira & Azure
                  </button>
                  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 font-medium text-sm text-left transition-colors">
                    <Code2 className="w-4 h-4" /> VS Code Extension
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Agents Overview
                  </div>
                  <div className="p-3 rounded-lg bg-muted/30 border border-border/50 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">
                        Active Agents
                      </span>
                      <span className="font-semibold text-orange-500">
                        4 Online
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                      <div className="bg-orange-500 h-full w-3/4 animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 flex flex-col min-w-0 bg-background/50">
                <div className="h-16 border-b border-border/50 px-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-sm">
                      Autonomous Fleet
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                      Live
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-xs text-muted-foreground font-mono">
                      Syncing CI/CD
                    </span>
                  </div>
                </div>

                <div className="p-6 grid grid-cols-2 gap-4">
                  {[
                    {
                      name: "Autopilot QA",
                      task: "Executing 42 E2E tests on PR #389",
                      status: "Active",
                      icon: Bot,
                    },
                    {
                      name: "Code Gap Agent",
                      task: "AST parsing auth middleware branches",
                      status: "Synthesizing",
                      icon: Zap,
                    },
                    {
                      name: "RTM Agent",
                      task: "Mapping Jira requirements to Playwright IDs",
                      status: "Synced",
                      icon: Layers,
                    },
                    {
                      name: "Auto-Fix Agent",
                      task: "Synthesized patch for timeout regression",
                      status: "Ready",
                      icon: Sparkles,
                    },
                  ].map((agent, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl border border-border/60 bg-card/80 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center">
                            <agent.icon className="w-4 h-4" />
                          </div>
                          <span className="font-medium text-xs text-foreground">
                            {agent.name}
                          </span>
                        </div>
                        <span className="text-[10px] text-orange-500 font-mono">
                          {agent.status}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {agent.task}
                      </p>
                      <div className="mt-3 h-1 w-full bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-orange-500 w-3/4"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* --- Coverage Section --- */}
      <section className="border-y-0 bg-orange-500 text-white overflow-hidden">
        <div className="container w-full max-w-6xl mx-auto flex flex-col md:flex-row border-x border-orange-400/30 px-4 sm:px-8">
          <div className="w-full md:w-[35%] flex flex-col items-start text-left py-12 md:py-16 pr-12 md:pr-16 pl-0 border-b md:border-b-0 md:border-r border-orange-400/30 justify-center">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight leading-tight mb-8 text-white">
              Covering every dimension of the software development lifecycle.
            </h2>
            <Link
              href="https://app.walnutai.ai/signup"
              className="inline-flex items-center justify-center px-6 py-3 rounded bg-white text-orange-600 font-semibold text-sm hover:bg-white/90 transition-colors shadow-sm"
            >
              Explore platform
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          <div className="w-full md:w-[65%] p-4 sm:p-8 flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={coveragePage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-2 sm:grid-cols-4 w-full gap-4"
              >
                {coverageItems
                  .slice(coveragePage * 8, coveragePage * 8 + 8)
                  .map((item, idx) => (
                    <div
                      key={idx}
                      className="aspect-[4/3] sm:aspect-square flex items-center justify-center p-4 rounded-xl bg-white dark:bg-zinc-900 shadow-sm hover:shadow-md hover:-translate-y-1 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all group cursor-pointer"
                    >
                      <span className="font-bold text-sm sm:text-base text-center transition-all group-hover:scale-105 text-orange-500">
                        {item}
                      </span>
                    </div>
                  ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* --- Black, Orange & White High-Contrast Bento Grid Section --- */}
      <section className="py-24 sm:py-32 px-4 sm:px-8 bg-black text-white relative overflow-hidden">
        {/* Subtle orange ambient glow in background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-orange-500/10 blur-[130px] rounded-full pointer-events-none" />

        <div className="container relative z-10 mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="text-center mb-16 md:mb-20 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-500 text-xs font-mono font-semibold tracking-wider uppercase mb-5">
              <Sparkles className="w-3.5 h-3.5" /> Product Architecture
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white mb-6">
              Four Core Products. <br />
              <span className="text-orange-500">One Autonomous Platform.</span>
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
              Replace fragile, disconnected QA scripts and spreadsheets with a
              synchronized agent network engineered with zero compromise.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
            {/* 1. Large Card: Autopilot (Span 8) */}
            <div className="md:col-span-8 group relative rounded-3xl bg-zinc-950 border border-zinc-800/80 p-8 sm:p-10 flex flex-col justify-between overflow-hidden hover:border-orange-500 transition-all duration-300">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-orange-500 text-black flex items-center justify-center font-bold shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
                    <Bot className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-orange-400 tracking-wider uppercase font-semibold">
                      Flagship Autonomous Agent
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                      Autopilot
                    </h3>
                  </div>
                </div>
                <Link
                  href="/products/autopilot"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-700 hover:border-orange-500 text-white hover:text-orange-400 text-xs font-medium transition-all self-start"
                >
                  Explore Autopilot{" "}
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <p className="text-zinc-400 text-base leading-relaxed mb-8 max-w-2xl">
                Autonomous Quality Engineering engine. Autopilot synthesizes
                complete, non-flaky end-to-end tests from pull request diffs,
                executes headless test sandboxes, and commits root-cause fixes
                before release.
              </p>

              {/* Terminal Code Mockup: Black & White with Orange highlights */}
              <div className="rounded-2xl border border-zinc-800 bg-black p-4 sm:p-5 font-mono text-xs text-zinc-300 shadow-inner space-y-3">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-orange-500" />
                    <span className="text-zinc-400 text-[11px]">
                      walnut-autopilot --pr 392
                    </span>
                  </div>
                  <span className="text-orange-400 text-[11px] font-semibold">
                    100% Deterministic
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-zinc-400">
                    AST Differential Gap Analysis:
                  </span>
                  <span className="text-white font-medium">
                    0 Missed Logic Paths
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-zinc-400">
                    Playwright Test Generation:
                  </span>
                  <span className="text-orange-400 font-semibold">
                    +12 Scenarios Verified
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-zinc-400">
                    CI Sandbox Verification:
                  </span>
                  <span className="text-emerald-400 font-medium">
                    PASSED (2.4s)
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Distinctive Solid Card: VS Code Extension (Span 4) */}
            <div className="md:col-span-4 group relative rounded-3xl bg-zinc-950 border border-zinc-800/80 p-8 sm:p-9 flex flex-col justify-between overflow-hidden hover:border-orange-500 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-white text-black flex items-center justify-center font-bold shadow-md group-hover:scale-105 transition-transform">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <Link
                    href="/products/vs-code"
                    className="p-2.5 rounded-full bg-zinc-900 border border-zinc-700 hover:border-orange-500 text-white hover:text-orange-400 transition-all"
                  >
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>

                <span className="text-xs font-mono text-orange-400 tracking-wider uppercase font-semibold block mb-1">
                  Developer IDE Loop
                </span>
                <h3 className="text-2xl font-bold text-white mb-3">
                  VS Code Extension
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  Shift-left quality inside developer editors. Instant AST gap
                  highlights show untested conditional branches in the gutter as
                  you code.
                </p>
              </div>

              {/* IDE Code Snippet */}
              <div className="rounded-xl border border-zinc-800 bg-black p-4 font-mono text-xs space-y-2.5">
                <div className="text-[11px] text-zinc-500 flex items-center justify-between border-b border-zinc-800/80 pb-2">
                  <span>checkout.service.ts</span>
                  <span className="text-orange-400">Gutter Diagnostic</span>
                </div>
                <div className="text-zinc-300 text-[11px]">
                  <span className="text-orange-500 font-bold">Line 42:</span>{" "}
                  Unhandled timeout error.
                </div>
                <div className="pt-1">
                  <div className="w-full py-2 px-3 rounded-lg bg-orange-500 text-black font-sans font-bold text-xs text-center">
                    Auto-Generate Test
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Card: Intelligence Hub (Span 6) */}
            <div className="md:col-span-6 group relative rounded-3xl bg-zinc-950 border border-zinc-800/80 p-8 sm:p-10 flex flex-col justify-between overflow-hidden hover:border-orange-500 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/30 text-orange-500 flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                    <BrainCircuit className="w-6 h-6" />
                  </div>
                  <Link
                    href="/products/intelligence-hub"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-700 hover:border-orange-500 text-white hover:text-orange-400 text-xs font-medium transition-all"
                  >
                    View Hub{" "}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                <span className="text-xs font-mono text-orange-400 tracking-wider uppercase font-semibold block mb-1">
                  Knowledge Engine
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                  Intelligence Hub
                </h3>
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8">
                  Centralized semantic graph unifying user stories, call
                  transcripts, Jira specs, and code files into a live, auditable
                  Requirements Traceability Matrix (RTM).
                </p>
              </div>

              {/* Metric Boxes */}
              <div className="grid grid-cols-2 gap-3 pt-6 border-t border-zinc-800">
                <div className="p-4 rounded-2xl bg-black border border-zinc-800">
                  <span className="text-xs text-zinc-500 font-mono uppercase block mb-1">
                    Requirements Drift
                  </span>
                  <span className="text-xl sm:text-2xl font-black text-white">
                    0% Drift
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-black border border-zinc-800">
                  <span className="text-xs text-zinc-500 font-mono uppercase block mb-1">
                    Compliance Matrix
                  </span>
                  <span className="text-xl sm:text-2xl font-black text-orange-400">
                    Audit-Ready
                  </span>
                </div>
              </div>
            </div>

            {/* 4. Card: Jira & Azure DevOps (Span 6) */}
            <div className="md:col-span-6 group relative rounded-3xl bg-zinc-950 border border-zinc-800/80 p-8 sm:p-10 flex flex-col justify-between overflow-hidden hover:border-orange-500 transition-all duration-300">
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-white text-black flex items-center justify-center font-bold shadow-md group-hover:scale-105 transition-transform">
                    <Kanban className="w-6 h-6" />
                  </div>
                  <Link
                    href="/products/jira-and-azure"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-700 hover:border-orange-500 text-white hover:text-orange-400 text-xs font-medium transition-all"
                  >
                    Sync Docs{" "}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                <span className="text-xs font-mono text-orange-400 tracking-wider uppercase font-semibold block mb-1">
                  Bidirectional Sync
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                  Jira & Azure DevOps
                </h3>
                <p className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-8">
                  Full 2-way sync across sprint boards. Converts code diffs into
                  user stories, links acceptance criteria to Playwright tests,
                  and auto-files verified defect tickets.
                </p>
              </div>

              {/* Status Bar */}
              <div className="rounded-2xl bg-black border border-zinc-800 p-4 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-ping" />
                  <span className="text-zinc-200 font-medium font-mono">
                    Jira Epics ⟷ CI/CD Live Webhook
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-orange-500/10 border border-orange-500/20 text-orange-400 font-mono text-[11px] font-semibold">
                  Active Sync
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
