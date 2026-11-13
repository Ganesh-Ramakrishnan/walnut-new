"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  Clock,
  DollarSign,
  TrendingDown,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  RotateCcw,
  GitPullRequest,
  Activity,
  Layers,
  Wrench,
  Ban,
  Cpu,
} from "lucide-react";

export default function MaintenanceCalculatorPage() {
  // Input parameters
  const [totalTests, setTotalTests] = useState<number>(850); // Total automated E2E & integration tests
  const [ciRunsPerDay, setCiRunsPerDay] = useState<number>(12); // PR & merge builds per day
  const [flakinessRate, setFlakinessRate] = useState<number>(8); // Percentage of test runs failing due to flakiness (%)
  const [triageMinutes, setTriageMinutes] = useState<number>(45); // Avg minutes spent per flaky failure (re-run, logs, local debug)
  const [engineerRate, setEngineerRate] = useState<number>(70); // Fully loaded hourly rate ($/hr)
  const [devsBlocked, setDevsBlocked] = useState<number>(2); // Average developers blocked per blocked PR pipeline

  // Preset selectors
  const applyPreset = (tests: number, runs: number, rate: number, cost: number) => {
    setTotalTests(tests);
    setCiRunsPerDay(runs);
    setFlakinessRate(rate);
    setEngineerRate(cost);
  };

  const handleReset = () => {
    setTotalTests(850);
    setCiRunsPerDay(12);
    setFlakinessRate(8);
    setTriageMinutes(45);
    setEngineerRate(70);
    setDevsBlocked(2);
  };

  // Calculations
  const results = useMemo(() => {
    const WORKING_DAYS_PER_YEAR = 250;

    // Daily & annual runs
    const dailyTotalRuns = ciRunsPerDay;
    const annualCiRuns = dailyTotalRuns * WORKING_DAYS_PER_YEAR;

    // Flaky incidents per day and year (assuming at least 1 flaky test can fail the build)
    // Probability estimation: daily flaky builds
    const dailyFlakyIncidents = (dailyTotalRuns * (flakinessRate / 100));
    const annualFlakyIncidents = dailyFlakyIncidents * WORKING_DAYS_PER_YEAR;

    // Engineering hours wasted per flaky incident (direct triage + blocked wait time)
    const directTriageHoursPerIncident = triageMinutes / 60;
    const idleWaitHoursPerIncident = (triageMinutes / 60) * 0.5 * (devsBlocked - 1); // partial idle context-switch tax
    const totalHoursPerIncident = directTriageHoursPerIncident + idleWaitHoursPerIncident;

    // Total annual engineering hours lost
    const annualHoursLost = Math.round(annualFlakyIncidents * totalHoursPerIncident);

    // Direct financial waste
    const annualFinancialWaste = Math.round(annualHoursLost * engineerRate);

    // CI compute re-run waste (average $0.05/min of cloud runner time, 25 min build re-run)
    const annualCiCloudWaste = Math.round(annualFlakyIncidents * (25 * 0.05));

    // WalnutAI Self-Healing elimination rate (~82% reduction)
    const eliminationPct = 82;
    const hoursRecovered = Math.round(annualHoursLost * (eliminationPct / 100));
    const dollarsSaved = Math.round((annualFinancialWaste + annualCiCloudWaste) * (eliminationPct / 100));

    // Equivalent Developer Days saved (8hr day)
    const devDaysSaved = Math.round(hoursRecovered / 8);

    return {
      annualFlakyIncidents: Math.round(annualFlakyIncidents),
      annualHoursLost,
      annualFinancialWaste,
      annualCiCloudWaste,
      hoursRecovered,
      dollarsSaved,
      devDaysSaved,
      eliminationPct,
    };
  }, [totalTests, ciRunsPerDay, flakinessRate, triageMinutes, engineerRate, devsBlocked]);

  return (
    <div className="flex flex-col min-h-screen bg-transparent text-foreground relative selection:bg-orange-500/20 selection:text-orange-400">
      {/* Background Decorative Blur */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[380px] opacity-20 pointer-events-none blur-[130px] bg-gradient-to-tr from-amber-500/30 via-orange-500/20 to-red-500/20 rounded-full" />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-20 pb-12 px-4 sm:px-6 lg:px-8 border-b border-border/40">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-500 border-amber-500/30 bg-amber-500/10 rounded-full"
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            Flakiness &amp; CI/CD Waste Estimator
          </Badge>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground">
            Test Flakiness &amp; Maintenance <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-red-500">
              Cost Calculator
            </span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed pt-1">
            Quantify the hidden financial drain of false-positive CI/CD test failures, broken locators, and manual pipeline re-runs that WalnutAI&apos;s self-healing engine eliminates.
          </p>

          {/* Quick Benchmark Presets */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs">
            <span className="text-muted-foreground mr-1 font-medium">Quick Presets:</span>
            <button
              onClick={() => applyPreset(300, 8, 5, 60)}
              className="px-3 py-1 rounded-full border border-border bg-card/60 hover:border-orange-500/40 transition-colors text-foreground font-medium"
            >
              Growing App (300 tests • 5% flake)
            </button>
            <button
              onClick={() => applyPreset(1200, 20, 10, 75)}
              className="px-3 py-1 rounded-full border border-border bg-card/60 hover:border-orange-500/40 transition-colors text-foreground font-medium"
            >
              Scale-Up (1,200 tests • 10% flake)
            </button>
            <button
              onClick={() => applyPreset(3500, 45, 14, 90)}
              className="px-3 py-1 rounded-full border border-border bg-card/60 hover:border-orange-500/40 transition-colors text-foreground font-medium"
            >
              Enterprise Monorepo (3,500 tests • 14% flake)
            </button>
          </div>
        </div>
      </section>

      {/* --- CALCULATOR INTERFACE --- */}
      <main className="relative py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* LEFT COLUMN: INTERACTIVE SLIDERS (7 COLS) */}
            <div className="lg:col-span-7 space-y-8">
              {/* Box 1: Test Suite & Pipeline Volume */}
              <div className="rounded-2xl border border-border/80 bg-card/70 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-border/60">
                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-amber-500" />
                    <h2 className="text-lg font-bold text-foreground">
                      1. Test Suite &amp; CI/CD Velocity
                    </h2>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleReset}
                    className="text-xs text-muted-foreground hover:text-foreground h-8 flex items-center gap-1"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </Button>
                </div>

                {/* Total E2E Tests */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Total Automated Tests in Suite
                      </span>
                      <span className="text-xs text-muted-foreground">
                        End-to-end, Playwright, Cypress, integration tests
                      </span>
                    </div>
                    <span className="font-mono text-base font-bold text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-md border border-amber-500/20">
                      {totalTests} tests
                    </span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={5000}
                    step={50}
                    value={totalTests}
                    onChange={(e) => setTotalTests(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>50 tests</span>
                    <span>2,500 tests</span>
                    <span>5,000+ tests</span>
                  </div>
                </div>

                {/* Daily CI Runs */}
                <div className="space-y-2 pt-2 border-t border-border/40">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Daily CI/CD Test Pipeline Runs
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Pull requests, staging builds, merge verification runs per day
                      </span>
                    </div>
                    <span className="font-mono text-base font-bold text-foreground bg-muted/60 px-2.5 py-0.5 rounded-md">
                      {ciRunsPerDay} runs/day
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={80}
                    step={1}
                    value={ciRunsPerDay}
                    onChange={(e) => setCiRunsPerDay(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>2 runs/day</span>
                    <span>40 runs/day</span>
                    <span>80+ runs/day</span>
                  </div>
                </div>
              </div>

              {/* Box 2: Flakiness & Triage Overhead */}
              <div className="rounded-2xl border border-border/80 bg-card/70 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex items-center gap-2 pb-3 border-b border-border/60">
                  <Wrench className="h-5 w-5 text-orange-500" />
                  <h2 className="text-lg font-bold text-foreground">
                    2. Flakiness Rate &amp; Triage Overhead
                  </h2>
                </div>

                {/* Flakiness Rate Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Estimated Flakiness Failure Rate (%)
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Industry average ranges between 6% and 15% of all pipeline runs
                      </span>
                    </div>
                    <span className="font-mono text-base font-bold text-red-500 bg-red-500/10 px-2.5 py-0.5 rounded-md border border-red-500/20">
                      {flakinessRate}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={25}
                    step={1}
                    value={flakinessRate}
                    onChange={(e) => setFlakinessRate(Number(e.target.value))}
                    className="w-full accent-red-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>1% (Clean)</span>
                    <span>8% (Typical)</span>
                    <span>25% (High Flake)</span>
                  </div>
                </div>

                {/* Triage Time Slider */}
                <div className="space-y-2 pt-2 border-t border-border/40">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Time to Triage &amp; Rerun per Flaky Failure
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Investigating logs, re-triggering, local replication, locator tweaks
                      </span>
                    </div>
                    <span className="font-mono text-base font-bold text-foreground bg-muted/60 px-2.5 py-0.5 rounded-md">
                      {triageMinutes} mins
                    </span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={120}
                    step={5}
                    value={triageMinutes}
                    onChange={(e) => setTriageMinutes(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>15 mins</span>
                    <span>45 mins</span>
                    <span>120 mins</span>
                  </div>
                </div>

                {/* Hourly Developer Rate */}
                <div className="space-y-2 pt-2 border-t border-border/40">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold text-foreground">
                      Engineer Hourly Rate ($/hr)
                    </span>
                    <span className="font-mono text-base font-bold text-foreground bg-muted/60 px-2.5 py-0.5 rounded-md">
                      ${engineerRate}/hr
                    </span>
                  </div>
                  <input
                    type="range"
                    min={35}
                    max={150}
                    step={5}
                    value={engineerRate}
                    onChange={(e) => setEngineerRate(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: COST IMPACT DASHBOARD (5 COLS) */}
            <div className="lg:col-span-5 sticky top-28 space-y-6">
              <div className="rounded-2xl border-2 border-amber-500/40 bg-card p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
                <div className="absolute top-0 right-0 w-36 h-36 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-red-500 bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/20 flex items-center gap-1">
                    <TrendingDown className="h-3 w-3" />
                    Annual Flakiness Waste
                  </span>
                  <span className="text-xs text-muted-foreground font-medium">
                    Incidents: <strong className="text-foreground">{results.annualFlakyIncidents} / yr</strong>
                  </span>
                </div>

                {/* Total Financial Waste */}
                <div className="space-y-1">
                  <div className="text-4xl sm:text-5xl font-black tracking-tight text-red-500 font-mono">
                    ${(results.annualFinancialWaste + results.annualCiCloudWaste).toLocaleString()}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Estimated annual payroll &amp; compute cost lost to flaky test triage
                  </p>
                </div>

                {/* Hours & Dev Days Lost */}
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/30">
                    <div className="text-2xl sm:text-3xl font-extrabold text-foreground font-mono">
                      {results.annualHoursLost.toLocaleString()} hrs
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5 font-medium">
                      Engineering Hours Lost
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl border border-border/60 bg-muted/30">
                    <div className="text-2xl sm:text-3xl font-extrabold text-red-400 font-mono">
                      {Math.round(results.annualHoursLost / 8)} days
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5 font-medium">
                      Productivity Lost
                    </div>
                  </div>
                </div>

                {/* What WalnutAI Self-Healing Saves */}
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-500 flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4" />
                      WalnutAI Self-Healing Savings
                    </span>
                    <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/20 text-emerald-500 text-xs">
                      {results.eliminationPct}% Reduction
                    </Badge>
                  </div>
                  <div className="text-3xl font-black text-emerald-500 font-mono">
                    +${results.dollarsSaved.toLocaleString()}/yr
                  </div>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 leading-relaxed">
                    By dynamically self-healing broken element selectors, waiting for asynchronous state changes, and smart retries, WalnutAI recovers{" "}
                    <strong>{results.hoursRecovered.toLocaleString()} hours</strong> ({results.devDaysSaved} dev days) annually.
                  </p>
                </div>

                {/* Action CTA Button */}
                <div className="pt-2 space-y-2.5">
                  <a
                    href="https://calendly.com/ankita-d-simplify3x/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block"
                  >
                    <Button
                      size="lg"
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-lg shadow-orange-500/25 h-12"
                    >
                      Book a Demo to Eliminate Flaky Tests
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                  <p className="text-center text-[11px] text-muted-foreground">
                    See live self-healing test execution on your existing Playwright/Selenium suites.
                  </p>
                </div>
              </div>

              {/* Related Tool Link */}
              <div className="rounded-xl border border-border/70 bg-card/40 p-4 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Want to measure overall team ROI?</span>
                <Link
                  href="/tools/roi"
                  className="font-semibold text-orange-500 hover:underline inline-flex items-center gap-1"
                >
                  ROI Calculator
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* --- HOW SELF-HEALING WORKS SECTION --- */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 border-t border-border/40 bg-card/20">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              Why Tests Become Flaky &amp; How WalnutAI Solves It
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
              Traditional automated tests rely on brittle, hard-coded DOM selectors and strict timing constraints.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="p-5 rounded-xl border border-border/70 bg-card/60 space-y-2">
              <div className="h-8 w-8 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center font-bold text-xs">
                01
              </div>
              <h3 className="font-bold text-foreground">Dynamic Selector Shift</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                When UI CSS classes, nested divs, or generated IDs change, conventional tests fail immediately. WalnutAI maps elements semantically to automatically resolve selector drift.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border/70 bg-card/60 space-y-2">
              <div className="h-8 w-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold text-xs">
                02
              </div>
              <h3 className="font-bold text-foreground">Async Race Conditions</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Network latency and React re-renders trigger intermittent timeout crashes. WalnutAI tracks network idle states and DOM hydration events before executing assertions.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border/70 bg-card/60 space-y-2">
              <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold text-xs">
                03
              </div>
              <h3 className="font-bold text-foreground">Automated PR Self-Healing</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Instead of demanding hours of manual script editing, WalnutAI repairs the test and generates a pull request with the updated test file so your test suite stays healthy.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

