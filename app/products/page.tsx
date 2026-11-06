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
  LayoutGrid,
  Settings,
  HelpCircle,
  ChevronRight,
  Sparkles,
  Shield,
  Search,
  Zap,
  Database,
  Blocks,
  Cloud,
  Brain,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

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

const activeAgents = [
  {
    title: "Autopilot",
    task: "Refactoring authentication module",
    status: "In Progress",
    icon: Bot,
    color: "text-orange-500",
    bg: "bg-orange-500/10 dark:bg-orange-500/20",
  },
  {
    title: "Intelligence Hub",
    task: "Syncing 1,240 documents from Notion",
    status: "Running",
    icon: BrainCircuit,
    color: "text-orange-500",
    bg: "bg-orange-500/10 dark:bg-orange-500/20",
  },
  {
    title: "Jira & Azure",
    task: "Triaging 15 new bug reports",
    status: "Completed",
    icon: Kanban,
    color: "text-orange-500",
    bg: "bg-orange-500/10 dark:bg-orange-500/20",
  },
  {
    title: "VS Code",
    task: "Writing tests for user.service.ts",
    status: "In Progress",
    icon: Code2,
    color: "text-orange-500",
    bg: "bg-orange-500/10 dark:bg-orange-500/20",
  },
];

export default function ProductsPage() {
  const [coveragePage, setCoveragePage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      const totalPages = Math.ceil(coverageItems.length / 12);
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

      <main className="flex-1 container mx-auto px-4 pt-12 pb-16 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 mt-8">
          {/* Left Column: Text Content */}
          <div className="flex flex-col items-start text-left relative z-10 lg:pr-8 self-start pt-8 lg:pt-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 border border-border/50 text-sm font-medium text-muted-foreground mb-8">
              AI-powered development <span className="text-orange-500">🚀</span>
              <ChevronRight className="w-3 h-3" />
            </div>

            <AnimatedHeading as="h1" className="text-5xl lg:text-[4rem] font-extrabold tracking-tight text-orange-500 leading-[1.05] mb-6">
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

                <div className="space-y-1">
                  <div className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                    Workspace
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-orange-500/10 text-orange-600 dark:text-orange-500 font-medium text-sm cursor-pointer">
                    <LayoutGrid className="w-4 h-4" />
                    Projects
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted/50 hover:text-foreground font-medium text-sm cursor-pointer transition-colors">
                    <Settings className="w-4 h-4" />
                    Integrations
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted/50 hover:text-foreground font-medium text-sm cursor-pointer transition-colors">
                    <BrainCircuit className="w-4 h-4" />
                    Agent Settings
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted/50 hover:text-foreground font-medium text-sm cursor-pointer transition-colors">
                    <LayoutGrid className="w-4 h-4" />
                    Analytics
                  </div>
                </div>

                <div className="mt-8 space-y-1">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted/50 hover:text-foreground font-medium text-sm cursor-pointer transition-colors">
                    <HelpCircle className="w-4 h-4" />
                    Documentation
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 rounded-md text-muted-foreground hover:bg-muted/50 hover:text-foreground font-medium text-sm cursor-pointer transition-colors">
                    <HelpCircle className="w-4 h-4" />
                    API Reference
                  </div>
                </div>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 flex flex-col p-6 lg:p-10 overflow-hidden bg-background">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
                    <span className="text-orange-500 font-semibold cursor-pointer">
                      Agent Activity
                    </span>
                    <span className="hover:text-foreground cursor-pointer transition-colors">
                      Workflows
                    </span>
                    <span className="hover:text-foreground cursor-pointer transition-colors">
                      System Health
                    </span>
                  </div>
                  <div className="hidden md:flex items-center gap-2">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-muted/50 border border-border/50 text-xs text-muted-foreground w-48 justify-between">
                      Search tasks{" "}
                      <kbd className="font-sans text-[10px] bg-background border border-border/50 px-1.5 py-0.5 rounded shadow-sm">
                        ⌘K
                      </kbd>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 text-xs flex items-center gap-1"
                    >
                      <Bot className="w-3 h-3 text-orange-500" /> New Agent
                    </Button>
                  </div>
                </div>

                <div className="mb-8 max-w-2xl">
                  <h2 className="text-sm font-medium text-orange-500 mb-2">
                    Live Feed
                  </h2>
                  <h3 className="text-3xl font-bold text-foreground tracking-tight">
                    Active Tasks
                  </h3>
                  <p className="text-muted-foreground mt-2">
                    Real-time monitoring of your autonomous agents.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 max-w-3xl">
                  {activeAgents.map((agent) => {
                    const Icon = agent.icon;
                    return (
                      <div
                        key={agent.title}
                        className="group relative flex flex-col p-4 rounded-xl border border-border/50 bg-card hover:border-orange-500/30 transition-colors shadow-sm cursor-pointer"
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center ${agent.bg}`}
                          >
                            <Icon className={`w-4 h-4 ${agent.color}`} />
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold text-foreground">
                              {agent.title}
                            </h4>
                            <div className="text-[10px] font-medium text-orange-500 uppercase tracking-wider">
                              {agent.status}
                            </div>
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {agent.task}
                        </p>
                        <div className="mt-4 h-1 w-full bg-muted overflow-hidden rounded-full">
                          <div
                            className={`h-full ${agent.status === "Completed" ? "bg-orange-500 w-full" : "bg-orange-500 w-2/3 animate-pulse"}`}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* --- Coverage Section --- */}
      <section className="border-y-0 bg-orange-500 text-white overflow-hidden">
        <div className="container w-full max-w-7xl mx-auto flex flex-col md:flex-row border-x border-orange-400/30 px-4 sm:px-8">
          {/* Left Side: Copy & CTA */}
          <div className="w-full md:w-[35%] flex flex-col items-start text-left py-12 md:py-16 pr-12 md:pr-16 pl-0 border-b md:border-b-0 md:border-r border-orange-400/30 justify-center">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium tracking-tight leading-tight mb-8 text-white">
              Covering every dimension of the software development lifecycle.
            </h2>
            <Link
              href="/platform"
              className="inline-flex items-center justify-center px-6 py-3 rounded bg-white text-orange-600 font-semibold text-sm hover:bg-white/90 transition-colors shadow-sm"
            >
              Explore platform
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          {/* Right Side: Grid of 8 Items (Animated) */}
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
                  .map((item, idx) => {
                    const textColors = [
                      "text-orange-500", // Orange text
                    ];

                    // With 12 unique colors, we can just assign them directly
                    const colorClass = textColors[idx % textColors.length];
                    return (
                      <div
                        key={idx}
                        className="aspect-[4/3] sm:aspect-square flex items-center justify-center p-4 rounded-xl bg-white dark:bg-zinc-900 shadow-sm hover:shadow-md hover:-translate-y-1 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all group cursor-pointer"
                      >
                        <span
                          className={`font-bold text-sm sm:text-base text-center transition-all group-hover:scale-105 ${colorClass}`}
                        >
                          {item}
                        </span>
                      </div>
                    );
                  })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* --- Bento Grid Section --- */}
      <section className="py-24 px-4 bg-background">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything you need to build faster
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our suite of tools is designed to seamlessly integrate into your
              workflow, providing intelligent assistance at every step.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[220px]">
            {/* Top Left - Autopilot (Tall) */}
            <Link
              href="/products/autopilot"
              className="md:col-span-1 md:row-span-2 rounded-2xl border border-border/50 bg-card p-6 flex flex-col shadow-sm hover:shadow-md transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Bot className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold mb-2">AI Autopilot</h3>
              <p className="text-muted-foreground text-sm flex-1">
                Your autonomous coding assistant. It writes, refactors, and
                tests code instantly, understanding your entire codebase
                context.
              </p>
            </Link>

            {/* Top Center - Intelligence Hub (Wide) */}
            <Link
              href="/products/intelligence-hub"
              className="md:col-span-2 md:row-span-1 rounded-2xl border border-border/50 bg-card p-6 flex flex-col shadow-sm hover:shadow-md transition-all group justify-center items-center text-center"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold mb-2">Intelligence Hub</h3>
              <p className="text-muted-foreground text-sm max-w-sm">
                A centralized knowledge graph connecting your docs, Jira, and
                codebase into a single source of truth.
              </p>
            </Link>

            {/* Top Right - VS Code (Tall) */}
            <Link
              href="/products/vs-code"
              className="md:col-span-1 md:row-span-2 rounded-2xl border border-border/50 bg-card p-6 flex flex-col shadow-sm hover:shadow-md transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold mb-2">VS Code</h3>
              <p className="text-sm text-muted-foreground">
                Bring the power of Walnut AI directly into your IDE. Code faster
                without breaking your flow.
              </p>
            </Link>

            {/* CENTER - THE BRAIN */}
            <div className="md:col-span-2 md:row-span-1 rounded-2xl bg-gradient-to-br from-orange-500/10 to-transparent border border-orange-500/20 flex items-center justify-center p-8 group overflow-hidden shadow-sm hover:shadow-md hover:border-orange-500/30 hover:-translate-y-0.5 transition-all duration-300">
              <Brain className="w-24 h-24 text-orange-500 -rotate-12 group-hover:rotate-0 group-hover:scale-110 transition-all duration-700 drop-shadow-[0_0_15px_rgba(249,115,22,0.5)]" />
            </div>

            {/* Bottom Left - Jira (Wide) */}
            <Link
              href="/products/jira"
              className="md:col-span-2 md:row-span-1 rounded-2xl border border-border/50 bg-card p-6 flex items-center gap-6 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-blue-600/10 text-blue-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Kanban className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">Jira Integration</h3>
                <p className="text-sm text-muted-foreground">
                  Automatically sync tickets, track progress, and generate PR
                  descriptions from Jira issues.
                </p>
              </div>
            </Link>

            {/* Bottom Right - Azure (Wide) */}
            <Link
              href="/products/azure"
              className="md:col-span-2 md:row-span-1 rounded-2xl border border-border/50 bg-card p-6 flex items-center gap-6 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-sky-500/10 text-sky-500 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Cloud className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1">Azure Deployments</h3>
                <p className="text-sm text-muted-foreground">
                  Seamlessly orchestrate deployments and manage infrastructure
                  directly within your Azure environment.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
