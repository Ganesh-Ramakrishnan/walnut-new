"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Code,
  Terminal,
  MessageSquareCode,
  GitPullRequest,
  CheckCircle2,
  ListTodo,
  Bot,
  BrainCircuit,
  Settings2,
  FileCode2,
  SearchCode,
  RefreshCcw,
  ArrowRight,
  ExternalLink,
  Zap,
  Flame,
  Workflow,
  Search,
  Sparkles,
  ShieldCheck,
  Cpu,
  Layers,
  FileCode,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

const extensionPillars = [
  {
    step: "01",
    title: "Ask Mode: Grounded Repository Q&A",
    tagline: "Semantic Code Search",
    description:
      "Ask anything about your codebase-architecture boundaries, auth flows, module dependencies. Answers are grounded in real AST code analysis, never generic AI hallucinations.",
    icon: MessageSquareCode,
    badge: "AST Code Search",
    stats: "Grounded in your actual repo",
  },
  {
    step: "02",
    title: "Plan Mode: Spec & Impact Strategy",
    tagline: "Pre-execution Review",
    description:
      "Generates an actionable step-by-step implementation plan detailing every file to create or modify. You approve the blueprint before a single line of code is touched.",
    icon: ListTodo,
    badge: "Human Approval",
    stats: "Zero unreviewed edits",
  },
  {
    step: "03",
    title: "Agent Mode: Autonomous Sub-Agents",
    tagline: "Parallel Task Execution",
    description:
      "Spawns specialized background sub-agents: Explore maps code graphs, Plan designs architecture, Bash runs tests and builds, while General-Purpose handles docs.",
    icon: BrainCircuit,
    badge: "Sub-Agent Fleet",
    stats: "Concurrent background workers",
  },
  {
    step: "04",
    title: "Persistent Live Editor Context",
    tagline: "Zero Context Drift",
    description:
      "Selected text, active tab, recent diffs, and workspace files are automatically supplied as context. WalnutAI always knows exactly what you’re working on.",
    icon: Settings2,
    badge: "Deep Context",
    stats: "Sub-second contextual reasoning",
  },
  {
    step: "05",
    title: "Integrated Terminal & Bash Tooling",
    tagline: "Native Shell Execution",
    description:
      "Executes tests, installs packages, runs lint checks, and verifies compiler outputs right inside VS Code without requiring manual developer copy-pasting.",
    icon: Terminal,
    badge: "CLI & Bash",
    stats: "Automated test runs",
  },
  {
    step: "06",
    title: "Seamless Git & Diff Staging",
    tagline: "Native Source Control",
    description:
      "Review generated code changes with native VS Code inline diffs. Accept or revert changes with one click, create branches, and push pull requests without leaving the editor.",
    icon: GitPullRequest,
    badge: "Inline Diffs",
    stats: "Standard Git staging",
  },
];

const lifecycleSteps = [
  {
    num: "1",
    phase: "Query",
    title: "Ask & Explore",
    desc: "Ask questions or select code blocks. Semantic search scans your repository without indexing latency.",
    icon: SearchCode,
  },
  {
    num: "2",
    phase: "Design",
    title: "Architectural Plan",
    desc: "AI builds a structured plan with file changes, dependencies, and test strategies for your sign-off.",
    icon: ListTodo,
  },
  {
    num: "3",
    phase: "Execute",
    title: "Sub-Agent Fleet",
    desc: "Autonomous agents write code, update interfaces, and generate tests in parallel background threads.",
    icon: BrainCircuit,
  },
  {
    num: "4",
    phase: "Verify",
    title: "Run Tests & Lints",
    desc: "Executes test commands via integrated terminal, fixing any syntax or compiler warnings automatically.",
    icon: ShieldCheck,
  },
  {
    num: "5",
    phase: "Deliver",
    title: "Inline Diff Review",
    desc: "Inspect diffs in VS Code's native source control view, commit to branch, or open draft PRs.",
    icon: GitPullRequest,
  },
];

