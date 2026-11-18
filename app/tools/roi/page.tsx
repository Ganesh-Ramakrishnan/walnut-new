"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calculator,
  TrendingUp,
  Clock,
  DollarSign,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Users,
  Code2,
  Bug,
  RefreshCw,
  Zap,
  RotateCcw,
  ExternalLink,
} from "lucide-react";

export default function RoiCalculatorPage() {
  // Team size and salary state
  const [teamSize, setTeamSize] = useState<number>(8); // QA / SDET Engineers
  const [hourlyRate, setHourlyRate] = useState<number>(65); // Average fully loaded hourly cost ($/hr)

  // Current hours per engineer per week
  const [authoringHours, setAuthoringHours] = useState<number>(14); // Writing Playwright / BDD / unit tests
  const [flakinessHours, setFlakinessHours] = useState<number>(8); // Debugging flaky tests & broken pipelines
  const [defectFixHours, setDefectFixHours] = useState<number>(6); // Triaging & patching code gaps / regression bugs

  // WalnutAI estimated efficiency gains (%)
  const [authoringSavingsPct, setAuthoringSavingsPct] = useState<number>(75); // Autonomous creation saves ~75%
  const [flakinessSavingsPct, setFlakinessSavingsPct] = useState<number>(80); // Self-healing saves ~80%
  const [defectSavingsPct, setDefectSavingsPct] = useState<number>(60); // Early gap analysis saves ~60%

  // Plan cost estimate per month (Estimated team subscription)
  // Dynamic benchmark: $199/seat/mo or scalable enterprise estimate
  const estimatedAnnualToolCost = useMemo(() => {
    if (teamSize <= 5) return 5 * 180 * 12; // $10,800/yr
    if (teamSize <= 15) return teamSize * 150 * 12; // $150/user/mo
    return teamSize * 120 * 12; // Volume enterprise discount
  }, [teamSize]);

  // Calculations
  const metrics = useMemo(() => {
    const WEEKS_PER_YEAR = 48; // accounting for PTO / holidays

    // Hours per engineer per year
    const annualAuthoringHoursPerDev = authoringHours * WEEKS_PER_YEAR;
    const annualFlakinessHoursPerDev = flakinessHours * WEEKS_PER_YEAR;
    const annualDefectHoursPerDev = defectFixHours * WEEKS_PER_YEAR;

    // Total hours saved per year across the team
    const authoringHoursSaved =
      teamSize * annualAuthoringHoursPerDev * (authoringSavingsPct / 100);
    const flakinessHoursSaved =
      teamSize * annualFlakinessHoursPerDev * (flakinessSavingsPct / 100);
    const defectHoursSaved =
      teamSize * annualDefectHoursPerDev * (defectSavingsPct / 100);

    const totalHoursSaved =
      authoringHoursSaved + flakinessHoursSaved + defectHoursSaved;

    // Financial dollar savings
    const grossAnnualSavings = totalHoursSaved * hourlyRate;
    const netAnnualSavings = Math.max(
      0,
      grossAnnualSavings - estimatedAnnualToolCost,
    );

    // ROI Percentage: (Net Benefit / Cost) * 100
    const roiPercentage =
      estimatedAnnualToolCost > 0
        ? Math.round((netAnnualSavings / estimatedAnnualToolCost) * 100)
        : 0;

    // Payback period in months: (Annual Cost / Gross Annual Savings) * 12
    const paybackMonths =
      grossAnnualSavings > 0
        ? ((estimatedAnnualToolCost / grossAnnualSavings) * 12).toFixed(1)
        : "0.0";

    // Equivalent full-time engineers recovered (assuming 1,920 work hrs/yr)
    const fteEquivalent = (totalHoursSaved / 1920).toFixed(1);

    return {
      totalHoursSaved: Math.round(totalHoursSaved),
      authoringHoursSaved: Math.round(authoringHoursSaved),
      flakinessHoursSaved: Math.round(flakinessHoursSaved),
      defectHoursSaved: Math.round(defectHoursSaved),
      grossAnnualSavings: Math.round(grossAnnualSavings),
      netAnnualSavings: Math.round(netAnnualSavings),
      roiPercentage,
      paybackMonths,
      fteEquivalent,
      estimatedAnnualToolCost,
    };
  }, [
    teamSize,
    hourlyRate,
    authoringHours,
    flakinessHours,
    defectFixHours,
    authoringSavingsPct,
    flakinessSavingsPct,
    defectSavingsPct,
    estimatedAnnualToolCost,
  ]);

  const handleResetDefaults = () => {
    setTeamSize(8);
    setHourlyRate(65);
    setAuthoringHours(14);
    setFlakinessHours(8);
    setDefectFixHours(6);
    setAuthoringSavingsPct(75);
    setFlakinessSavingsPct(80);
    setDefectSavingsPct(60);
  };

  const setPreset = (size: number, rate: number) => {
    setTeamSize(size);
    setHourlyRate(rate);
  };

  return (
    <div className="flex flex-col min-h-screen bg-transparent text-foreground relative selection:bg-orange-500/20 selection:text-orange-400">
      {/* Background Decorative Blur */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[380px] opacity-20 pointer-events-none blur-[130px] bg-gradient-to-tr from-orange-500/40 via-amber-500/20 to-orange-600/40 rounded-full" />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-20 pb-12 px-4 sm:px-6 lg:px-8 border-b border-border/40">
        <div className="max-w-6xl mx-auto text-center space-y-4">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-500 border-orange-500/30 bg-orange-500/10 rounded-full"
          >
            <Calculator className="h-3.5 w-3.5" />
            ROI &amp; Value Estimator
          </Badge>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground">
            Autonomous Quality Engineering <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600">
              ROI Calculator
            </span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed pt-1">
            Measure your total return on investment (ROI %), annual dollar
            savings, and payback period by comparing WalnutAI subscription costs
            against hours saved across test script authoring, flakiness triage,
            and defect fixing.
          </p>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs">
            <span className="text-muted-foreground mr-1 font-medium">
              Quick Presets:
            </span>
            <button
              onClick={() => setPreset(4, 55)}
              className="px-3 py-1 rounded-full border border-border bg-card/60 hover:border-orange-500/40 transition-colors text-foreground font-medium"
            >
              Startup Team (4 QA @ $55/hr)
            </button>
            <button
              onClick={() => setPreset(10, 70)}
              className="px-3 py-1 rounded-full border border-border bg-card/60 hover:border-orange-500/40 transition-colors text-foreground font-medium"
            >
              Mid-Market (10 QA @ $70/hr)
            </button>
            <button
              onClick={() => setPreset(25, 85)}
              className="px-3 py-1 rounded-full border border-border bg-card/60 hover:border-orange-500/40 transition-colors text-foreground font-medium"
            >
              Enterprise (25 QA @ $85/hr)
            </button>
          </div>
        </div>
      </section>

      {/* --- MAIN CALCULATOR GRID --- */}
      <main className="relative py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* LEFT COLUMN: INTERACTIVE INPUTS (7 COLS) */}
            <div className="lg:col-span-7 space-y-8">
              <div className="rounded-2xl border border-border/80 bg-card/70 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-border/60">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-orange-500" />
                    <h2 className="text-lg font-bold text-foreground">
                      1. Team Profile &amp; Compensation
                    </h2>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleResetDefaults}
                    className="text-xs text-muted-foreground hover:text-foreground h-8 flex items-center gap-1"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </Button>
                </div>

                {/* Team Size Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <label className="font-semibold text-foreground">
                      QA / SDET / Test Engineers
                    </label>
                    <span className="font-mono text-base font-bold text-orange-500 bg-orange-500/10 px-2.5 py-0.5 rounded-md border border-orange-500/20">
                      {teamSize} engineers
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={50}
                    step={1}
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>1 engineer</span>
                    <span>25 engineers</span>
                    <span>50 engineers</span>
                  </div>
                </div>

                {/* Hourly Cost Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <label className="font-semibold text-foreground">
                      Fully Loaded Hourly Cost ($/hr)
                    </label>
                    <span className="font-mono text-base font-bold text-orange-500 bg-orange-500/10 px-2.5 py-0.5 rounded-md border border-orange-500/20">
                      ${hourlyRate}/hr
                    </span>
                  </div>
                  <input
                    type="range"
                    min={25}
                    max={150}
                    step={5}
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>$25/hr (~$50k/yr)</span>
                    <span>$85/hr (~$170k/yr)</span>
                    <span>$150/hr (~$300k/yr)</span>
                  </div>
                </div>
              </div>

              {/* SECTION 2: WORKLOAD BREAKDOWN */}
              <div className="rounded-2xl border border-border/80 bg-card/70 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex items-center gap-2 pb-3 border-b border-border/60">
                  <Clock className="h-5 w-5 text-orange-500" />
                  <h2 className="text-lg font-bold text-foreground">
                    2. Weekly Engineering Hours per Developer
                  </h2>
                </div>

                {/* 1. Test Authoring */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Writing &amp; Scripting Tests
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Playwright/Selenium script creation, BDD specs, test
                        scenarios
                      </span>
                    </div>
                    <span className="font-mono text-sm font-bold text-foreground bg-muted/60 px-2 py-0.5 rounded">
                      {authoringHours} hrs/week
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={25}
                    step={1}
                    value={authoringHours}
                    onChange={(e) => setAuthoringHours(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                  <div className="flex items-center justify-between text-xs text-emerald-500 font-medium">
                    <span>WalnutAI Autonomous Creation Efficiency</span>
                    <span>~{authoringSavingsPct}% time reduction</span>
                  </div>
                </div>

                {/* 2. Flakiness Triage */}
                <div className="space-y-2 pt-2 border-t border-border/40">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Flaky Test Triage &amp; Maintenance
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Fixing broken selectors, timing issues, false-positive
                        pipeline failures
                      </span>
                    </div>
                    <span className="font-mono text-sm font-bold text-foreground bg-muted/60 px-2 py-0.5 rounded">
                      {flakinessHours} hrs/week
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={20}
                    step={1}
                    value={flakinessHours}
                    onChange={(e) => setFlakinessHours(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                  <div className="flex items-center justify-between text-xs text-emerald-500 font-medium">
                    <span>WalnutAI Self-Healing Engine Efficiency</span>
                    <span>~{flakinessSavingsPct}% flake elimination</span>
                  </div>
                </div>

                {/* 3. Defect Fixing */}
                <div className="space-y-2 pt-2 border-t border-border/40">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Defect &amp; Requirement Gap Debugging
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Diagnosing story-to-code mismatches, triage meetings,
                        regression re-tests
                      </span>
                    </div>
                    <span className="font-mono text-sm font-bold text-foreground bg-muted/60 px-2 py-0.5 rounded">
                      {defectFixHours} hrs/week
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={15}
                    step={1}
                    value={defectFixHours}
                    onChange={(e) => setDefectFixHours(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                  <div className="flex items-center justify-between text-xs text-emerald-500 font-medium">
                    <span>WalnutAI Early AI Gap Detection</span>
                    <span>~{defectSavingsPct}% defect reduction</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: REAL-TIME ROI DASHBOARD (5 COLS) */}
            <div className="lg:col-span-5 sticky top-28 space-y-6">
              <div className="rounded-2xl border-2 border-orange-500/40 bg-card p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-orange-500 bg-orange-500/10 px-2.5 py-1 rounded-full border border-orange-500/20 flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    Estimated Annual ROI
                  </span>
                  <span className="text-xs text-muted-foreground font-medium">
                    Payback:{" "}
                    <strong className="text-foreground">
                      {metrics.paybackMonths} mo
                    </strong>
                  </span>
                </div>

                {/* Big ROI Percentage */}
                <div className="space-y-1">
                  <div className="text-5xl sm:text-6xl font-black tracking-tight text-foreground flex items-baseline gap-1">
                    <span>{metrics.roiPercentage}%</span>
                    <TrendingUp className="h-8 w-8 text-emerald-500 inline self-center" />
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Projected return on investment for a team of {teamSize}{" "}
                    engineers
                  </p>
                </div>

                {/* Net Annual Dollar Savings */}
                <div className="rounded-xl border border-border/80 bg-muted/40 p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      Net Annual Dollar Savings
                    </span>
                    <span className="text-xl sm:text-2xl font-extrabold text-emerald-500 font-mono">
                      +${metrics.netAnnualSavings.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-muted-foreground pt-2 border-t border-border/40">
                    <span>Gross Value Generated:</span>
                    <span className="font-semibold text-foreground font-mono">
                      ${metrics.grossAnnualSavings.toLocaleString()}/yr
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-muted-foreground">
                    <span>Estimated Tool Investment:</span>
                    <span className="font-semibold text-foreground font-mono">
                      ~${metrics.estimatedAnnualToolCost.toLocaleString()}/yr
                    </span>
                  </div>
                </div>

                {/* Hours Recovered & Capacity */}
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="p-3.5 rounded-xl border border-border/60 bg-card/60">
                    <div className="text-2xl sm:text-3xl font-extrabold text-foreground font-mono">
                      {metrics.totalHoursSaved.toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5 font-medium">
                      Hours Saved / Year
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl border border-border/60 bg-card/60">
                    <div className="text-2xl sm:text-3xl font-extrabold text-orange-500 font-mono">
                      +{metrics.fteEquivalent} FTE
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5 font-medium">
                      Capacity Equivalent
                    </div>
                  </div>
                </div>

                {/* Where time is saved */}
                <div className="space-y-2 text-xs text-muted-foreground pt-2 border-t border-border/40">
                  <div className="flex justify-between">
                    <span>Autonomous Script Authoring:</span>
                    <strong className="text-foreground">
                      {metrics.authoringHoursSaved.toLocaleString()} hrs
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Self-Healing Flakiness Triage:</span>
                    <strong className="text-foreground">
                      {metrics.flakinessHoursSaved.toLocaleString()} hrs
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Defect &amp; Gap Prevention:</span>
                    <strong className="text-foreground">
                      {metrics.defectHoursSaved.toLocaleString()} hrs
                    </strong>
                  </div>
                </div>

                {/* Direct Calendly Demo Action */}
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
                      Book a Demo to Validate Your ROI
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                  <p className="text-center text-[11px] text-muted-foreground">
                    Get a personalized walkthrough with our engineering team on
                    your stack.
                  </p>
                </div>
              </div>

              {/* Guarantees Box */}
              <div className="rounded-xl border border-border/70 bg-card/40 p-4 space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2 font-semibold text-foreground">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  Our 10-Hour Guarantee
                </div>
                <p>
                  If WalnutAI doesn&apos;t save your team at least 10 hours in
                  your first month on the Explorer or Team plan, we&apos;ll
                  refund your subscription.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* --- METHODOLOGY / FORMULA EXPLANATION --- */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 border-t border-border/40 bg-card/20">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              How We Calculate Your ROI
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
              Our economic model is derived from real-world telemetry across
              enterprise engineering teams running WalnutAI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="p-5 rounded-xl border border-border/70 bg-card/60 space-y-2">
              <div className="h-8 w-8 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center font-bold text-xs">
                01
              </div>
              <h3 className="font-bold text-foreground">
                Autonomous Authoring
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Replaces manual writing of Playwright, Cypress, and BDD scripts
                by generating runnable, typed suites directly from Jira stories
                and code commits. Saves ~75% of script writing hours.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border/70 bg-card/60 space-y-2">
              <div className="h-8 w-8 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold text-xs">
                02
              </div>
              <h3 className="font-bold text-foreground">
                Self-Healing Flakiness
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                When UI elements or API contracts shift, WalnutAI dynamically
                updates locators and assertion parameters before failing the
                CI/CD pipeline. Cuts maintenance by ~80%.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border/70 bg-card/60 space-y-2">
              <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold text-xs">
                03
              </div>
              <h3 className="font-bold text-foreground">Early Gap Analysis</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Catches un-tested user story paths and code regressions during
                pull request creation, preventing expensive defect triage cycles
                in production and staging environments.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
