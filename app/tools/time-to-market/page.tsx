"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Zap,
  Rocket,
  Clock,
  TrendingUp,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  RotateCcw,
  Kanban,
  Code2,
  Calendar,
  Layers,
  Bot,
  ExternalLink,
} from "lucide-react";

export default function TimeToMarketCalculatorPage() {
  // Input parameters
  const [squads, setSquads] = useState<number>(4); // Engineering squads / teams
  const [sprintLengthWeeks, setSprintLengthWeeks] = useState<number>(2); // Sprint cycle in weeks (1, 2, 3, or 4)
  const [storiesPerSprint, setStoriesPerSprint] = useState<number>(10); // Average user stories completed per squad per sprint
  const [cycleDaysPerFeature, setCycleDaysPerFeature] = useState<number>(14); // Average cycle time (days from ticket creation to prod deploy)
  const [qaTestingBottleneckDays, setQaTestingBottleneckDays] = useState<number>(4); // Days spent in QA verification, test authoring & PR review

  // Presets
  const applyPreset = (
    squadCount: number,
    sprintWeeks: number,
    stories: number,
    cycleDays: number,
    qaBottleneck: number
  ) => {
    setSquads(squadCount);
    setSprintLengthWeeks(sprintWeeks);
    setStoriesPerSprint(stories);
    setCycleDaysPerFeature(cycleDays);
    setQaTestingBottleneckDays(qaBottleneck);
  };

  const handleReset = () => {
    setSquads(4);
    setSprintLengthWeeks(2);
    setStoriesPerSprint(10);
    setCycleDaysPerFeature(14);
    setQaTestingBottleneckDays(4);
  };

  // Calculations
  const metrics = useMemo(() => {
    const sprintsPerYear = Math.round(50 / sprintLengthWeeks);

    // Current annual story output across all squads
    const currentAnnualStories = squads * storiesPerSprint * sprintsPerYear;

    // Time shaved off per feature via WalnutAI
    // 1. Story decomposition & acceptance criteria generation: ~1.5 days saved
    // 2. Cloud Agent Code & PR drafting: ~2.0 days saved
    // 3. Autonomous Test generation & verification: ~70% of QA bottleneck shaved
    const qaDaysSaved = qaTestingBottleneckDays * 0.7;
    const storyDecompDaysSaved = 1.5;
    const totalDaysShavedPerFeature = Math.min(
      cycleDaysPerFeature * 0.55,
      Number((qaDaysSaved + storyDecompDaysSaved).toFixed(1))
    );

    // New accelerated cycle time
    const newCycleDays = Math.max(2, Number((cycleDaysPerFeature - totalDaysShavedPerFeature).toFixed(1)));

    // Velocity Increase Percentage
    // Velocity ratio = currentCycle / newCycle
    const velocityIncreasePct = Math.round(((cycleDaysPerFeature - newCycleDays) / newCycleDays) * 100);

    // Extra features / stories shipped per year
    const additionalStoriesShipped = Math.round(
      currentAnnualStories * (velocityIncreasePct / 100) * 0.65 // conservative adoption multiplier
    );

    // Total Engineering Days Saved across the company per year
    const totalTeamDaysSavedPerYear = Math.round(currentAnnualStories * totalDaysShavedPerFeature);

    return {
      currentAnnualStories,
      totalDaysShavedPerFeature,
      newCycleDays,
      velocityIncreasePct,
      additionalStoriesShipped,
      totalTeamDaysSavedPerYear,
      sprintsPerYear,
    };
  }, [squads, sprintLengthWeeks, storiesPerSprint, cycleDaysPerFeature, qaTestingBottleneckDays]);

  return (
    <div className="flex flex-col min-h-screen bg-transparent text-foreground relative selection:bg-orange-500/20 selection:text-orange-400">
      {/* Background Decorative Blur */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[380px] opacity-20 pointer-events-none blur-[130px] bg-gradient-to-tr from-orange-500/30 via-amber-500/20 to-yellow-500/20 rounded-full" />

      {/* --- HERO SECTION --- */}
      <section className="relative pt-20 pb-12 px-4 sm:px-6 lg:px-8 border-b border-border/40">
        <div className="max-w-6xl mx-auto text-center space-y-4">
          <Badge
            variant="outline"
            className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-500 border-orange-500/30 bg-orange-500/10 rounded-full"
          >
            <Zap className="h-3.5 w-3.5" />
            Sprint Velocity &amp; Acceleration
          </Badge>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground">
            Sprint Velocity &amp; Time-to-Market <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500">
              Accelerator Calculator
            </span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed pt-1">
            Calculate days shaved off every release cycle and your increase in feature ship rate achieved by automating Jira story decomposition, code generation, and test suite creation.
          </p>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs">
            <span className="text-muted-foreground mr-1 font-medium">Quick Presets:</span>
            <button
              onClick={() => applyPreset(2, 2, 8, 12, 3)}
              className="px-3 py-1 rounded-full border border-border bg-card/60 hover:border-orange-500/40 transition-colors text-foreground font-medium"
            >
              Agile Seed (2 Squads • 12-day cycle)
            </button>
            <button
              onClick={() => applyPreset(6, 2, 12, 18, 5)}
              className="px-3 py-1 rounded-full border border-border bg-card/60 hover:border-orange-500/40 transition-colors text-foreground font-medium"
            >
              Growth Org (6 Squads • 18-day cycle)
            </button>
            <button
              onClick={() => applyPreset(15, 3, 14, 28, 8)}
              className="px-3 py-1 rounded-full border border-border bg-card/60 hover:border-orange-500/40 transition-colors text-foreground font-medium"
            >
              Enterprise Engineering (15 Squads • 28-day cycle)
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
              {/* Box 1: Team Structure & Cadence */}
              <div className="rounded-2xl border border-border/80 bg-card/70 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex items-center justify-between pb-3 border-b border-border/60">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-orange-500" />
                    <h2 className="text-lg font-bold text-foreground">
                      1. Engineering Organization Cadence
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

                {/* Number of Squads */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Cross-Functional Squads / Pods
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Number of product engineering teams shipping independently
                      </span>
                    </div>
                    <span className="font-mono text-base font-bold text-orange-500 bg-orange-500/10 px-2.5 py-0.5 rounded-md border border-orange-500/20">
                      {squads} squads
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={30}
                    step={1}
                    value={squads}
                    onChange={(e) => setSquads(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>1 squad</span>
                    <span>15 squads</span>
                    <span>30+ squads</span>
                  </div>
                </div>

                {/* Sprint Cycle Length */}
                <div className="space-y-2 pt-2 border-t border-border/40">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold text-foreground">
                      Sprint Length (Weeks)
                    </span>
                    <span className="font-mono text-base font-bold text-foreground bg-muted/60 px-2.5 py-0.5 rounded-md">
                      {sprintLengthWeeks} weeks
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 pt-1">
                    {[1, 2, 3, 4].map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setSprintLengthWeeks(w)}
                        className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                          sprintLengthWeeks === w
                            ? "bg-orange-500 text-white border-orange-500 shadow-xs"
                            : "bg-muted/40 text-muted-foreground border-border/60 hover:text-foreground"
                        }`}
                      >
                        {w} {w === 1 ? "Week" : "Weeks"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Stories per Squad */}
                <div className="space-y-2 pt-2 border-t border-border/40">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Completed Stories / Sprint (per Squad)
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Average Jira user stories or feature tickets shipped each sprint
                      </span>
                    </div>
                    <span className="font-mono text-base font-bold text-foreground bg-muted/60 px-2.5 py-0.5 rounded-md">
                      {storiesPerSprint} stories
                    </span>
                  </div>
                  <input
                    type="range"
                    min={3}
                    max={35}
                    step={1}
                    value={storiesPerSprint}
                    onChange={(e) => setStoriesPerSprint(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Box 2: Feature Cycle Time & QA Bottleneck */}
              <div className="rounded-2xl border border-border/80 bg-card/70 backdrop-blur-md p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex items-center gap-2 pb-3 border-b border-border/60">
                  <Clock className="h-5 w-5 text-amber-500" />
                  <h2 className="text-lg font-bold text-foreground">
                    2. Feature Cycle Time &amp; QA Review Latency
                  </h2>
                </div>

                {/* Cycle Days */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Average Feature Cycle Time (Days)
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Total duration from Jira ticket creation to production release
                      </span>
                    </div>
                    <span className="font-mono text-base font-bold text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-md border border-amber-500/20">
                      {cycleDaysPerFeature} days
                    </span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={45}
                    step={1}
                    value={cycleDaysPerFeature}
                    onChange={(e) => setCycleDaysPerFeature(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>4 days (Continuous)</span>
                    <span>14 days (Sprint-bound)</span>
                    <span>45 days (Enterprise)</span>
                  </div>
                </div>

                {/* QA & Review Bottleneck */}
                <div className="space-y-2 pt-2 border-t border-border/40">
                  <div className="flex justify-between items-center text-sm">
                    <div>
                      <span className="font-semibold text-foreground block">
                        Days Spent in QA &amp; Regression Verification
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Time features wait for test authoring, manual QA passes, and PR re-tests
                      </span>
                    </div>
                    <span className="font-mono text-base font-bold text-foreground bg-muted/60 px-2.5 py-0.5 rounded-md">
                      {qaTestingBottleneckDays} days
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={15}
                    step={1}
                    value={qaTestingBottleneckDays}
                    onChange={(e) => setQaTestingBottleneckDays(Number(e.target.value))}
                    className="w-full accent-orange-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-muted-foreground">
                    <span>1 day</span>
                    <span>7 days</span>
                    <span>15 days</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: VELOCITY ACCELERATION DASHBOARD (5 COLS) */}
            <div className="lg:col-span-5 sticky top-28 space-y-6">
              <div className="rounded-2xl border-2 border-orange-500/40 bg-card p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
                <div className="absolute top-0 right-0 w-36 h-36 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-orange-500 bg-orange-500/10 px-2.5 py-1 rounded-full border border-orange-500/20 flex items-center gap-1">
                    <Rocket className="h-3 w-3" />
                    Velocity Multiplier
                  </span>
                  <span className="text-xs text-muted-foreground font-medium">
                    Shipped: <strong className="text-foreground">{metrics.currentAnnualStories} / yr</strong>
                  </span>
                </div>

                {/* Velocity Boost % */}
                <div className="space-y-1">
                  <div className="text-5xl sm:text-6xl font-black tracking-tight text-foreground flex items-baseline gap-1">
                    <span>+{metrics.velocityIncreasePct}%</span>
                    <TrendingUp className="h-8 w-8 text-emerald-500 inline self-center" />
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Projected sprint velocity increase across {squads} engineering squads
                  </p>
                </div>

                {/* Cycle Time Reduction Comparison */}
                <div className="rounded-xl border border-border/80 bg-muted/40 p-4 space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Feature Cycle Time:</span>
                    <div className="flex items-center gap-2">
                      <span className="line-through text-muted-foreground text-xs">
                        {cycleDaysPerFeature} days
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-orange-500" />
                      <span className="font-extrabold text-emerald-500 font-mono text-base">
                        {metrics.newCycleDays} days
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-xs text-muted-foreground pt-2 border-t border-border/40">
                    <span>Days Shaved per Feature:</span>
                    <span className="font-bold text-foreground font-mono">
                      -{metrics.totalDaysShavedPerFeature} days
                    </span>
                  </div>
                </div>

                {/* Output Tiles */}
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="p-3.5 rounded-xl border border-border/60 bg-card/60">
                    <div className="text-2xl sm:text-3xl font-extrabold text-emerald-500 font-mono">
                      +{metrics.additionalStoriesShipped}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5 font-medium">
                      Extra Features / Year
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl border border-border/60 bg-card/60">
                    <div className="text-2xl sm:text-3xl font-extrabold text-orange-500 font-mono">
                      {metrics.totalTeamDaysSavedPerYear.toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5 font-medium">
                      Engineering Days Saved
                    </div>
                  </div>
                </div>

                {/* Where the acceleration comes from */}
                <div className="rounded-xl border border-orange-500/30 bg-orange-500/10 p-4 space-y-2 text-xs text-foreground/90">
                  <span className="font-semibold text-orange-400 block mb-1">
                    How WalnutAI Accelerates Your Sprints
                  </span>
                  <ul className="space-y-1 text-muted-foreground">
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Jira to User Story:</strong> Instant acceptance criteria &amp; test definitions.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Cloud Agent Code &amp; PR:</strong> Implements features across files and opens PRs.</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Autonomous Test Generation:</strong> End-to-end tests ready before code merges.</span>
                    </li>
                  </ul>
                </div>

                {/* CTA Action */}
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
                      Accelerate Your Sprints with WalnutAI
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                  <p className="text-center text-[11px] text-muted-foreground">
                    Experience autonomous story-to-PR delivery live on your codebase.
                  </p>
                </div>
              </div>

              {/* Related Tools Links */}
              <div className="rounded-xl border border-border/70 bg-card/40 p-4 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Explore other tools:</span>
                <div className="flex items-center gap-3">
                  <Link href="/tools/roi" className="font-semibold text-orange-500 hover:underline">
                    ROI Calculator
                  </Link>
                  <span className="text-muted-foreground">•</span>
                  <Link href="/tools/risk-loss" className="font-semibold text-orange-500 hover:underline">
                    Risk Loss
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* --- THREE PILLARS OF VELOCITY SECTION --- */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 border-t border-border/40 bg-card/20">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
              The 3 Pillars of Velocity Acceleration
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
              How WalnutAI removes development friction at every stage of the sprint lifecycle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="p-5 rounded-xl border border-border/70 bg-card/60 space-y-2">
              <div className="h-8 w-8 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center font-bold text-xs">
                01
              </div>
              <h3 className="font-bold text-foreground">Zero-Wait Requirement Specs</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Transforms ambiguous Jira tickets and Figma wireframes into structured user stories, acceptance criteria, and edge-case checklists within seconds instead of sprint planning delays.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border/70 bg-card/60 space-y-2">
              <div className="h-8 w-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold text-xs">
                02
              </div>
              <h3 className="font-bold text-foreground">Cloud Agent Code-to-PR</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                The Cloud Agent reads your repository AST, implements boilerplate feature code across the right directories, and submits a draft pull request with zero manual developer setup.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border/70 bg-card/60 space-y-2">
              <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold text-xs">
                03
              </div>
              <h3 className="font-bold text-foreground">Instant Test Verification</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Eliminates the multi-day &ldquo;waiting on QA&rdquo; bottleneck by generating runnable Playwright test suites simultaneously alongside code, allowing PRs to be merged with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