const extensionCapabilities = [
  {
    title: "Multi-Language & Framework Agnostic",
    desc: "Full support for TypeScript, JavaScript, Python, Go, Rust, Java, C#, PHP, and modern web frameworks.",
    badge: "Languages",
    icon: Code,
    color: "text-orange-500 bg-orange-500/10 border-orange-500/20",
  },
  {
    title: "Three Collaborative Interaction Modes",
    desc: "Instant switching between Ask (querying), Plan (architecting), and Agent (autonomous multi-file execution).",
    badge: "Modes",
    icon: Layers,
    color: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  },
  {
    title: "Specialized Sub-Agent Fleet",
    desc: "Dedicated Explore, Plan, Bash, and General-Purpose sub-agents operating concurrently in background processes.",
    badge: "Agents",
    icon: BrainCircuit,
    color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    title: "Native Inline Diff Viewer",
    desc: "Inspect before and after code side-by-side using VS Code's built-in diff interface with single-click accept.",
    badge: "Editor",
    icon: FileCode2,
    color: "text-purple-500 bg-purple-500/10 border-purple-500/20",
  },
  {
    title: "Integrated Test & Linter Execution",
    desc: "Runs Jest, Vitest, PyTest, ESLint, and cargo check directly in your workspace terminal.",
    badge: "Verification",
    icon: Terminal,
    color: "text-amber-500 bg-amber-500/10 border-amber-500/20",
  },
  {
    title: "Enterprise Workspace Privacy",
    desc: "Code snippets and local files remain private and encrypted. Your intellectual property is never trained on.",
    badge: "Security",
    icon: ShieldCheck,
    color: "text-rose-500 bg-rose-500/10 border-rose-500/20",
  },
];

const ideEcosystem = [
  { name: "Visual Studio Code", badge: "Marketplace Extension" },
  { name: "Cursor & VSCodium", badge: "Full OpenVSX Support" },
  { name: "Remote SSH & WSL", badge: "Headless & Containers" },
  { name: "GitHub Codespaces", badge: "Cloud Development" },
];

const faqs = [
  {
    id: "item-1",
    question: "What is an AI coding assistant for VS Code?",
    answer:
      "An AI coding assistant for VS Code is an extension that brings autonomous AI capabilities directly into your editor-allowing you to query your codebase, plan implementations, and execute multi-file changes without switching to an external browser tab.",
  },
  {
    id: "item-2",
    question: "How is WalnutAI different from GitHub Copilot?",
    answer:
      "While tools like Copilot focus primarily on single-line or block-level autocomplete, WalnutAI acts as a full-fledged autonomous agent. It can read requirements, architect multi-file implementation plans, execute shell commands, run tests, and manage diffs directly inside VS Code.",
  },
  {
    id: "item-3",
    question: "Does the extension work with any programming language?",
    answer:
      "Yes, WalnutAI is language-agnostic. It parses, reasons over, and modifies code across TypeScript, JavaScript, Python, Go, Rust, Java, C#, C++, and all modern frameworks supported by VS Code.",
  },
  {
    id: "item-4",
    question: "Can Agent Mode modify my code directly?",
    answer:
      "Agent mode generates file diffs and edits directly in your workspace, but you retain complete control. All modifications appear in VS Code's native Source Control view for human inspection and approval before committing.",
  },
  {
    id: "item-5",
    question: "How do the three modes (Ask, Plan, Agent) differ?",
    answer:
      "Ask mode provides read-only repository answers. Plan mode produces an interactive technical design document detailing needed changes. Agent mode executes the approved plan autonomously using sub-agents to implement, test, and polish code.",
  },
  {
    id: "item-6",
    question: "Is my source code secure and private?",
    answer:
      "Yes. WalnutAI communicates over TLS with end-to-end encryption. Your proprietary source code is never cached, leaked to third parties, or used to train public foundation models.",
  },
];

