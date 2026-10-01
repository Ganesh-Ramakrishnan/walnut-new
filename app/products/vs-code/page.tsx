"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";



const VSCodeAnimation = () => {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s + 1) % 5);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full max-w-3xl mx-auto mt-16 rounded-2xl overflow-hidden border border-border/50 bg-[#1e1e1e] shadow-[0_0_50px_rgba(249,115,22,0.15)] relative z-10 text-left">
      {/* VS Code Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-[#3c3c3c]">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
        </div>
        <div className="text-xs text-[#cccccc] font-sans">
          WalnutAI Extension - Visual Studio Code
        </div>
        <div className="w-10"></div>
      </div>

      {/* VS Code Body */}
      <div className="flex h-[320px]">
        {/* Sidebar */}
        <div className="w-12 bg-[#333333] border-r border-[#3c3c3c] flex flex-col items-center py-4 gap-6 text-[#858585]">
          <FileCode2 className="w-6 h-6 text-white" />
          <SearchCode className="w-6 h-6" />
          <GitPullRequest className="w-6 h-6" />
          <Bot className="w-6 h-6 text-orange-500" />
        </div>

        {/* Editor Area */}
        <div className="flex-1 flex flex-col">
          {/* Tabs */}
          <div className="flex bg-[#252526] text-xs text-[#969696] font-sans">
            <div className="px-4 py-2 bg-[#1e1e1e] text-white border-t border-orange-500">
              auth.ts
            </div>
            <div className="px-4 py-2 border-r border-[#3c3c3c]">utils.ts</div>
          </div>

          {/* Code Content */}
          <div className="flex-1 p-6 font-mono text-sm flex gap-6 text-[#cccccc] overflow-hidden">
            <div className="flex-1 space-y-2 opacity-50">
              <p>
                <span className="text-[#569cd6]">import</span> {"{ NextAuth }"}{" "}
                <span className="text-[#569cd6]">from</span>{" "}
                <span className="text-[#ce9178]">'next-auth'</span>;
              </p>
              <p className="mt-4">
                <span className="text-[#569cd6]">export const</span>{" "}
                {"{ handlers, auth }"} ={" "}
                <span className="text-[#dcdcaa]">NextAuth</span>({"{"}
              </p>
              <p className="pl-4">providers: [],</p>
              <p>{"});"}</p>
            </div>

            {/* Chat Panel */}
            <div className="w-64 bg-[#252526] border border-[#3c3c3c] rounded-lg p-4 flex flex-col">
              <div className="text-xs font-bold text-white mb-4 flex items-center gap-2">
                <Bot className="w-4 h-4 text-orange-400" />
                WalnutAI
              </div>

              <div className="flex-1 flex flex-col gap-3 text-xs">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="bg-[#3c3c3c] p-2 rounded text-white self-end">
                    Add OAuth login logic here.
                  </div>
                </motion.div>

                {step >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="text-orange-400 font-semibold mb-1">
                      Plan Mode
                    </div>
                    <div className="bg-[#1e1e1e] border border-[#3c3c3c] p-2 rounded text-[#cccccc]">
                      I will update{" "}
                      <code className="text-[#ce9178]">auth.ts</code> to
                      configure Google and GitHub OAuth providers. <br />
                      <br />
                      <span className="text-emerald-400 cursor-pointer border border-emerald-400/30 bg-emerald-400/10 px-2 py-1 rounded inline-block mt-2">
                        Approve Plan
                      </span>
                    </div>
                  </motion.div>
                )}

                {step >= 2 && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="text-amber-400 font-semibold mt-2 mb-1">
                      Agent Mode
                    </div>
                    <div className="flex items-center gap-2 text-[#cccccc]">
                      <RefreshCcw className="w-3 h-3 animate-spin" /> Executing
                      changes...
                    </div>
                  </motion.div>
                )}

                {step >= 3 && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="flex items-center gap-2 text-emerald-400 mt-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Done! Diff applied.
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function VSCodeExtensionPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Glowing Background Orbs */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-600/20 rounded-full blur-[120px] -z-10 opacity-50 dark:opacity-30" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[100px] -z-10" />

        <div className="container mx-auto max-w-7xl relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left Column - Text & CTA */}
          <div className="flex-1 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-sm font-semibold text-orange-600 dark:text-orange-400 mb-8 backdrop-blur-sm shadow-[0_0_15px_rgba(249,115,22,0.1)]"
            >
              <Code className="w-4 h-4" />
              VS Code Extension
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-8 leading-[1.1]"
            >
              Your AI Coding Assistant <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 drop-shadow-sm">
                Lives in VS Code Now.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl leading-relaxed"
            >
              Ask, Plan, and Agent modes directly in VS Code. Query your
              codebase, plan features with AI approval, and spawn autonomous
              sub-agents — without leaving your IDE.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <Link
                href="https://app.walnutai.ai/signup"
                passHref
                legacyBehavior
              >
                <Button
                  size="lg"
                  className="bg-orange-600 hover:bg-orange-700 text-white w-full sm:w-auto h-14 px-10 text-lg font-bold shadow-lg shadow-orange-500/25 transition-all hover:scale-105"
                >
                  Start Free Trial
                </Button>
              </Link>
              <Link
                href="https://www.walnutai.ai/pricing"
                passHref
                legacyBehavior
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-14 px-10 text-lg font-semibold border-border hover:bg-muted transition-all"
                >
                  View Pricing
                </Button>
              </Link>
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
              <VSCodeAnimation />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="py-12 relative z-10">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-sm font-semibold text-muted-foreground tracking-widest uppercase">
              Trusted by developers who stay in flow
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col items-center text-center hover:border-orange-500/50 transition-colors">
              <h3 className="text-4xl font-bold tracking-tight mb-2 text-orange-500">
                23 min
              </h3>
              <p className="text-sm font-medium">
                Lost to every context switch out of your IDE — eliminated
                completely
              </p>
            </div>
            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col items-center text-center hover:border-orange-500/50 transition-colors">
              <h3 className="text-4xl font-bold tracking-tight mb-2 text-orange-500">
                3 modes
              </h3>
              <p className="text-sm font-medium">
                Ask, Plan, and Agent — covering every developer interaction from
                query to autonomous execution
              </p>
            </div>
            <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col items-center text-center hover:border-orange-500/50 transition-colors">
              <h3 className="text-4xl font-bold tracking-tight mb-2 text-orange-500">
                0
              </h3>
              <p className="text-sm font-medium">
                Browser tabs needed to query requirements, gap analysis, or test
                data
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS / FEATURES --- */}
      <section className="py-16 md:py-24 border-y bg-muted/20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              The best AI coding assistant is the one you never have to leave
              your editor to use
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Research from UC Irvine found it takes an average of 23 minutes to
              fully regain focus after an interruption. For developers, every
              switch to a browser tab — whether to check Jira, query an AI chat
              tool, or look up a test case — is a 23-minute tax on deep work.
              WalnutAI's VS Code extension eliminates the switch entirely.
              Everything you need is where you already are.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Feature 1 */}
            <div className="group relative rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:border-orange-500/30 overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <MessageSquareCode className="w-32 h-32 text-orange-500" />
              </div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-6 font-mono font-bold text-xl">
                01
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-3">
                Ask anything about your codebase and get grounded answers
              </h3>
              <p className="text-muted-foreground flex-1">
                Ask Mode searches your actual repository to answer questions —
                “Where is the authentication logic?”, “How are payments
                processed?”, “What does this module depend on?” — with answers
                grounded in real code, not general AI training data.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group relative rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:border-orange-500/30 overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <ListTodo className="w-32 h-32 text-orange-500" />
              </div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-6 font-mono font-bold text-xl">
                02
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-3">
                Plan complex features before any code is touched
              </h3>
              <p className="text-muted-foreground flex-1">
                Plan Mode generates a step-by-step technical implementation plan
                identifying exactly which files, modules, and changes are
                needed. The plan is shown for human review and approval before
                any agent executes it — so nothing moves until you’re confident
                in the approach.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group relative rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:border-orange-500/30 overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <BrainCircuit className="w-32 h-32 text-orange-500" />
              </div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-6 font-mono font-bold text-xl">
                03
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-3">
                Spawn specialized sub-agents for different parts of a task
              </h3>
              <p className="text-muted-foreground flex-1">
                Agent Mode breaks work across specialized sub-agents: Explore
                maps the codebase, Plan designs the strategy, Bash handles shell
                operations, and General-Purpose manages research. Multiple
                agents run in parallel background threads — no waiting for one
                to finish before the next starts.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group relative rounded-2xl border bg-card p-8 shadow-sm transition-all hover:shadow-md hover:border-orange-500/30 overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <Settings2 className="w-32 h-32 text-orange-500" />
              </div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-6 font-mono font-bold text-xl">
                04
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-3">
                Stays in context no matter what you’re looking at
              </h3>
              <p className="text-muted-foreground flex-1">
                Selected code, the current open file, your workspace folder, and
                pinned reference files are all passed as context to every query.
                WalnutAI always knows exactly what you’re working on, so answers
                are precise rather than generic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="bg-orange-950/20 py-24 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 to-transparent" />
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Ready to ship with confidence?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            See how WalnutAI connects requirements, code, testing, and
            deployment into one intelligent workflow.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="https://app.walnutai.ai/signup" passHref legacyBehavior>
              <Button
                size="lg"
                className="w-full sm:w-auto h-12 px-8 bg-orange-600 hover:bg-orange-700 text-white shadow-lg shadow-orange-500/20"
              >
                Start Free Trial
              </Button>
            </Link>
            <Link
              href="https://www.walnutai.ai/pricing"
              passHref
              legacyBehavior
            >
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-12 px-8 border-orange-500/30 hover:bg-orange-500/10"
              >
                View Pricing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-24 border-t">
        <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Learn more about using WalnutAI inside your editor.
            </p>
          </div>

          <div className="mx-auto mt-8 w-full max-w-2xl">
            <div className="flex flex-col gap-6">
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  What is an AI coding assistant for VS Code?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  An AI coding assistant for VS Code is an extension that brings
                  AI capabilities directly into your editor — letting you query
                  your codebase, plan implementations, and execute code changes
                  without switching to a browser or external tool. WalnutAI’s
                  extension provides Ask, Plan, and Agent modes for complete
                  coverage.
                </p>
              </div>
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  How is this different from GitHub Copilot?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  While traditional tools like Copilot focus on single-line or
                  block-level autocomplete based on immediate context, WalnutAI
                  acts as an autonomous agent. It can read Jira requirements,
                  generate a multi-file implementation plan, execute bash
                  commands, run tests, and open PRs all from within VS Code.
                </p>
              </div>
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  Does the extension work with any programming language?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  Yes, WalnutAI is language-agnostic. It can parse, understand,
                  and modify code across any modern programming language or
                  framework supported by VS Code.
                </p>
              </div>
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  Can Agent Mode modify my code directly?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  Yes. Agent mode can apply diffs, create files, and run
                  commands directly in your workspace. However, it operates
                  transparently — you can review all changes in VS Code's Source
                  Control view before committing anything.
                </p>
              </div>
              <div className="bg-background border border-border/50 rounded-2xl p-8 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300">
                <h3 className="font-bold text-xl mb-4 text-foreground">
                  Does the extension require an internet connection?
                </h3>
                <p className="text-foreground/70 text-base leading-relaxed">
                  Yes. WalnutAI requires an internet connection to securely
                  communicate with our cloud AI models and connect your local
                  workspace with your project management integrations like Jira
                  or Azure DevOps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
