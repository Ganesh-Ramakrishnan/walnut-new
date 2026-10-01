"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  ChevronDown,
  ArrowRight,
  GitPullRequest,
  Activity,
  Code2,
  RefreshCcw,
  LayoutGrid,
  Terminal,
  CheckCircle,
  Clock,
  Zap,
  GitBranch,
  Play,
  Check,
  Server,
  FileCode,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";



const TerminalAnimation = () => {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 5);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-3xl mx-auto mt-16 rounded-2xl overflow-hidden border border-border/50 bg-black/95 shadow-[0_0_50px_rgba(249,115,22,0.15)] relative z-10 text-left backdrop-blur-xl">
      <div className="flex items-center px-4 py-3 bg-white/5 border-b border-white/10">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="mx-auto text-xs text-zinc-400 font-mono flex items-center gap-2">
          <Terminal className="w-3 h-3" />
          agent-terminal
        </div>
      </div>
      <div className="p-6 md:p-8 font-mono text-sm sm:text-base h-[280px] flex flex-col gap-4 text-zinc-300">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <span className="text-orange-500 font-bold">~</span> $ walnutai run
          JIRA-402
        </motion.div>
        {step >= 1 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <Activity className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-blue-400">[Analysis]</span> Exploring
              codebase patterns for "Add user authentication endpoints"...
            </span>
          </motion.div>
        )}
        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <FileCode className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-yellow-400">[Writing]</span> Generating auth
              controllers, middleware, and route definitions...
            </span>
          </motion.div>
        )}
        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <ShieldCheck className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
            <span>
              <span className="text-purple-400">[Testing]</span> Running unit
              tests on newly generated endpoints... 12/12 passed.
            </span>
          </motion.div>
        )}
        {step >= 4 && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 text-emerald-400"
          >
            <GitPullRequest className="w-5 h-5 shrink-0 mt-0.5" />
            <span>
              <strong>Success!</strong> Pull Request #142 created. Ready for
              review.
            </span>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default function AutopilotPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Glowing Background Orbs */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/20 rounded-full blur-[120px] -z-10 opacity-50 dark:opacity-30" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] -z-10" />

        <div className="container mx-auto max-w-7xl relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left Column - Text & CTA */}
          <div className="flex-1 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-sm font-semibold text-orange-600 dark:text-orange-400 mb-8 backdrop-blur-sm shadow-[0_0_15px_rgba(249,115,22,0.1)]"
            >
              <Bot className="w-4 h-4" />
              Meet Your Cloud Agent
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-8 leading-[1.1]"
            >
              Assign a Story. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-amber-500 drop-shadow-sm">
                Wake Up to a PR.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl leading-relaxed"
            >
              WalnutAI’s Cloud Agent reads your stories, understands your
              codebase, writes the code, runs tests, and opens a pull
              request—autonomously.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <Button
                size="lg"
                className="bg-orange-500 hover:bg-orange-600 text-white w-full sm:w-auto h-14 px-10 text-lg font-bold shadow-lg shadow-orange-500/25 transition-all hover:scale-105"
              >
                Start Free Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-14 px-10 text-lg font-semibold border-border hover:bg-muted transition-all"
              >
                View Pricing
              </Button>
            </motion.div>
          </div>

          {/* Right Column - Terminal */}
          <div className="flex-1 w-full lg:w-auto">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="w-full"
            >
              <TerminalAnimation />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-12 relative z-10">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col items-center text-center">
              <h3 className="text-4xl font-bold tracking-tight mb-2">80%</h3>
              <p className="text-sm text-muted-foreground">
                Of sprint work can be automated as predictable development
                tasks.
              </p>
            </div>
            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col items-center text-center">
              <h3 className="text-4xl font-bold tracking-tight mb-2">10X</h3>
              <p className="text-sm text-muted-foreground">
                Faster from story assignment to pull request creation.
              </p>
            </div>
            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col items-center text-center">
              <h3 className="text-4xl font-bold tracking-tight mb-2">3X</h3>
              <p className="text-sm text-muted-foreground">
                More stories shipped per sprint without adding headcount.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES SHOWCASE --- */}
      <section className="py-16 md:py-24 border-y bg-muted/20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
              Ship More Without Burning Out Your Team
            </h2>
            <p className="text-lg text-muted-foreground">
              WalnutAI handles repetitive development work—from CRUD operations
              and API endpoints to forms and configuration updates—so engineers
              can focus on architecture.
            </p>
          </div>

          <div className="space-y-8 md:space-y-12">
            {/* Feature 1 */}
            <div className="grid md:grid-cols-2 gap-8 items-center rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden">
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10 mb-4">
                  <Code2 className="h-5 w-5 text-orange-500" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-3">
                  Builds Features End-to-End
                </h3>
                <p className="text-muted-foreground">
                  It creates and updates files, follows your project's
                  conventions, writes and runs unit tests, and completes the
                  entire implementation before committing.
                </p>
              </div>
              <div className="bg-zinc-950 p-6 h-full flex flex-col justify-center border-l border-border/50">
                <div className="rounded-md bg-zinc-900 border border-zinc-800 p-4 font-mono text-sm text-zinc-400 space-y-2">
                  <div className="flex items-center gap-2 text-zinc-500 mb-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                  </div>
                  <p>
                    <span className="text-blue-400">import</span>{" "}
                    {"{ useState }"} <span className="text-blue-400">from</span>{" "}
                    'react';
                  </p>
                  <p>
                    <span className="text-blue-400">export function</span>{" "}
                    <span className="text-yellow-200">AuthForm</span>() {"{"}
                  </p>
                  <p className="pl-4 text-zinc-500">
                    // Auto-generated by WalnutAI
                  </p>
                  <p className="pl-4">
                    <span className="text-blue-400">const</span> [email,
                    setEmail] ={" "}
                    <span className="text-yellow-200">useState</span>('');
                  </p>
                  <p>{"}"}</p>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="grid md:grid-cols-2 gap-8 items-center rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden">
              <div className="order-last md:order-first bg-zinc-50/50 dark:bg-zinc-900/50 p-6 md:p-10 h-full flex flex-col justify-center border-r border-border/50">
                <div className="rounded-lg border bg-white dark:bg-zinc-950 p-5 shadow-sm">
                  <div className="flex items-start gap-4">
                    <GitPullRequest className="w-5 h-5 text-emerald-500 mt-1" />
                    <div className="space-y-1">
                      <p className="font-semibold leading-none">
                        Feat: Add user auth endpoints
                      </p>
                      <p className="text-sm text-muted-foreground">
                        #142 opened 2 minutes ago by walnut-bot
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t pt-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      Checks passed
                    </div>
                    <Button size="sm" variant="secondary" className="h-8">
                      View PR
                    </Button>
                  </div>
                </div>
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10 mb-4">
                  <GitPullRequest className="h-5 w-5 text-emerald-500" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight mb-3">
                  Opens Pull Requests Automatically
                </h3>
                <p className="text-muted-foreground">
                  WalnutAI creates a feature branch, pushes the code, and opens
                  a draft PR directly on GitHub, GitLab, Bitbucket, or Azure
                  DevOps with a beautiful summary.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- BENTO GRID OF REMAINING FEATURES --- */}
      <section className="py-16 md:py-24 bg-orange-500">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 rounded-xl border bg-card text-card-foreground shadow-sm p-6 md:p-8 flex flex-col">
              <LayoutGrid className="w-6 h-6 mb-4 text-orange-500" />
              <h3 className="text-xl font-bold tracking-tight mb-2">
                Run Multiple Agents in Parallel
              </h3>
              <p className="text-muted-foreground">
                Assign stories to multiple agents and let them work
                simultaneously across your sprint. Multiply your output
                effortlessly without bottlenecks.
              </p>
            </div>

            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 md:p-8 flex flex-col">
              <Bot className="w-6 h-6 mb-4 text-blue-500" />
              <h3 className="text-xl font-bold tracking-tight mb-2">
                Understands Your Codebase
              </h3>
              <p className="text-sm text-muted-foreground">
                The agent explores your repository and writes code that
                perfectly fits your architecture.
              </p>
            </div>

            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 md:p-8 flex flex-col">
              <Activity className="w-6 h-6 mb-4 text-emerald-500" />
              <h3 className="text-xl font-bold tracking-tight mb-2">
                Watch Work in Real Time
              </h3>
              <p className="text-sm text-muted-foreground">
                See tool calls, file changes, and progress live in the
                dashboard.
              </p>
            </div>

            <div className="md:col-span-2 rounded-xl border bg-card text-card-foreground shadow-sm p-6 md:p-8 flex flex-col">
              <RefreshCcw className="w-6 h-6 mb-4 text-amber-500" />
              <h3 className="text-xl font-bold tracking-tight mb-2">
                Handles Review Feedback
              </h3>
              <p className="text-muted-foreground">
                Reviewer comments trigger automatic fixes. The agent reads the
                feedback, edits the code, and pushes new commits to the same
                branch automatically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="border-y bg-muted/40 py-24">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Ship Faster With WalnutAI
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Connect requirements, code, testing, and deployment in one
            intelligent development workflow.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto h-12 px-8">
              Start Free Trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto h-12 px-8"
            >
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-24">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about the Autopilot Cloud Agent.
            </p>
          </div>

          <div className="mx-auto mt-8 w-full max-w-2xl">
            <div className="flex flex-col gap-6">
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  What is an AI code generation agent?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  An AI code generation agent autonomously turns software
                  requirements into working code. It explores the codebase,
                  implements the feature, runs tests, and delivers the changes
                  through a pull request.
                </p>
              </div>
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  Does the agent write tests automatically?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  Yes! Our agent analyzes the code it writes and automatically
                  generates the corresponding unit and integration tests to
                  ensure code quality and prevent regressions before creating
                  the pull request.
                </p>
              </div>
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  Can it understand our custom architecture?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  Absolutely. Before writing any code, the agent performs a deep
                  analysis of your repository to understand your unique design
                  patterns, directory structures, and coding conventions,
                  ensuring the generated code fits seamlessly.
                </p>
              </div>
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  What integrations do you support?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  We integrate directly with GitHub, GitLab, Bitbucket, and
                  Azure DevOps for version control. We also connect with Jira,
                  Linear, and Asana for reading user stories and updating task
                  statuses automatically.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
