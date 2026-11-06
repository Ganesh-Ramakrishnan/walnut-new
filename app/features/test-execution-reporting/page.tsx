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
  Play,
  CheckCircle2,
  Clock,
  Zap,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  BarChart3,
  Cpu,
  Layers,
  Sparkles,
  FileSpreadsheet,
  AlertTriangle,
  RotateCcw,
  SlidersHorizontal,
  Terminal,
} from "lucide-react";

export default function TestExecutionReportingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-transparent text-foreground">
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90dvh] pt-20 pb-16 px-4 flex justify-center items-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] md:h-[600px] opacity-20 pointer-events-none blur-[100px] bg-gradient-to-tr from-orange-600/40 via-orange-500/20 to-amber-500/40 rounded-full" />

        <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12 items-center">
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 text-orange-500 text-xs sm:text-sm font-bold tracking-wider uppercase border border-orange-500/20 mb-6">
              Execution & Live Reporting
            </div>

            <AnimatedHeading as="h1" className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6">
              Execute. Capture.{" "}
              <span className="text-orange-500">Report Instantly.</span>
            </AnimatedHeading>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
              Trigger parallel headless test runs across web, API, and mobile.
              Automatically aggregate live console logs, screenshots, and video
              traces into stakeholder-ready compliance reports.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link href="/contact" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg shadow-orange-500/25 px-8 w-full sm:w-auto"
                >
                  Start Live Execution
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#execution-dimensions" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border hover:bg-muted font-medium px-8 w-full sm:w-auto"
                >
                  View Analytics Hub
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
                  <Play className="h-4 w-4 text-orange-500" />
                  <span className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">
                    Live Parallel Runner
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-xs"
                >
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
                  12 Threads Running
                </Badge>
              </div>

              <div className="space-y-3.5">
                <div className="rounded-xl border border-border/60 bg-muted/30 p-3.5">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-foreground">
                      Checkout E2E Suite (Playwright)
                    </span>
                    <span className="text-emerald-500 font-medium">
                      98.4% Pass
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-emerald-500 h-1.5 rounded-full"
                      style={{ width: "98.4%" }}
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-border/60 bg-muted/30 p-3.5">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-foreground">
                      Payment Gateway Integration APIs
                    </span>
                    <span className="text-emerald-500 font-medium">
                      100% Pass
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-emerald-500 h-1.5 rounded-full"
                      style={{ width: "100%" }}
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-3.5">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-foreground">
                      Mobile Responsive Navigation
                    </span>
                    <span className="text-orange-500 font-medium">
                      Flaky Auto-Healed
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-orange-500 h-1.5 rounded-full"
                      style={{ width: "92%" }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-border/60 grid grid-cols-3 gap-3 text-center">
                <div className="p-2 rounded-lg bg-muted/20">
                  <div className="text-lg font-bold text-foreground">1,420</div>
                  <div className="text-[11px] text-muted-foreground">
                    Tests Run
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-muted/20">
                  <div className="text-lg font-bold text-emerald-500">
                    3m 12s
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    Execution Time
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-muted/20">
                  <div className="text-lg font-bold text-orange-500">
                    0 Flakes
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    Self-Healed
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
              Eliminate Slow Feedback Loops & Broken CI
            </h2>
            <p className="text-orange-100 text-sm sm:text-base">
              Flaky tests, buried stack traces, and static PDF reports delay
              releases. WalnutAI streamlines parallel execution and auto-triages
              every failure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                  <Zap className="h-5 w-5 text-orange-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">10x Parallel Scale</h3>
                <p className="text-sm text-zinc-600">
                  Execute hundreds of Playwright, Cypress, and Appium suites
                  concurrently across distributed cloud runners.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center text-xs font-semibold text-orange-600">
                Reduced CI cycle time by 80%{" "}
                <ChevronRight className="h-3.5 w-3.5 ml-1" />
              </div>
            </div>

            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                  <RotateCcw className="h-5 w-5 text-orange-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">
                  Smart Flake Quarantine
                </h3>
                <p className="text-sm text-zinc-600">
                  AI isolates timing-dependent network jitter, attempts inline
                  retries, and tags genuine regressions before blocking
                  deployment.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center text-xs font-semibold text-orange-600">
                Zero false-alarm alerts{" "}
                <ChevronRight className="h-3.5 w-3.5 ml-1" />
              </div>
            </div>

            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                  <FileSpreadsheet className="h-5 w-5 text-orange-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">
                  Executive & Audit Dashboards
                </h3>
                <p className="text-sm text-zinc-600">
                  Instantly publish web dashboards with video replays, DOM
                  snapshots, network waterfalls, and audit export packs.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center text-xs font-semibold text-orange-600">
                1-click stakeholder sign-off{" "}
                <ChevronRight className="h-3.5 w-3.5 ml-1" />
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
              Actionable Telemetry
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              Root-Cause Debugging in{" "}
              <span className="text-orange-500">Seconds</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              Every failed assertion comes with full visual telemetry,
              correlated network payloads, and AI-suggested code fixes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-border/70 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Terminal className="h-5 w-5 text-orange-500" />
                  <CardTitle className="text-base font-semibold">
                    DOM & Console Video Replay
                  </CardTitle>
                </div>
                <CardDescription className="text-xs leading-relaxed">
                  Scrub through step-by-step video recordings synchronized with
                  browser console outputs, memory allocations, and network
                  events.
                </CardDescription>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-muted/40 text-[11px] font-mono text-muted-foreground border border-border/40">
                Recorded 24 frames @ 60fps • 12 XHR requests captured
              </div>
            </Card>

            <Card className="border-border/70 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  <CardTitle className="text-base font-semibold">
                    Automated Defect Triage
                  </CardTitle>
                </div>
                <CardDescription className="text-xs leading-relaxed">
                  AI analyzes stack traces and links regressions directly to
                  recent git commits, identifying whether the flaw is UI,
                  backend, or mock data.
                </CardDescription>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-muted/40 text-[11px] font-mono text-muted-foreground border border-border/40">
                Root cause: #409 HTTP Conflict in billing-service:L142
              </div>
            </Card>

            <Card className="border-border/70 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <BarChart3 className="h-5 w-5 text-orange-500" />
                  <CardTitle className="text-base font-semibold">
                    Cross-Release Trend Analytics
                  </CardTitle>
                </div>
                <CardDescription className="text-xs leading-relaxed">
                  Track pass rate velocity, test execution latency degradation,
                  and recurring flaky test hotspots across release milestones.
                </CardDescription>
              </div>
              <div className="mt-4 p-3 rounded-lg bg-muted/40 text-[11px] font-mono text-muted-foreground border border-border/40">
                Sprint 38 velocity: +14% faster CI turnaround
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
              Unified Lifecycle
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
              From Trigger to{" "}
              <span className="text-orange-500">Live Dashboard</span>
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              A 4-step execution continuum seamlessly wired into your CI/CD
              pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            <div className="p-5 rounded-xl border border-border/70 bg-card">
              <div className="text-2xl font-black text-orange-500/40 mb-3">
                01
              </div>
              <h3 className="font-bold text-base mb-2">Matrix Dispatch</h3>
              <p className="text-xs text-muted-foreground">
                Trigger runs via GitHub Actions, GitLab, Jenkins, or CLI with
                smart sharding.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border/70 bg-card">
              <div className="text-2xl font-black text-orange-500/40 mb-3">
                02
              </div>
              <h3 className="font-bold text-base mb-2">Parallel Execution</h3>
              <p className="text-xs text-muted-foreground">
                Run cross-browser headless suites on auto-scaling isolated
                runners.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border/70 bg-card">
              <div className="text-2xl font-black text-orange-500/40 mb-3">
                03
              </div>
              <h3 className="font-bold text-base mb-2">AI Flake Triage</h3>
              <p className="text-xs text-muted-foreground">
                Distinguish environmental network spikes from critical code
                regressions.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border/70 bg-card">
              <div className="text-2xl font-black text-orange-500/40 mb-3">
                04
              </div>
              <h3 className="font-bold text-base mb-2">Interactive Report</h3>
              <p className="text-xs text-muted-foreground">
                Publish rich HTML/JSON reports with videos, logs, and Jira sync.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SUPPORTED EXECUTION DIMENSIONS (ORANGE SECTION) --- */}
      <section
        id="execution-dimensions"
        className="py-20 px-4 bg-orange-500 text-white relative overflow-hidden"
      >
        <div className="container relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
              Supported Execution Dimensions
            </h2>
            <p className="text-orange-100 text-sm sm:text-base">
              Comprehensive test runner compatibility across modern engineering
              environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Play className="h-5 w-5 text-orange-600" />
                  <h3 className="font-bold text-base">E2E Web Runners</h3>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Native hooks for Playwright, Cypress, Selenium, and Puppeteer
                  with video recording and console capture.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 text-xs font-semibold text-orange-600">
                Parallel worker sharding
              </div>
            </div>

            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Cpu className="h-5 w-5 text-orange-600" />
                  <h3 className="font-bold text-base">REST & GraphQL APIs</h3>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  High-throughput contract testing, mock verification, and
                  latency benchmarks with curl replay generation.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 text-xs font-semibold text-orange-600">
                Sub-millisecond tracking
              </div>
            </div>

            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Layers className="h-5 w-5 text-orange-600" />
                  <h3 className="font-bold text-base">
                    Mobile Appium & Maestro
                  </h3>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Execute iOS simulator and Android emulator automation suites
                  with full UI hierarchy inspector dumps.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 text-xs font-semibold text-orange-600">
                Native gesture replays
              </div>
            </div>

            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <RotateCcw className="h-5 w-5 text-orange-600" />
                  <h3 className="font-bold text-base">Auto-Retry & Healing</h3>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Dynamic wait tuning and fallback selector resolution to
                  prevent brittle failures from delaying deployments.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 text-xs font-semibold text-orange-600">
                Inline retry policies
              </div>
            </div>

            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <FileSpreadsheet className="h-5 w-5 text-orange-600" />
                  <h3 className="font-bold text-base">
                    Compliance Export Packs
                  </h3>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Export signed PDF and cryptographic audit logs validating test
                  results for SOC 2, ISO 27001, and FDA validation.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 text-xs font-semibold text-orange-600">
                Cryptographic checksums
              </div>
            </div>

            <div className="bg-white text-zinc-900 rounded-xl p-6 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <SlidersHorizontal className="h-5 w-5 text-orange-600" />
                  <h3 className="font-bold text-base">
                    CI/CD Gate Integration
                  </h3>
                </div>
                <p className="text-xs text-zinc-600 leading-relaxed">
                  Direct webhook and CLI check-run integrations that post PR
                  summaries and enforce test pass thresholds.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-zinc-100 text-xs font-semibold text-orange-600">
                GitHub & GitLab check-runs
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- GOVERNANCE & TRIAGE SECTION --- */}
      <section className="py-20 px-4">
        <div className="container max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge
                variant="outline"
                className="mb-3 text-xs uppercase tracking-wider text-orange-500 border-orange-500/20"
              >
                Intelligent Diagnostics
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                Cut Mean Time to Resolution by{" "}
                <span className="text-orange-500">75%</span>
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                Engineers waste hours hunting through terminal logs to figure
                out why a test failed. WalnutAI correlates the exact code diff,
                network request, and DOM element state into an actionable bug
                card.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2.5 text-xs sm:text-sm">
                  <CheckCircle2 className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
                  <span>
                    Interactive DOM inspector at the exact microsecond of
                    failure
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm">
                  <CheckCircle2 className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
                  <span>
                    Har/network waterfall with status codes and payload inspect
                  </span>
                </li>
                <li className="flex items-start gap-2.5 text-xs sm:text-sm">
                  <CheckCircle2 className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
                  <span>
                    One-click Jira/GitHub issue generation pre-filled with logs
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-xl">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-border/60">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-orange-500" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Diagnostic Inspection
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className="text-xs text-orange-500 border-orange-500/20"
                >
                  Auto-Triage Active
                </Badge>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-lg bg-muted/40 border border-border/50">
                  <div className="font-semibold text-foreground mb-1">
                    Failed Assertion: Expect(#checkout-btn) to be visible
                  </div>
                  <div className="text-muted-foreground text-[11px]">
                    Element is covered by z-index overlay `.cookie-banner-modal`
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/20">
                  <div className="font-semibold text-orange-500 mb-1">
                    Suggested Remediation
                  </div>
                  <div className="text-muted-foreground text-[11px] font-mono">
                    page.locator('.cookie-banner-modal').getByRole('button',
                    &#123; name: 'Accept' &#125;).click()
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
              Everything you need to know about test execution and reporting.
            </p>
          </div>

          <Accordion className="w-full space-y-4">
            <AccordionItem
              value="q1"
              className="border border-border/60 rounded-xl px-4"
            >
              <AccordionTrigger className="text-left font-semibold py-4 text-sm hover:no-underline">
                Which test automation frameworks are supported?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-xs leading-relaxed pb-4">
                WalnutAI supports Playwright, Cypress, Selenium, Puppeteer,
                Jest, Vitest, PyTest, and Appium with plug-and-play reporters
                and CI/CD actions.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="q2"
              className="border border-border/60 rounded-xl px-4"
            >
              <AccordionTrigger className="text-left font-semibold py-4 text-sm hover:no-underline">
                Can we run tests inside our private VPC or on-premise grid?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-xs leading-relaxed pb-4">
                Yes. You can deploy our lightweight hybrid runner agent inside
                your Kubernetes cluster or private VPC, keeping all application
                traffic strictly on your network.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="q3"
              className="border border-border/60 rounded-xl px-4"
            >
              <AccordionTrigger className="text-left font-semibold py-4 text-sm hover:no-underline">
                How does AI detect flaky tests vs true regressions?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-xs leading-relaxed pb-4">
                Our model analyzes execution histories, network timing
                anomalies, selector stability, and retry consistency to
                distinguish genuine bugs from environment flakes.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* --- CTA BANNER --- */}
      <section className="py-16 px-4 bg-gradient-to-b from-background to-orange-500/10 border-t border-border/40">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Supercharge Your Test Execution Today
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto mb-8">
            Experience lightning-fast parallel execution, automated flake
            triage, and crystal-clear reporting for your QA team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg shadow-orange-500/25 px-8 w-full sm:w-auto"
              >
                Start Free Trial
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
