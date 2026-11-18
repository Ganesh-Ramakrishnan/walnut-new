"use client";

import { AnimatedHeading } from "@/components/AnimatedHeading";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  Code2,
  Terminal,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Zap,
  Sparkles,
  Layers,
  FileCode,
  SlidersHorizontal,
  Play,
  RotateCcw,
  Bot,
} from "lucide-react";

export default function VSCodeExtensionPage() {
  return (
    <div className="flex flex-col min-h-screen bg-transparent text-foreground">
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90dvh] pt-20 pb-16 px-4 flex justify-center items-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] md:h-[600px] opacity-20 pointer-events-none blur-[100px] bg-gradient-to-tr from-orange-600/40 via-orange-500/20 to-amber-500/40 rounded-full" />

        <div className="container relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 items-center">
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-bold tracking-wider uppercase border border-orange-500/20 mb-6">
              Developer Tooling
            </div>

            <AnimatedHeading as="h1" className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              AI Coding Assistant.{" "}
              <span className="text-orange-500">Right Inside VS Code.</span>
            </AnimatedHeading>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
              Write, debug, and heal tests directly within your editor. WalnutAI
              brings autonomous agent workflows, AST-aware test generation, and
              real-time failure diagnostics to your daily developer environment.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link href="/contact" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg shadow-orange-500/25 px-8 w-full sm:w-auto"
                >
                  Install VS Code Extension
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#capabilities" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border hover:bg-muted font-medium px-8 w-full sm:w-auto"
                >
                  View Key Capabilities
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Visual Card */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 opacity-20 blur-xl" />
            <div className="relative rounded-2xl border border-border/80 bg-card p-6 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-border/60 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-orange-500" />
                  <span className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">
                    WalnutAI: Editor Sidecar
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-xs"
                >
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
                  Autonomous Agent Active
                </Badge>
              </div>

              <div className="space-y-3.5">
                <div className="rounded-xl border border-border/60 bg-muted/30 p-3.5">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-foreground">
                      Generate Playwright Spec from Source
                    </span>
                    <span className="text-emerald-500 font-medium">Ready</span>
                  </div>
                  <div className="text-[11px] font-mono text-muted-foreground">
                    Parsed: src/components/billing/PaymentModal.tsx
                  </div>
                </div>

                <div className="rounded-xl border border-border/60 bg-muted/30 p-3.5">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-foreground">
                      Auto-heal Selector Mismatch
                    </span>
                    <span className="text-orange-500 font-medium">
                      Diff Created
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-muted-foreground">
                    Replaced #submit-btn with getByRole(&#39;button&#39;, &#123;
                    name: &#39;Pay&#39; &#125;)
                  </div>
                </div>

                <div className="rounded-xl border border-border/60 bg-muted/30 p-3.5">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-foreground">
                      Local Runner Bridge
                    </span>
                    <span className="text-emerald-500 font-medium">
                      Connected
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-muted-foreground">
                    Direct execution via integrated terminal port 9222
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-border/60 grid grid-cols-3 gap-3 text-center">
                <div className="p-2 rounded-lg bg-muted/20">
                  <div className="text-lg font-bold text-foreground">0ms</div>
                  <div className="text-[11px] text-muted-foreground">
                    Context Switch
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-muted/20">
                  <div className="text-lg font-bold text-orange-500">100%</div>
                  <div className="text-[11px] text-muted-foreground">
                    AST Precision
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-muted/20">
                  <div className="text-lg font-bold text-emerald-500">
                    Local
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    Zero Cloud Leak
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PROBLEM / ROI HIGHLIGHT (ORANGE SECTION) --- */}
      <section className="py-16 px-4 bg-orange-500 text-white relative overflow-hidden">
        <div className="container relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
              Never Leave Your Code Editor Again
            </h2>
            <p className="text-orange-100 text-sm sm:text-base">
              Context-switching between web dashboards, logs, and your IDE kills
              developer productivity. WalnutAI embeds end-to-end testing
              intelligence into VS Code.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                  <Bot className="h-5 w-5 text-orange-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">
                  Agent Modes: Ask, Plan, Act
                </h3>
                <p className="text-sm text-zinc-600">
                  Switch between asking architecture questions, creating
                  multi-file test plans, and executing autonomous code
                  modifications.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center text-xs font-semibold text-orange-600">
                Full agentic lifecycle{" "}
                <ChevronRight className="h-3.5 w-3.5 ml-1" />
              </div>
            </div>

            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                  <FileCode className="h-5 w-5 text-orange-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">
                  Instant Test Scaffolding
                </h3>
                <p className="text-sm text-zinc-600">
                  Right-click any component or API route to generate
                  production-ready Playwright, Cypress, or Jest test suites in
                  seconds.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center text-xs font-semibold text-orange-600">
                1-click generation <ChevronRight className="h-3.5 w-3.5 ml-1" />
              </div>
            </div>

            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                  <Terminal className="h-5 w-5 text-orange-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">
                  Integrated Debug Bridge
                </h3>
                <p className="text-sm text-zinc-600">
                  Click on failed tests in your editor to inspect live browser
                  traces, view step screenshots, and apply auto-fixes directly
                  to the file.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center text-xs font-semibold text-orange-600">
                Zero tab switching <ChevronRight className="h-3.5 w-3.5 ml-1" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- TELEMETRY SHOWCASE --- */}
      <section className="py-20 px-4">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge
              variant="outline"
              className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
            >
              Native Capabilities
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              Built for High-Velocity{" "}
              <span className="text-orange-500">Developers</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Deep VS Code API integration provides inline completions, diff
              reviews, and seamless terminal execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-border/70 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="h-5 w-5 text-orange-500" />
                  <CardTitle className="text-base font-semibold">
                    Inline Test Suggestions
                  </CardTitle>
                </div>
                <CardDescription className="text-xs leading-relaxed">
                  As you write code, the extension dynamically suggests edge
                  cases, mock payloads, and assertions tailored to your active
                  file.
                </CardDescription>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-muted/40 text-[11px] font-mono text-muted-foreground border border-border/40">
                Press Tab to accept generated test block
              </div>
            </Card>

            <Card className="border-border/70 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <RotateCcw className="h-5 w-5 text-orange-500" />
                  <CardTitle className="text-base font-semibold">
                    Interactive Diff Review
                  </CardTitle>
                </div>
                <CardDescription className="text-xs leading-relaxed">
                  Inspect proposed test refactors and self-healing fixes in
                  native VS Code split-diff view before approving changes.
                </CardDescription>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-muted/40 text-[11px] font-mono text-muted-foreground border border-border/40">
                Accept All • Reject • Edit Manually
              </div>
            </Card>

            <Card className="border-border/70 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Play className="h-5 w-5 text-orange-500" />
                  <CardTitle className="text-base font-semibold">
                    One-Click Runner Gutter
                  </CardTitle>
                </div>
                <CardDescription className="text-xs leading-relaxed">
                  Run individual test blocks or full suites directly from the
                  code gutter, with instant pass/fail badges beside line
                  numbers.
                </CardDescription>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-muted/40 text-[11px] font-mono text-muted-foreground border border-border/40">
                Gutter icons: Run • Debug • Profile
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* --- PIPELINE: 4-PHASE PROGRESSION --- */}
      <section className="py-20 px-4 bg-muted/10 border-t border-border/40">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge
              variant="outline"
              className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
            >
              Developer Workflow
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              The 4-Step <span className="text-orange-500">IDE Loop</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              From coding a new feature to committing self-healing tests in four
              simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            <div className="p-5 rounded-xl border border-border/70 bg-card">
              <div className="text-2xl font-black text-orange-500/40 mb-3">
                01
              </div>
              <h3 className="font-bold text-base mb-2">Code Analysis</h3>
              <p className="text-xs text-muted-foreground">
                WalnutAI scans the active file and surrounding dependencies via
                AST indexing.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border/70 bg-card">
              <div className="text-2xl font-black text-orange-500/40 mb-3">
                02
              </div>
              <h3 className="font-bold text-base mb-2">Spec Generation</h3>
              <p className="text-xs text-muted-foreground">
                Generate unit, integration, or E2E tests matching your
                repo&#39;s exact conventions.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border/70 bg-card">
              <div className="text-2xl font-black text-orange-500/40 mb-3">
                03
              </div>
              <h3 className="font-bold text-base mb-2">Gutter Execution</h3>
              <p className="text-xs text-muted-foreground">
                Run tests with one click and stream real-time logs directly in
                the terminal.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border/70 bg-card">
              <div className="text-2xl font-black text-orange-500/40 mb-3">
                04
              </div>
              <h3 className="font-bold text-base mb-2">Diff & Commit</h3>
              <p className="text-xs text-muted-foreground">
                Review proposed fixes, auto-heal flaky selectors, and commit
                clean code.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- KEY CAPABILITIES (ORANGE SECTION) --- */}
      <section
        id="capabilities"
        className="py-20 px-4 bg-orange-500 text-white relative overflow-hidden"
      >
        <div className="container relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
              Supported Capabilities & Workflows
            </h2>
            <p className="text-orange-100 text-sm sm:text-base">
              Engineered specifically for full-stack, frontend, and QA
              engineering teams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Code2 className="h-5 w-5 text-orange-600" />
                  <h3 className="font-bold text-base">AST-Aware Scaffolding</h3>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Understands TypeScript interfaces, React props, and routing
                  structures to generate accurately typed test files.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 text-xs font-semibold text-orange-600">
                Zero hallucinated types
              </div>
            </div>

            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Terminal className="h-5 w-5 text-orange-600" />
                  <h3 className="font-bold text-base">Autonomous Agent Loop</h3>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Run multi-step plans where WalnutAI inspects errors, proposes
                  edits, and reruns tests until all assertions pass.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 text-xs font-semibold text-orange-600">
                Self-directed execution
              </div>
            </div>

            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="h-5 w-5 text-orange-600" />
                  <h3 className="font-bold text-base">
                    Instant Selector Repair
                  </h3>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Detects broken DOM selectors during local runs and suggests
                  accessible role-based replacements immediately.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 text-xs font-semibold text-orange-600">
                Role-based best practices
              </div>
            </div>

            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <SlidersHorizontal className="h-5 w-5 text-orange-600" />
                  <h3 className="font-bold text-base">
                    Multi-Framework Support
                  </h3>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Works seamlessly with Playwright, Cypress, Jest, Vitest,
                  Mocha, and PyTest projects with auto-detected configuration.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 text-xs font-semibold text-orange-600">
                Zero manual setup
              </div>
            </div>

            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Layers className="h-5 w-5 text-orange-600" />
                  <h3 className="font-bold text-base">Workboard Sync</h3>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Link generated tests directly to Jira tickets and WalnutAI
                  cloud workboards without leaving your editor.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 text-xs font-semibold text-orange-600">
                Bidirectional traceability
              </div>
            </div>

            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="h-5 w-5 text-orange-600" />
                  <h3 className="font-bold text-base">
                    Local Security Boundary
                  </h3>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Source code and secrets stay on your machine. All LLM calls
                  can be routed through your own enterprise API keys or local
                  models.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 text-xs font-semibold text-orange-600">
                BYOK & on-prem models
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- GOVERNANCE & PRIVACY SECTION --- */}
      <section className="py-20 px-4">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge
                variant="outline"
                className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
              >
                Enterprise Privacy
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                Your Code. <span className="text-orange-500">Your Rules.</span>
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                Security shouldn&#39;t be an afterthought. The WalnutAI VS Code
                extension is engineered to comply with the strictest corporate
                infosec policies.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5 text-xs sm:text-sm">
                  <CheckCircle2 className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
                  <span>Strict .gitignore and .walnutignore file masking</span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm">
                  <CheckCircle2 className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
                  <span>
                    Configurable private proxy and air-gapped LLM routing
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm">
                  <CheckCircle2 className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
                  <span>Zero code retention or training on customer data</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-xl">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-border/60">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-orange-500" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Extension Security Status
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className="text-xs text-emerald-500 border-emerald-500/20"
                >
                  Compliant
                </Badge>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-lg bg-muted/40 border border-border/50">
                  <div className="font-semibold text-foreground mb-1">
                    Telemetry: Disabled
                  </div>
                  <div className="text-muted-foreground text-[11px]">
                    No keystrokes or file buffers leave the local VS Code
                    workspace.
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/20">
                  <div className="font-semibold text-orange-500 mb-1">
                    Model Gateway: Custom Endpoint
                  </div>
                  <div className="text-muted-foreground text-[11px] font-mono">
                    https://ai-gateway.internal.corp/v1 (TLS 1.3 Verified)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-20 px-4 bg-muted/10 border-t border-border/40">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight mb-2">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-muted-foreground">
              Common questions regarding our VS Code extension and agent setup.
            </p>
          </div>

          <Accordion className="w-full space-y-4">
            <AccordionItem
              value="q1"
              className="border border-border/60 rounded-xl px-4"
            >
              <AccordionTrigger className="text-left font-semibold py-4 text-sm hover:no-underline">
                How do I install the extension?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-xs leading-relaxed pb-4">
                Search for &#34;WalnutAI&#34; in the VS Code Marketplace or
                install it via the command line with &#96;code
                --install-extension walnutai.walnut-vscode&#96;.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="q2"
              className="border border-border/60 rounded-xl px-4"
            >
              <AccordionTrigger className="text-left font-semibold py-4 text-sm hover:no-underline">
                Does it support Cursor, Windsurf, or VSCodium?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-xs leading-relaxed pb-4">
                Yes. Our extension is packaged as a standard VSIX and is fully
                compatible with VS Code, Cursor, Windsurf, and OpenVSX-compliant
                editors.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="q3"
              className="border border-border/60 rounded-xl px-4"
            >
              <AccordionTrigger className="text-left font-semibold py-4 text-sm hover:no-underline">
                Can I use my own API keys (OpenAI, Anthropic, or Ollama)?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-xs leading-relaxed pb-4">
                Yes. You can configure your own API keys or point the extension
                to local LLM instances such as Ollama or vLLM running on your
                development workstation.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* --- CTA BANNER --- */}
      <section className="py-16 px-4 bg-gradient-to-b from-background to-orange-500/10 border-t border-border/40">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Supercharge Your Development Workflow
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto mb-8">
            Install the WalnutAI VS Code extension and start generating,
            running, and healing tests directly within your favorite code
            editor.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg shadow-orange-500/25 px-8 w-full sm:w-auto"
              >
                Install Free Extension
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/features" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-muted font-medium px-8 w-full sm:w-auto"
              >
                Explore All Features
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