const VSCodeAnimation = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 5);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <Card className="w-full max-w-3xl mx-auto bg-[#1e1e1e] border-border/50 text-left shadow-2xl backdrop-blur-xl gap-0 py-0 overflow-hidden">
      {/* VS Code Window Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#252526] border-b border-[#333333]">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
        </div>
        <div className="text-xs text-[#cccccc] font-sans flex items-center gap-2">
          <Code className="w-3.5 h-3.5 text-orange-400" />
          WalnutAI Extension - auth.ts
        </div>
        <Badge
          variant="outline"
          className="text-[10px] text-orange-400 border-orange-500/30 bg-orange-500/10"
        >
          AGENT MODE
        </Badge>
      </div>

      {/* Editor & Agent Body */}
      <div className="flex flex-col sm:flex-row h-[320px] bg-[#1e1e1e]">
        {/* Editor Code Area */}
        <div className="flex-1 p-4 font-mono text-xs sm:text-sm text-[#cccccc] border-b sm:border-b-0 sm:border-r border-[#333333] overflow-hidden flex flex-col justify-between">
          <div className="space-y-1.5 opacity-80">
            <p>
              <span className="text-[#569cd6]">import</span> {"{ NextAuth }"}{" "}
              <span className="text-[#569cd6]">from</span>{" "}
              <span className="text-[#ce9178]">'next-auth'</span>;
            </p>
            <p>
              <span className="text-[#569cd6]">import</span> Google{" "}
              <span className="text-[#569cd6]">from</span>{" "}
              <span className="text-[#ce9178]">
                'next-auth/providers/google'
              </span>
              ;
            </p>
            <p className="text-zinc-600">
              // WalnutAI Agent applying OAuth plan
            </p>
            <p>
              <span className="text-[#569cd6]">export const</span>{" "}
              {"{ handlers, auth }"} ={" "}
              <span className="text-[#dcdcaa]">NextAuth</span>({"{"}
            </p>
            <p className="pl-4">providers: [Google],</p>
            <p className="pl-4">
              callbacks: {"{ session: async ({ session, user }) => session }"}
            </p>
            <p>{"});"}</p>
          </div>
          <div className="text-[11px] text-zinc-500 flex items-center justify-between pt-2 border-t border-[#333333]">
            <span>auth.ts (TypeScript)</span>
            <span className="text-emerald-400">● Live Workspace</span>
          </div>
        </div>

        {/* AI Agent Chat Panel */}
        <div className="w-full sm:w-72 bg-[#252526] p-4 flex flex-col justify-between text-xs font-sans">
          <div>
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#333333]">
              <div className="flex items-center gap-1.5 font-bold text-white">
                <Bot className="w-3.5 h-3.5 text-orange-400" />
                WalnutAI Agent
              </div>
              <span className="text-[10px] text-zinc-400 font-mono">
                3 Sub-Agents
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="bg-[#333333] p-2 rounded text-zinc-200">
                "Configure OAuth login and session handler."
              </div>

              {step >= 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-zinc-300"
                >
                  <span className="text-orange-400 font-semibold">[Plan]</span>{" "}
                  2 files identified. Approved.
                </motion.div>
              )}

              {step >= 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-yellow-300"
                >
                  <RefreshCcw className="w-3 h-3 animate-spin" />
                  <span>Sub-agent executing diffs...</span>
                </motion.div>
              )}

              {step >= 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-emerald-400 bg-emerald-500/10 p-2 rounded border border-emerald-500/20"
                >
                  <div className="flex items-center gap-1.5 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Diff Applied!
                  </div>
                  <span className="text-[10px] text-emerald-300">
                    Unit tests passed (6/6).
                  </span>
                </motion.div>
              )}
            </div>
          </div>

          <div className="pt-2 border-t border-[#333333] text-[10px] text-zinc-500 flex items-center justify-between">
            <span>Latency: 80ms</span>
            <span className="text-orange-400">Context: Pinned</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default function VSCodeExtensionPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground overflow-hidden">
      {/* --- HERO SECTION (Viewport Fitting) --- */}
      <section className="relative min-h-[calc(100vh-4rem)] lg:min-h-[90vh] py-12 lg:py-0 px-4 sm:px-6 lg:px-8 flex items-center justify-center overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-600/15 rounded-full blur-[140px] -z-10 pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />

        <div className="container mx-auto max-w-6xl relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-14 w-full">
          {/* Left Column */}
          <div className="flex flex-col items-start text-left max-w-2xl">
            <Badge
              variant="outline"
              className="mb-5 px-3.5 py-1 text-xs font-semibold border-orange-500/30 bg-orange-500/10 text-orange-600 dark:text-orange-400"
            >
              <Code className="w-3.5 h-3.5 mr-1.5 text-orange-500" />
              VS Code Extension
            </Badge>

            <AnimatedHeading as="h1" className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-5 leading-[1.1]">
              Your AI Coding Assistant <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 drop-shadow-sm">
                Lives in VS Code Now.
              </span>
            </AnimatedHeading>

            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
              Ask, Plan, and Agent modes directly in your IDE. Query your
              codebase, plan features with human sign-off, and spawn autonomous
              sub-agents-without context switching.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 mb-6 w-full sm:w-auto">
              <Link href="https://app.walnutai.ai/signup" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600 text-white w-full sm:w-auto h-12 px-7 text-base font-semibold shadow-md shadow-orange-500/20"
                >
                  Install Extension
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/pricing" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-12 px-7 text-base font-semibold border-border hover:bg-muted"
                >
                  View Pricing
                </Button>
              </Link>
              <a
                href="https://calendly.com/ankita-d-simplify3x/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  variant="ghost"
                  className="w-full sm:w-auto h-12 px-5 text-sm font-semibold text-muted-foreground hover:text-foreground"
                >
                  Book Demo{" "}
                  <ExternalLink className="w-3.5 h-3.5 ml-1.5 opacity-70" />
                </Button>
              </a>
            </div>

            <p className="text-xs text-muted-foreground">
              Trusted by developers who stay in deep flow without leaving their
              editor
            </p>
          </div>

          {/* Right Column - Terminal / IDE Card */}
          <div className="w-full flex justify-center lg:justify-end">
            <VSCodeAnimation />
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-10 border-y border-border/40 bg-muted/10">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="text-center p-6 bg-card/60">
              <div className="text-4xl font-extrabold text-orange-500 mb-1">
                23 min
              </div>
              <CardTitle className="text-sm uppercase tracking-wider mb-1 text-foreground/80">
                Focus Lost Per Interruption
              </CardTitle>
              <CardDescription className="text-xs">
                Eliminated by bringing AI reasoning, planning, and tools
                directly to your IDE.
              </CardDescription>
            </Card>

            <Card className="text-center p-6 bg-card/60">
              <div className="text-4xl font-extrabold text-foreground mb-1">
                3 Modes
              </div>
              <CardTitle className="text-sm uppercase tracking-wider mb-1 text-foreground/80">
                Ask, Plan & Agent
              </CardTitle>
              <CardDescription className="text-xs">
                Complete coverage from quick read-only search to autonomous
                multi-file edits.
              </CardDescription>
            </Card>

            <Card className="text-center p-6 bg-card/60">
              <div className="text-4xl font-extrabold text-orange-500 mb-1">
                0
              </div>
              <CardTitle className="text-sm uppercase tracking-wider mb-1 text-foreground/80">
                Browser Tabs Needed
              </CardTitle>
              <CardDescription className="text-xs">
                Query requirements, run tests, and inspect diffs without ever
                leaving VS Code.
              </CardDescription>
            </Card>
          </div>
        </div>
      </section>

      {/* --- OVERVIEW STATEMENT --- */}
      <section className="py-16 px-4 bg-orange-500 text-center text-white relative overflow-hidden">
        {/* Subtle ambient lighting */}
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-orange-400/20 rounded-full blur-[100px] pointer-events-none -z-0" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-amber-400/20 rounded-full blur-[100px] pointer-events-none -z-0" />

        <div className="container relative z-10 mx-auto max-w-4xl px-4">
          <Badge
            variant="outline"
            className="mb-4 text-xs font-semibold text-white border-white/30 bg-white/10 backdrop-blur-sm"
          >
            <Flame className="w-3.5 h-3.5 mr-1 text-white" /> Deep Work
            Architecture
          </Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-4 text-white">
            The best AI coding assistant is the one you never have to leave your
            editor to use
          </h2>
          <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-3xl mx-auto font-medium">
            University research reveals it takes 23 minutes on average to regain
            concentration after switching windows. WalnutAI eliminates the
            browser tab tax: Jira stories, code generation, shell tooling, and
            test runners reside where you already write code.
          </p>
        </div>
      </section>

      {/* --- 6 KEY PILLARS (Bento Grid) --- */}
      <section className="py-16 px-4 border-t border-border/40 bg-muted/20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge
              variant="outline"
              className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
            >
              IDE Capabilities
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight mb-3">
              How the <span className="text-orange-500">VS Code Extension</span>{" "}
              Works
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Built for speed, accuracy, and developer autonomy directly in your
              daily workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {extensionPillars.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <Card
                  key={idx}
                  className="p-6 flex flex-col justify-between hover:border-orange-500/40 transition-all hover:shadow-md"
                >
                  <CardHeader className="p-0 gap-2 mb-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <Badge
                        variant="outline"
                        className="text-[11px] font-mono"
                      >
                        {item.badge}
                      </Badge>
                    </div>
                    <span className="text-xs font-bold text-orange-500 tracking-wider uppercase mt-1">
                      STEP {item.step} · {item.tagline}
                    </span>
                    <CardTitle className="text-lg font-bold">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-xs sm:text-sm leading-relaxed">
                      {item.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="p-0 pt-3 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{item.stats}</span>
                    <span className="text-orange-500 font-medium">Ready</span>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- DUAL SHOWCASE: Plan Review & Agent Sub-Agent Fleet --- */}
      <section className="py-16 px-4 border-t border-border/40">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Showcase 1: Plan Mode Review */}
          <Card className="p-6 sm:p-8 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 mb-4">
                <ListTodo className="w-5 h-5" />
              </div>
              <Badge
                variant="outline"
                className="mb-2 text-xs text-orange-500 border-orange-500/20"
              >
                Architectural Blueprint
              </Badge>
              <CardTitle className="text-2xl font-bold mb-3">
                Plan Complex Features Before Touching Code
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed mb-4">
                Plan Mode generates an exact, human-readable implementation
                proposal before running. You verify file touch-points,
                dependencies, and test strategies upfront.
              </CardDescription>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Maps touched directories and prevents accidental regressions
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  One-click "Approve Plan" to start agent execution
                </div>
              </div>
            </div>

            <div className="bg-zinc-950 rounded-xl p-4 border border-zinc-800 font-mono text-xs text-zinc-300">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-800 text-zinc-500 text-[11px]">
                <span>plan_oauth_migration.md</span>
                <Badge variant="secondary" className="text-[10px] py-0">
                  Plan Mode
                </Badge>
              </div>
              <div className="space-y-1 text-zinc-400 overflow-x-auto">
                <p className="text-orange-400 font-semibold">
                  ## Implementation Strategy
                </p>
                <p>
                  1. [Edit]{" "}
                  <span className="text-emerald-300">src/auth/provider.ts</span>{" "}
                  - Add Google OAuth config
                </p>
                <p>
                  2. [Create]{" "}
                  <span className="text-emerald-300">src/auth/session.ts</span>{" "}
                  - Validate JWT token expiration
                </p>
                <p>
                  3. [Test]{" "}
                  <span className="text-emerald-300">tests/auth.test.ts</span> -
                  4 integration test cases
                </p>
                <p className="text-zinc-500 pt-1">
                  // Awaiting Developer Approval
                </p>
                <p className="text-emerald-400 font-bold">
                  [ Approve & Spawn Agents ]
                </p>
              </div>
            </div>
          </Card>

          {/* Showcase 2: Sub-Agent Concurrency */}
          <Card className="p-6 sm:p-8 grid md:grid-cols-2 gap-8 items-center">
            <div className="order-last md:order-first bg-zinc-950 rounded-xl p-4 border border-zinc-800">
              <div className="flex items-start gap-3 mb-3">
                <BrainCircuit className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-white">
                    Sub-Agent Orchestrator
                  </div>
                  <p className="text-xs text-zinc-400 font-mono">
                    Parallel background workers active
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-zinc-800 space-y-2 text-xs text-zinc-300">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-blue-400">
                    <Search className="w-3.5 h-3.5" /> Explore Agent:
                  </span>
                  <span className="text-zinc-400">
                    Indexed 182 files (AST mapped)
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-yellow-400">
                    <FileCode className="w-3.5 h-3.5" /> Code Agent:
                  </span>
                  <span className="text-zinc-400">
                    Applied diffs to 2 files
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <Terminal className="w-3.5 h-3.5" /> Bash Agent:
                  </span>
                  <span className="text-emerald-300">
                    npm test &rarr; 6/6 passed
                  </span>
                </div>
              </div>
            </div>

            <div>
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-4">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <Badge
                variant="outline"
                className="mb-2 text-xs text-emerald-500 border-emerald-500/20"
              >
                Fleet Execution
              </Badge>
              <CardTitle className="text-2xl font-bold mb-3">
                Autonomous Sub-Agents Work in Parallel
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed mb-4">
                Instead of a single monolithic model getting overwhelmed,
                WalnutAI spawns specialized sub-agents running concurrently in
                background threads.
              </CardDescription>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Explore, Code, Bash, and General agents work simultaneously
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Zero blocking-your editor remains responsive and fast
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* --- LIFECYCLE PIPELINE (5 Phases) --- */}
      <section className="py-20 sm:py-28 px-4 border-t border-border/40 bg-gradient-to-b from-muted/30 via-background to-muted/10 relative overflow-hidden">
        {/* Subtle ambient lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-orange-500/[0.04] rounded-full blur-[140px] pointer-events-none -z-0" />

        <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge
              variant="outline"
              className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
            >
              <Workflow className="w-3.5 h-3.5 mr-1" /> End-to-End Workflow
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              From Thought to Staged Diff in{" "}
              <span className="text-orange-500">5 Steps</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              A transparent, developer-governed workflow operating directly
              inside your editor.
            </p>
          </div>

          {/* Connected Process Flow */}
          <div className="relative">
            {/* Desktop Horizontal Connecting Track */}
            <div className="hidden lg:block absolute top-[25px] left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-orange-500/20 via-orange-500/50 to-orange-500/20 -z-0" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
              {lifecycleSteps.map((step, idx) => {
                const StepIcon = step.icon;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center text-center group"
                  >
                    {/* Stepper Node */}
                    <div className="relative mb-5 flex items-center justify-center">
                      <div className="w-[52px] h-[52px] rounded-2xl bg-background border-2 border-orange-500/30 group-hover:border-orange-500 shadow-md group-hover:shadow-orange-500/20 transition-all duration-300 flex items-center justify-center text-orange-500 group-hover:scale-110">
                        <StepIcon className="w-6 h-6" />
                      </div>
                      <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-orange-500 text-white font-mono text-[11px] font-bold flex items-center justify-center shadow-sm">
                        {step.num}
                      </span>
                    </div>

                    {/* Step Card */}
                    <Card className="w-full h-full p-5 bg-transparent/80 backdrop-blur-sm border-border/60 group-hover:border-orange-500/30 transition-all duration-300 group-hover:shadow-lg flex flex-col justify-between text-left">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-orange-500 font-bold block mb-1">
                          Step {step.num} · {step.phase}
                        </span>
                        <CardTitle className="text-base font-bold mb-2 text-foreground group-hover:text-orange-500 transition-colors">
                          {step.title}
                        </CardTitle>
                        <CardDescription className="text-xs leading-relaxed text-muted-foreground">
                          {step.desc}
                        </CardDescription>
                      </div>

                      <div className="pt-3 mt-4 border-t border-border/40 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                        <span>Phase 0{step.num}/05</span>
                        <span className="text-emerald-500 font-semibold flex items-center gap-1">
                          ● IDE Native
                        </span>
                      </div>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* --- CAPABILITIES GRID --- */}
      <section className="py-20 sm:py-24 px-4 border-t border-border/40 bg-gradient-to-b from-orange-500/[0.03] via-background to-muted/20 relative overflow-hidden">
        {/* Subtle ambient lighting */}
        <div className="absolute top-1/3 left-10 w-96 h-96 bg-orange-500/[0.05] rounded-full blur-[140px] pointer-events-none -z-0" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/[0.04] rounded-full blur-[130px] pointer-events-none -z-0" />

        <div className="container relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge
              variant="outline"
              className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
            >
              Developer Velocity
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              Extension <span className="text-orange-500">Capabilities</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Everything required for autonomous, high-velocity software
              engineering right inside your IDE.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {extensionCapabilities.map((cap, idx) => {
              const IconComp = cap.icon;
              return (
                <Card
                  key={idx}
                  className="p-6 bg-transparent/80 backdrop-blur-sm border-border/60 hover:border-orange-500/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
                >
                  <CardHeader className="p-0 gap-3 mb-3">
                    <div className="flex items-center justify-between">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-110 ${cap.color}`}
                      >
                        <IconComp className="w-5 h-5" />
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-[11px] font-medium tracking-wide uppercase px-2.5 py-0.5"
                      >
                        {cap.badge}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg font-bold text-foreground group-hover:text-orange-500 transition-colors">
                      {cap.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                      {cap.desc}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* --- SUPPORTED IDE ECOSYSTEM --- */}
      <section className="py-12 border-t border-border/40 bg-muted/10">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold">Supported IDE Environments</h3>
              <p className="text-xs text-muted-foreground">
                Install directly from the Visual Studio Marketplace or OpenVSX.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto">
              {ideEcosystem.map((ide, idx) => (
                <Card
                  key={idx}
                  className="p-3 text-center min-w-[130px] bg-card/60"
                >
                  <p className="font-semibold text-xs text-foreground">
                    {ide.name}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {ide.badge}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-20 px-4 border-t border-border/40 text-center bg-muted/20">
        <div className="container mx-auto max-w-3xl px-4">
          <Badge
            variant="outline"
            className="mb-4 text-xs font-semibold border-orange-500/20 text-orange-500"
          >
            <Zap className="w-3.5 h-3.5 mr-1" /> Ready to Supercharge Your IDE?
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Ready to Ship With Confidence?
          </h2>
          <p className="text-base text-muted-foreground mb-8 max-w-xl mx-auto">
            Connect requirements, code, testing, and deployment into one
            intelligent development workflow.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link href="https://app.walnutai.ai/signup" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="bg-orange-500 hover:bg-orange-600 text-white w-full sm:w-auto h-12 px-8 font-semibold"
              >
                Install Extension
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/pricing" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-12 px-8 font-semibold"
              >
                View Pricing
              </Button>
            </Link>
            <a
              href="https://calendly.com/ankita-d-simplify3x/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                variant="ghost"
                className="w-full sm:w-auto h-12 px-6 font-semibold text-muted-foreground hover:text-foreground"
              >
                Book a Demo
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* --- SHADCN ACCORDION FAQ SECTION --- */}
      <section className="py-20 px-4 border-t border-border/40">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <Badge
              variant="outline"
              className="mb-2 text-xs font-semibold border-orange-500/20 text-orange-500"
            >
              FAQ
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-muted-foreground">
              Everything you need to know about using WalnutAI directly inside
              VS Code.
            </p>
          </div>

          <Accordion className="w-full border rounded-xl p-2 bg-card">
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id} className="px-4">
                <AccordionTrigger className="text-left text-sm sm:text-base font-semibold py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
